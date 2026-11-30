import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import emmitter from '@sidekick-coder/zenith-kit/server/facades/emmitter'
import config from '@sidekick-coder/zenith-kit/server/facades/config'
import container from '@sidekick-coder/zenith-kit/server/facades/container'
import RouterService from '@sidekick-coder/zenith-kit/server/services/RouterService'
import { serverPath } from '@sidekick-coder/zenith-kit/server/utils/basePath'
import logger from '@sidekick-coder/zenith-kit/server/facades/logger'
import setupMiddleware from '#server/middlewares/setup.middleware.ts'
import authSilenceMiddleware from '#server/middlewares/authSilence.middleware.ts'
import authorizationMiddleware from '#server/middlewares/authorization.middleware.ts'

export default class extends LifecycleHook {
    public order = 97
    public hook_aliases = ['router']

    public async register(): Promise<void> {
        const router = new RouterService({
            debug: config.getOne(['router.debug', 'app.debug', 'debug'], false),
            logger: logger.child({ label: 'router' })
        })

        const needSetup = config.getOne(['setup.need_database', 'setup.need_users'], false)

        if (needSetup) {
            router.logger.warn('setup is required, setup middleware is enabled')
            router.use(setupMiddleware, 'global')
        }

        if (!needSetup) {
            router.use(authSilenceMiddleware, 'global')
            router.use(authorizationMiddleware, 'global')
        }

        container.set(RouterService, router)

        await emmitter.emitAndWait('router:registered', { router })
    }

    public async load(): Promise<void> {
        const router = container.get<RouterService>(RouterService)

        await router.addSource({
            id: 'root',
            directory: serverPath('api'),
            prefix: '/api',
        })

        await emmitter.emitAndWait('router:loaded', { router })

    }

    public async onBoot(): Promise<void> {
        const router = container.get<RouterService>(RouterService)

        await router.load()
    }

    public async onShutdown(): Promise<void> {
        const router = container.get<RouterService>(RouterService)

        router.clear()
    }
}
