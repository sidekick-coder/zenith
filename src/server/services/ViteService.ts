import type { Application } from 'express'
import { LoggerService, NotImplemented } from '@sidekick-coder/zenith-kit/shared'
import type { HttpContext, PageRequestContextEntity, ResposeClient } from '@sidekick-coder/zenith-kit/server'

export interface ViteServiceOptions {
    debug?: boolean
    logger?: LoggerService
}

export default class ViteService {
    public static __container_key = 'ViteService'
    public logger: LoggerService
    public debug: boolean

    constructor(options?: ViteServiceOptions) {
        this.debug = !!options?.debug
        this.logger = options?.logger || new LoggerService()

        if (this.debug) {
            this.logger.debug('initialized in debug mode')
        }
    }

    public async load(app: Application) {
        throw new NotImplemented({ app, })
    }

    public async handle(context: HttpContext): Promise<any> {
        throw new NotImplemented({ context, })
    }

    public async close() {
        throw new NotImplemented()
    }

    public mergeResponseClient(client: ResposeClient, page: PageRequestContextEntity) {
        const { node, browser } = client.mount()

        for (const [key, value] of node.state.entries()) {
            page.setNodeState(key, value)
        }

        for (const [key, value] of browser.state.entries()) {
            page.setBrowserState(key, value)
        }

        page.browserConfig.loadFromRecord(browser.config.toRecord())
        page.nodeConfig.loadFromRecord(node.config.toRecord())
        
        page.browserContainer.loadFromRecord(browser.container.toRecord())
        page.nodeContainer.loadFromRecord(node.container.toRecord())
    }
}

