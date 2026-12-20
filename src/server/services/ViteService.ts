import type { Application } from 'express'
import { BaseException, LoggerService, NotImplemented } from '@sidekick-coder/zenith-kit/shared'
import { emmitter, PageRequestContextEntity, router } from '@sidekick-coder/zenith-kit/server'
import type { HttpContext, ResposeClient } from '@sidekick-coder/zenith-kit/server'
import { transformHtmlTemplate } from '@unhead/vue/server'
import El from '#server/entities/el.entity.ts'
import type EntryNode from '#client/entry-node.ts'

export interface ViteServiceOptions {
    debug?: boolean
    logger?: LoggerService
}

export interface OnRenderOptions {
    ctx: PageRequestContextEntity
    html: El
    head: El
    body: El
}

export default class ViteService {
    public static __container_key = 'ViteService'
    public logger: LoggerService
    public render: typeof EntryNode | null = null

    constructor(options?: ViteServiceOptions) {
        this.logger = options?.logger || new LoggerService()
    }

    public async load(app: Application) {
        throw new NotImplemented({ app, })
    }


    public async close() {
        throw new NotImplemented()
    }

    public mergeResponseClient(client: ResposeClient, page: PageRequestContextEntity) {
        const { node, browser, head } = client.mount()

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


        page.head.push(...head)
    }

    public createContext(httpContext: HttpContext): PageRequestContextEntity {
        const { request, response } = httpContext

        const url = request.originalUrl

        const ctx = new PageRequestContextEntity({
            url,
            request: request as any,
            response: response as any,
        })

        this.mergeResponseClient(httpContext.client, ctx)

        return ctx
    }

    public onError(error: Error, httpContext: HttpContext) {
        const { request, response } = httpContext

        Object.assign(error, { url: request.originalUrl })

        const status = (error as any).status || 500

        this.logger.error('Error during Vite SSR render', error)

        // this.server.ssrFixStacktrace(error)

        response.status(status).end(error.stack)
    }

    public onBeforeRender(_options: OnRenderOptions) {

    }

    public onAfterRender(_options: OnRenderOptions) {

    }

    public async renderHtml(ctx: PageRequestContextEntity, httpContext: HttpContext) {
        if (!this.render) {
            throw new BaseException('Entrypoint not loaded')
        }

        const html = new El('html')

        const head = html.child('head')

        const body = html.child('body')

        this.onBeforeRender({
            ctx,
            html,
            head,
            body
        })

        await emmitter.emitAndWait('client:before-render', ctx)
        await emmitter.emitAndWait('page:request:before-render', ctx)

        const rendered = await this.render({
            url: ctx.url,
            cookies: ctx.cookies.toRecord(),
            config: ctx.nodeConfig.toRecord(),
            container: ctx.nodeContainer.toRecord(),
            state: Object.fromEntries(ctx.nodeState),
            serverRouter: router,
            logger: this.logger,
            head: ctx.head,
            httpContext: httpContext,
        })

        await emmitter.emitAndWait('page:request:after-render', ctx)
        await emmitter.emitAndWait('client:after-render', ctx)

        // update state
        for (const [key, value] of Object.entries(rendered.state || {})) {
            ctx.browserState.set(key, value)
        }

        rendered.head.push({
            script: [{
                type: 'text/javascript',
                id: 'state',
                innerHTML: `
                window.__STATE__ = ${JSON.stringify(Object.fromEntries(ctx.browserState))};
                window.__CONTAINER__ = ${JSON.stringify(ctx.browserContainer.toRecord())};
                window.__CONFIG__ = ${JSON.stringify(ctx.browserConfig.toRecord())};
                `,
            }],
        })

        body
            .child('div')
            .attr('id', 'app')
            .html(rendered.html || '')

        let result = html.toString()

        // replace all <html-template> tags with <template> tags
        result = result.replace(/<html-template/g, '<template').replace(/<\/html-template>/g, '</template>')

        result = transformHtmlTemplate(rendered.head, result)

        await emmitter.emitAndWait('page:request:after-render', ctx)

        return result
    }

    public async handle(httpContext: HttpContext) {
        const { response } = httpContext

        const ctx = this.createContext(httpContext)

        await emmitter.emitAndWait('page:request:start', ctx)

        const [error, html] = await $try(() => this.renderHtml(ctx, httpContext))

        if (error) {
            return this.onError(error, httpContext)
        }

        return response
            .status(200)
            .set({ 'Content-Type': 'text/html' })
            .end(html)
    }
}

