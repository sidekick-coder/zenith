import { container, LifecycleService, EmmitterService, RouterService } from '@sidekick-coder/zenith-kit/client'
import { ConfigService, firstDefined, LoggerService, tryCatch } from '@sidekick-coder/zenith-kit/shared'
import type { App } from 'vue'
import PluginService from './services/PluginService.ts'
import { defineGlobals } from '#shared/utils/defineGlobals.ts'


interface AppOptions {
    logger: LoggerService
    configEntries: Record<string, any>
    containerEntries: Record<string, any>
}


export async function createApp(options: AppOptions) {
    const logger = options.logger || new LoggerService()

    defineGlobals(container, logger)

    const config = new ConfigService()

    const lifecycle = new LifecycleService({
        debug: config.getOne(['lifecycle.debug', 'app.debug', 'debug'], false),
        logger: logger.child({ label: 'lifecycle' }),
    })


    container.loadFromRecord(options.containerEntries || {})
    config.loadFromRecord(options.configEntries || [])

    lifecycle.addImports(import.meta.glob('./hooks/*.ts', { eager: true }))

    const emmiter = new EmmitterService({
        logger: logger.child({ 
            label: 'emmitter',
            level: firstDefined(
                config.get('emmitter.log_level'),
                config.get('app.log_level'),
                config.get('log_level'),
            )
        }),
    })

    // const translator = createTranslatorService({
    //     ...container.get<Record<string, any>>('state').translator,
    //     debug: config.getOne(['translator.debug', 'app.debug', 'debug'], false),
    //     logger: logger.child({ label: 'translator' }),
    // })

    container
        .set(ConfigService, config)
        .set(LifecycleService, lifecycle)
        .set(LoggerService, logger)
        .set(EmmitterService, emmiter)
    // .set(TranslatorService, translator)

    await PluginService.create()
        .setDebug(config.getOne(['plugins.debug', 'app.debug', 'debug'], false))
        .setLogger(logger.child({ label: 'plugins' }))
        .load()

    await emmiter.emit('plugins:loaded', { plugins: PluginService })

    await lifecycle.emit(['register', 'load', 'boot'])

    const app = container.get<App>('app')
    const router = container.get<RouterService>(RouterService)

    return {
        app,
        router,
        config,
        lifecycle,
        emmiter
    }
}


