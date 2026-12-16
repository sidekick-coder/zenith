import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { config, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import type { EventContract } from '@sidekick-coder/zenith-kit/server'

export default class extends LifecycleHook {
    public order = 10
    public aliases = ['setup']

    public router({ router }: EventContract['router:registered']): void {
        router.use(({ client }) => {
            client.config.set('setup', config.get('setup', {}))
        })
    }

    public async register(): Promise<void> {
        if (!config.has('database')) {
            config.set('setup.need_database', true, 'runtime')

            logger.warn('no database configured, enabling setup mode for database')
        }

        if (!config.has('plugins')) {
            config.set('setup.need_plugins', true, 'runtime')

            logger.warn('no plugins configured, enabling setup mode for plugins')
        }

        emmitter.on('router:registered', c => this.router(c))
    }
}
