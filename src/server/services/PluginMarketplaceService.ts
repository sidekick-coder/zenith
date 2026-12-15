import { readdir, readFile } from 'node:fs/promises'
import * as cacache from 'cacache'
import { dataPath, serverPath } from '@sidekick-coder/zenith-kit/server/utils/basePath'
import { load as loadYaml } from 'js-yaml'
import MarkdownIt from 'markdown-it'
import * as v from 'valibot'

const cacheDuration = 24 * 60 * 60 * 1000
const markdown = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
})

const marketplaceSchema = v.object({ repository: v.string() })

type MarketplaceItem = { repository: string }

export interface PluginMarketplaceEntry {
    repository: string
    branch: string
    hash?: string
    version?: string
    name?: string
    description?: string
    repository_name?: string
    readme?: string
    readme_html?: string
    packageJson?: Record<string, unknown>
    zenithConfig?: unknown
    error?: string
}

export interface PluginMarketplaceServiceOptions {
    marketplaceDirectory?: string
    cachePath?: string
    fetch?: typeof globalThis.fetch
}

export default class PluginMarketplaceService {
    private marketplaceDirectory: string
    private cachePath: string
    private fetch: typeof globalThis.fetch

    constructor(options: PluginMarketplaceServiceOptions = {}) {
        this.marketplaceDirectory = options.marketplaceDirectory
            ?? serverPath('resources/marketplace')
        this.cachePath = options.cachePath ?? dataPath('cache/plugin-marketplace')
        this.fetch = options.fetch ?? globalThis.fetch
    }

    public static create(options: PluginMarketplaceServiceOptions = {}) {
        return new PluginMarketplaceService(options)
    }

    public async list(): Promise<PluginMarketplaceEntry[]> {
        const filenames = (await readdir(this.marketplaceDirectory))
            .filter(filename => filename.endsWith('.yml') || filename.endsWith('.yaml'))
            .sort()
        const marketplaces = await Promise.all(filenames.map(async filename => v.parse(
            marketplaceSchema,
            loadYaml(await readFile(`${this.marketplaceDirectory}/${filename}`, 'utf8')),
        )))
        const items = marketplaces.map(marketplace => ({ repository: marketplace.repository }))

        return Promise.all(items.map(async item => {
            try {
                return await this.getCached(item)
            } catch (error) {
                if (error instanceof Error) {
                    return {
                        repository: item.repository,
                        branch: 'default',
                        error: error.message,
                    }
                }

                throw error
            }
        }))
    }

    public async find(pluginId: string): Promise<PluginMarketplaceEntry | undefined> {
        const entries = await this.list()

        return entries.find(entry => this.getPluginId(entry) === pluginId)
    }

    private async getCached(item: MarketplaceItem): Promise<PluginMarketplaceEntry> {
        const key = `v4:${item.repository}`
        const cacheInfo = await cacache.get.info(this.cachePath, key)

        if (cacheInfo) {
            const cached = JSON.parse(
                (await cacache.get(this.cachePath, key)).data.toString('utf8'),
            ) as {
                entry: PluginMarketplaceEntry
                expiresAt: number
            }

            if (cached.expiresAt > Date.now()) {
                return cached.entry
            }
        }

        const entry = await this.get(item)

        await cacache.put(this.cachePath, key, JSON.stringify({
            entry,
            expiresAt: Date.now() + cacheDuration,
        }))

        return entry
    }

