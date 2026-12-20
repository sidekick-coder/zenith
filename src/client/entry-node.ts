import { renderToString } from 'vue/server-renderer'
import { createHead } from '@unhead/vue/server'
import type { ResolvableHead } from '@unhead/vue'
import { CookieMapEntity, LoggerService } from '@sidekick-coder/zenith-kit/shared'
import { container, FetchService, FetchNodeService } from '@sidekick-coder/zenith-kit/client'
import { createApp } from './app.ts'

interface Context {
    url: string;
    config: Record<string, any>;
    container: Record<string, any>;
    cookies: Record<string, string>;
    state: Record<string, any>;
    logger: LoggerService;
    head: any;
    serverRouter: any
    httpContext: any
    [key: string]: any
}

export default async function(ctx: Context) {
    container.clear()

    const fetcher = new FetchNodeService()

    container.set(FetchService, fetcher)
    container.set('RouterService', ctx.serverRouter)
    container.set('state', ctx.state || {})
    container.set('cookies', ctx.cookies)
    container.set('HttpContext', ctx.httpContext)

    const cookie = new CookieMapEntity()

    cookie.load(ctx.cookies)

    const headItems: ResolvableHead[] = ctx.head || []

    container.set('head', headItems)

    let lang = 'en'
    let darkMode = false
    
    if (cookie.get('lang')) {
        lang = cookie.get('lang') || 'en'
    }

    if (cookie.get('dark_mode')) {
        darkMode = cookie.get('dark_mode') === 'true'
    }

    headItems.push({
        htmlAttrs: {
            lang: lang,
            class: darkMode ? 'dark' : ''
        },
    })


    const { app, router } = await createApp({
        logger: ctx.logger,
        configEntries: ctx.config,
        containerEntries: ctx.container,
    })

    const head = createHead({ init: ctx.head })

    app.use(head)

    await router.vueRouter.push(ctx.url)

    await router.vueRouter.isReady()

    const ssrContext = {}

    const html = await renderToString(app, ssrContext)

    return {
        html,
        head,
        state: container.get<Record<string, any>>('state'),
        ssrContext
    }
}
