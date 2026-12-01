import config from '@sidekick-coder/zenith-kit/server/facades/config'
import emmitter from '@sidekick-coder/zenith-kit/server/facades/emmitter'
import PageRequestContextEntity from '@sidekick-coder/zenith-kit/server/entities/PageRequestContextEntity'
import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'

export default class extends LifecycleHook {
    public order = 3

    public async onPageRequest(ctx: PageRequestContextEntity): Promise<void> {
        ctx.head.push({
            title: config.get('site.name') || 'Zenith',
            // htmlAttrs: {
            //     lang: config.get('translator.defaultLocale') || 'en',
            //     class: ctx.nodeState.get('preferences:dark_mode') ? 'dark' : 'light'
            // },
            meta: [
                {
                    name: 'viewport',
                    content: 'width=device-width, initial-scale=1'
                },
            ],
            link: [
                {
                    rel: 'icon',
                    href: '/api/favicon'
                },
                {
                    rel: 'manifest',
                    href: '/api/pwa.json'
                },
            ],
        })

        ctx.setConfigValue('site', config.get('site', {}))
        ctx.setConfigValue('branding', config.get('branding', {}))
        ctx.setConfigValue('setup', config.get('setup') || {})
        ctx.setConfigValue('emmitter.debug', emmitter.debug)
        // ctx.setConfigValue('auth', config.get('auth', {}))
        // ctx.setConfigValue('oauth', { google_enabled: config.get('oauth.google_enabled', false), })
        ctx.setConfigValue('plugins', { debug: config.getOne(['plugins.debug', 'app.debug', 'debug'], false), })
    }

    public async register(): Promise<void> {
        emmitter.on('page:request:start', ctx => this.onPageRequest(ctx))
    }
}