    private async get(item: MarketplaceItem): Promise<PluginMarketplaceEntry> {
        const { owner, repository } = this.getGitHubRepository(item.repository)
        const defaultBranch = await this.getDefaultBranch(owner, repository, item.repository)
        const branch = encodeURIComponent(defaultBranch)
        const rawUrl = `https://raw.githubusercontent.com/${owner}/${repository}/${branch}`
        const repositoryUrl = `https://github.com/${owner}/${repository}`
        const resource = `${item.repository}@${defaultBranch}`

        const [readme, packageJsonContent, zenithConfigContent, commit] = await Promise.all([
            this.getText(`${rawUrl}/README.md`, 'README', resource),
            this.getText(`${rawUrl}/package.json`, 'package.json', resource),
            this.getText(`${rawUrl}/zenith.config.yml`, 'zenith.config.yml', resource),
            this.getText(`${repositoryUrl}/commit/${branch}.patch`, 'commit', resource),
        ])

        const packageJson = JSON.parse(packageJsonContent) as Record<string, unknown>
        const hash = /^From ([0-9a-f]{40}) /m.exec(commit)?.[1]
        const zenithConfig = loadYaml(zenithConfigContent)

        if (Array.isArray(packageJson) || packageJson === null) {
            throw new Error(`Invalid package.json in ${resource}`)
        }

        if (!hash) {
            throw new Error(`Unable to read commit hash from ${resource}`)
        }

        return {
            repository: item.repository,
            branch: defaultBranch,
            hash,
            version: hash,
            name: this.getName(zenithConfig, packageJson, `${owner}/${repository}`),
            description: this.getDescription(zenithConfig, packageJson),
            repository_name: `${owner}/${repository}`,
            readme,
            readme_html: markdown.render(readme),
            packageJson,
            zenithConfig,
        }
    }

    private async getDefaultBranch(
        owner: string,
        repository: string,
        resource: string,
    ): Promise<string> {
        const content = await this.getText(
            `https://api.github.com/repos/${owner}/${repository}`,
            'repository',
            resource,
        )
        const metadata: unknown = JSON.parse(content)

        if (
            typeof metadata !== 'object'
            || metadata === null
            || !('default_branch' in metadata)
            || typeof metadata.default_branch !== 'string'
        ) {
            throw new Error(`Unable to read default branch from ${resource}`)
        }

        return metadata.default_branch
    }

    private async getText(url: string, filename: string, resource: string): Promise<string> {
        const response = await this.fetch(url)

        if (!response.ok) {
            throw new Error(
                `Unable to fetch ${filename} from ${resource}: ${response.status} ${response.statusText}`,
            )
        }

        return response.text()
    }

    private getGitHubRepository(repository: string) {
        const url = new URL(repository)

        if (url.protocol !== 'https:' || url.hostname !== 'github.com') {
            throw new Error(`Marketplace repository must be an HTTPS GitHub URL: ${repository}`)
        }

        const path = url.pathname.replace(/^\/|\/$/g, '').replace(/\.git$/, '')
        const [owner, name, ...rest] = path.split('/')

        if (
            !owner
            || !name
            || rest.length > 0
            || !/^[A-Za-z0-9._-]+$/.test(owner)
            || !/^[A-Za-z0-9._-]+$/.test(name)
        ) {
            throw new Error(`Invalid GitHub repository URL: ${repository}`)
        }

        return {
            owner,
            repository: name,
        }
    }

    private getPluginId(entry: PluginMarketplaceEntry): string | undefined {
        if (
            typeof entry.zenithConfig === 'object'
            && entry.zenithConfig !== null
            && 'id' in entry.zenithConfig
            && typeof entry.zenithConfig.id === 'string'
        ) {
            return entry.zenithConfig.id
        }

        return typeof entry.packageJson?.name === 'string'
            ? entry.packageJson.name
            : undefined
    }

    private getName(
        config: unknown,
        packageJson: Record<string, unknown>,
        repositoryName: string,
    ): string {
        return this.getConfigString(config, 'name')
            || (typeof packageJson.name === 'string' ? packageJson.name : undefined)
            || repositoryName
    }

    private getDescription(
        config: unknown,
        packageJson: Record<string, unknown>,
    ): string | undefined {
        return this.getConfigString(config, 'description')
            || (typeof packageJson.description === 'string' ? packageJson.description : undefined)
    }

    private getConfigString(config: unknown, key: 'name' | 'description'): string | undefined {
        if (
            typeof config === 'object'
            && config !== null
            && key in config
            && typeof (config as Record<string, unknown>)[key] === 'string'
        ) {
            return (config as Record<string, unknown>)[key] as string
        }

        return undefined
    }
}
