import path from 'node:path'
import fs from 'node:fs'
import { hasher, PluginEntity, readAndParse, shell, tmpPath } from '@sidekick-coder/zenith-kit/server'
import { BaseException, createId } from '@sidekick-coder/zenith-kit/shared'
import { kebabCase } from 'lodash-es'
import type { MarketplacePluginSchema } from '#shared/schemas/marketplacePlugin.ts'

export interface ScanOptions {
    cache?: boolean
}

export interface ScanDirectoryOptions {
    repository?: string
}

export default class MarketplaceScannerService {
    public async isCached(uri: string): Promise<boolean> {
        const id = await hasher.hash(uri)
        const tmpDir = tmpPath('marketplace', id)

        return fs.promises.access(tmpDir).then(() => true)
            .catch(() => false)
    }

    public async scanDirectory(directory: string, options?: ScanDirectoryOptions): Promise<MarketplacePluginSchema> {
        const pkg = await readAndParse(path.join(directory, 'package.json'))
        const zconfig = await readAndParse(path.join(directory, 'zenith.config.yml'))

        if (!zconfig.id) {
            throw new BaseException('zenith.config.yml must have an id field')
        }

        let readme: string | undefined 

        if (fs.existsSync(path.join(directory, 'README.md'))) {
            readme = await fs.promises.readFile(path.join(directory, 'README.md'), 'utf-8')
        }

        let branches: PluginEntity['branches'] = []

        if (zconfig.branches && Array.isArray(zconfig.branches)) {
            branches = zconfig.branches.map(branch => ({
                branch: branch.name || branch,
                label: branch.label || branch.name || branch,
                main: !!branch.main,
            }))
        }

        return {
            id: zconfig.id,
            description: zconfig.description,
            name: zconfig.name ?? pkg.name,
            readme,
            branches,
            repository: options?.repository ?? directory,
        }

    }

    public async scan(uri: string, options?: ScanOptions): Promise<MarketplacePluginSchema> {
        const id = kebabCase(uri)

        // temporary clone the repository to a temporary directory
        const tmpDir = tmpPath('marketplace', id)

        if (options?.cache === false || !(await this.isCached(uri))) {
            await fs.promises.rm(tmpDir, {
                recursive: true,
                force: true 
            })

            await shell.command('git', ['clone', uri, tmpDir])
        }

        return this.scanDirectory(tmpDir, { repository: uri, })
    }
}
