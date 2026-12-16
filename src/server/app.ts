import { dataPath, serverPath } from '@sidekick-coder/zenith-kit/server'
import { 
    ConfigManagerService,
    EmmitterService,
    LifecycleService,
    EnvService,
    container,
} from '@sidekick-coder/zenith-kit/server'

import { ConfigService, firstDefined  } from '@sidekick-coder/zenith-kit/shared'

import MarketplaceService from './services/MarketplaceService.ts'
import PluginService from '#server/services/PluginService.ts'
import LoggerService from '#server/services/LoggerService.ts'
import { defineGlobals } from '#shared/utils/defineGlobals.ts'


process.on('unhandledRejection', (reason: any, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason)
})

process.on('uncaughtException', (error: Error) => {
    console.error('Uncaught Exception:', error)
})

interface AppOptions {
    logger?: LoggerService
    config?: ConfigService
}

export async function createApp(options: AppOptions = {}) {
    const env = new EnvService()

    env.load()

    container.set(EnvService, env)

    // logger
    let logger: LoggerService = options.logger as LoggerService

    if (!options.logger) {
        logger = new LoggerService()

        logger
            .setLevel(env.get('ZENITH_LOG_LEVEL', 'info'))
            .addConsoleTransport()
            .addFileTransport(dataPath('logs/error.log'), 'error')
            .addFileTransport(dataPath('logs/console.log'))
    }

    container.set(LoggerService, logger)

    defineGlobals(container, logger)

    // config
    let config: ConfigService = options.config as ConfigService

    if (!options.config) {
        config = await ConfigManagerService
            .create({
                env: env,
                logger: logger.child({ label: 'config' }),
                silent: true,
            })
            .load()
    }

    container.set(ConfigService, config)

    // emmitter
    const emmiter = new EmmitterService({
        debug: config.getOne(['emmitter.debug', 'app.debug'], false),
        logger: logger.child({ label: 'emmitter' }),
    })

    container.set(EmmitterService, emmiter)

    // lifecycle
    const lifecycle = new LifecycleService({
        debug: config.getOne(['lifecycle.debug', 'app.debug'], false),
        logger: logger.child({ label: 'lifecycle' }),
        onError: async (err, ctx) => {
            const error = new Error(err.message || 'Lifecycle error')

            error.name = err.name || 'LifecycleError'

            Object.assign(error, ctx)

            logger.error(error)

            process.exit(1)
        }
    })

    container.set(LifecycleService, lifecycle)

    await lifecycle.addDirectory(serverPath('hooks'))

    await lifecycle.emit('register', { include: ['TrasnlatorLifecycleHook'] })

    // marketplace
    const marketplace = new MarketplaceService({
        logger: logger.child({ 
            label: 'marketplace',
            level: firstDefined(
                config.get('app.log_level'),
                config.get('marketplace.log_level'),
                logger.level,
            )
        }),
    })

    container.set(MarketplaceService, marketplace)

    // plugins
    const pluginService = new PluginService()

    pluginService
        .setDebug(config.getOne(['plugins.debug', 'app.debug', 'debug'], false))
        .setLogger(logger.child({ label: 'plugins' }))

    await pluginService.load()

    container.set(PluginService, pluginService)

    return {
        env,
        logger,
        config,
        emmiter,
        lifecycle
    }
}
