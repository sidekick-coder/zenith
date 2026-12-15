import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PluginMarketplaceService from './PluginMarketplaceService.ts'

describe('PluginMarketplaceService', () => {
    const directories: string[] = []

    afterEach(async () => {
        await Promise.all(directories.splice(0).map(directory => rm(directory, {
            recursive: true,
            force: true,
        })))
    })

    it('returns repository metadata from the marketplace branch', async () => {
        const directory = await mkdtemp(path.join(tmpdir(), 'zenith-marketplace-'))
        directories.push(directory)

        const marketplaceDirectory = path.join(directory, 'marketplace')
        await mkdir(marketplaceDirectory)
        await writeFile(path.join(marketplaceDirectory, 'example.yml'), `
repository: https://github.com/acme/example.git
`)

        const fetch = vi.fn(async (url: string) => {
            if (url.endsWith('/repos/acme/example')) {
                return new Response('{"default_branch":"main"}')
            }

            if (url.endsWith('/README.md')) {
                return new Response('# Example')
            }

            if (url.endsWith('/package.json')) {
                return new Response('{"name":"example","version":"1.2.3"}')
            }

            if (url.endsWith('/zenith.config.yml')) {
                return new Response('id: example')
            }

            return new Response('From aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa Mon Sep 17 00:00:00 2001')
        })

        const service = PluginMarketplaceService.create({
            marketplaceDirectory,
            cachePath: path.join(directory, 'cache'),
            fetch: fetch as typeof globalThis.fetch,
        })
        const entries = await service.list()

        expect(entries).toEqual([{
            repository: 'https://github.com/acme/example.git',
            branch: 'main',
            hash: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
            version: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
            name: 'example',
            repository_name: 'acme/example',
            readme: '# Example',
            readme_html: '<h1>Example</h1>\n',
            packageJson: {
                name: 'example',
                version: '1.2.3',
            },
            zenithConfig: { id: 'example' },
        }])

        await expect(service.find('example')).resolves.toEqual(entries[0])

        expect(fetch).toHaveBeenCalledTimes(5)
        expect(fetch).toHaveBeenCalledWith(
            'https://api.github.com/repos/acme/example',
        )
        expect(fetch).toHaveBeenCalledWith(
            'https://raw.githubusercontent.com/acme/example/main/README.md',
        )
        expect(fetch).toHaveBeenCalledWith(
            'https://raw.githubusercontent.com/acme/example/main/package.json',
        )
        expect(fetch).toHaveBeenCalledWith(
            'https://github.com/acme/example/commit/main.patch',
        )
    })

    it('rejects marketplace entries outside GitHub', async () => {
        const directory = await mkdtemp(path.join(tmpdir(), 'zenith-marketplace-'))
        directories.push(directory)

        const marketplaceDirectory = path.join(directory, 'marketplace')
        await mkdir(marketplaceDirectory)
        await writeFile(path.join(marketplaceDirectory, 'example.yml'), `
repository: https://example.com/acme/example.git
`)

        await expect(PluginMarketplaceService.create({ marketplaceDirectory }).list())
            .resolves.toEqual([{
                repository: 'https://example.com/acme/example.git',
                branch: 'default',
                error: 'Marketplace repository must be an HTTPS GitHub URL: https://example.com/acme/example.git',
            }])
    })
})
