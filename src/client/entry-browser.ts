import { createHead } from '@unhead/vue/client'
import ClientLoggerService from './services/LoggerService.ts'

async function main() {
    const { createApp } = await import('./app.ts')
    const { container, FetchService, FetchBrowserService } = await import('@sidekick-coder/zenith-kit/client')

    container
        .set(FetchService, new FetchBrowserService())
        .set('state', window.__STATE__ || {})

    const { app, router } = await createApp({
        logger: new ClientLoggerService(),
        configEntries: window.__CONFIG__ || [],
        containerEntries: window.__CONTAINER__ || {},
    })

    const head = createHead({ init: window.__STATE__?.head ? [window.__STATE__.head] : [] })

    app.use(head)

    await router.vueRouter.isReady()

    app.mount('#app')
}

main().catch(err => {
    console.error('Error during app initialization:', err)
})
