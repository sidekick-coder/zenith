import fs from 'fs'
import { pathToFileURL } from 'url'
import type { Application } from 'express'
import { basePath, router, PageRequestContextEntity } from '@sidekick-coder/zenith-kit/server'
import express from 'express'
import type { ManifestChunk } from 'vite'
import type { ResolvableLink, ResolvableScript } from '@unhead/vue'
import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import ViteService from './ViteService.ts'
import type { OnRenderOptions } from './ViteService.ts'


export default class ViteProductionService extends ViteService {
    public manifest: Record<string, ManifestChunk> = {}

    public async loadManifest() {

        const filename = basePath('dist', 'client-browser', '.vite', 'manifest.json')

        if (!fs.existsSync(filename)) {
            throw new BaseException('manifest not found, make sure to build the client before starting the server')
        }

        const text = fs.readFileSync(filename, 'utf-8')

        this.manifest = JSON.parse(text)
    }

    public async loadRender() {
        const start = Date.now()

        const filename = basePath('dist', 'client-node', 'entry-node.js')

        this.logger.debug('loading entrypoint', { filename })

        if (!fs.existsSync(filename)) {
            throw new BaseException('entrypoint not found, make sure to build the client before starting the server')
        }

        const url = pathToFileURL(filename).href

        const mod = await import(url)

        if (!mod) {
            throw new BaseException('failed to load entrypoint module')
        }

        this.render = mod.default || mod

        if (!this.render) {
            throw new BaseException('failed to load entrypoint')
        }

        this.logger.debug(`entrypoint loaded in ${Date.now() - start}ms`)
    }

    public async load(app: Application) {
        await this.loadManifest()
        await this.loadRender()

        app.use(express.static(basePath('dist', 'client-browser')))
    }

    public chunksToHead(manifest: Record<string, ManifestChunk>, entry: string): { scripts: ResolvableScript[], links: ResolvableLink[] } {
        const chunk = manifest[entry]

        if (!chunk) {
            throw new BaseException(`entry ${entry} not found in manifest`)
        }

        const scripts: ResolvableScript[] = []
        const links: ResolvableLink[] = []
        const visited = new Set<string>()

        const collectChunk = (key: string) => {
            if (visited.has(key)) return
            visited.add(key)

            const c = manifest[key]

            if (!c) return

            if (c.css) {
                for (const css of c.css) {
                    links.push({
                        id: `core-css-${css}`,
                        rel: 'stylesheet',
                        href: `/${css}`,
                    })
                }
            }

            if (c.imports) {
                for (const imported of c.imports) {
                    const importedChunk = manifest[imported]

                    if (importedChunk) {
                        links.push({
                            id: `core-modulepreload-${importedChunk.file}`,
                            rel: 'modulepreload',
                            href: `/${importedChunk.file}`,
                        })
                    }

                    collectChunk(imported)
                }
            }
        }

        collectChunk(entry)

        scripts.push({
            src: `/${chunk.file}`,
            type: 'module',
            defer: true,
        })

        return {
            scripts,
            links
        }
    }

    public onBeforeRender({ ctx, head }: OnRenderOptions): void {
        head.child('script')
            .html(`
                globalThis.process = {
                    env: {
                        NODE_ENV: 'production'
                    }
                }
            `)

        head.child('script')
            .attr('type', 'importmap')
            .html(JSON.stringify({
                imports: {
                    'vue': '/api/vendor/vue.js',
                    'vee-validate': '/api/vendor/vee-validate.js',
                    'vue-router': '/api/vendor/vue-router.js',
                }
            }))

        const { links, scripts } = this.chunksToHead(this.manifest, 'src/client/entry-browser.ts')

        ctx.head.push({
            link: links,
            script: scripts,
        } as any)
    }

}

