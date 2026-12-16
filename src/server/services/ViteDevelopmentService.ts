import { stripVTControlCharacters } from 'util'
import type { Application } from 'express'
import type { ViteDevServer } from 'vite'
import { createLogger, createServer as createViteServer } from 'vite'
import { router, basePath, PageRequestContextEntity } from '@sidekick-coder/zenith-kit/server'
import { LoggerService, BaseException } from '@sidekick-coder/zenith-kit/shared'
import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import ViteService from './ViteService.ts'
import type { OnRenderOptions } from './ViteService.ts'
import El from '#server/entities/el.entity.ts'
import emmitter from '#server/facades/emmitter.facade.ts'
import type EntryNode from '#client/entry-node.ts'

export interface ViteServiceOptions {
    debug?: boolean
    logger?: LoggerService
}

export default class ViteDevelopmentService extends ViteService {
    public server: ViteDevServer

    public async loadRender() {
        if (!this.server) {
            throw new BaseException('Vite server not loaded')
        }

        const start = Date.now()

        this.logger.debug('loading vite entrypoint')

        let mod: any | null = null

        const filePath = basePath('src', 'client', 'entry-node.ts')

        mod = await this.server.ssrLoadModule(filePath) as any

        if (!mod) {
            throw new BaseException('Failed to load Vite entrypoint module')
        }

        this.render = mod.default || mod

        if (!this.render) {
            throw new BaseException('Failed to load Vite entrypoint')
        }

        this.logger.debug(`vite entrypoint loaded in ${Date.now() - start}ms`)
    }

    public async loadServer(app: Application) {
        const viteLogger = createLogger()

        viteLogger.info = (msg, opts) => {
            this.logger.info(stripVTControlCharacters(msg), opts)
        }

        viteLogger.warn = (msg, opts) => {
            this.logger.warn(stripVTControlCharacters(msg), opts)
        }

        viteLogger.error = (msg, opts) => {
            this.logger.error(stripVTControlCharacters(msg), opts)
        }

        this.server = await createViteServer({
            customLogger: viteLogger,
            server: { middlewareMode: true },
            appType: 'custom',
            configFile: basePath('vite.config.ts'),
        })

        app.use(this.server.middlewares)

        this.logger.debug('vite server loaded in middleware mode')
    }

    public async load(app: Application) {
        await this.loadServer(app)
        await this.loadRender()
    }

    public onBeforeRender(options: OnRenderOptions): void {
        const { ctx } = options

        ctx.head.push({
            script: [
                {
                    type: 'module',
                    src: '/src/client/entry-browser.ts'
                },
            ],
        })
    }

    public onError(error: Error, httpContext: HttpContext): void {
        this.server.ssrFixStacktrace(error)

        return super.onError(error, httpContext)
    }

    public async close() {
        if (!this.server) return

        await this.server.close()

        this.logger.debug('vite server closed')
    }
}

