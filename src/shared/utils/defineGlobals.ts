import { tryCatch   } from '@sidekick-coder/zenith-kit/shared'
import type { ContainerService, LoggerService } from '@sidekick-coder/zenith-kit/shared'

export function defineGlobals(container: ContainerService, logger: LoggerService) {

    globalThis.$try = tryCatch
    globalThis.$t = (key: string, args: Record<string, any> = {}) => {
        // logger.warn('global $t method is deprecated. use @sidekick-coder/zenith-plugin-localization instead.', {
        //     key,
        //     args
        // })

        if (container.has('LocalizationService')) {
            const service = container.get('LocalizationService') as any

            return service.t(key, args)
        }

        let translation = key

        if (!Object.keys(args).length) {
            return translation
        }

        Object.entries(args).forEach(([key, value]) => {
            translation = translation.replace(`:${key}`, String(value))
        })

        return translation
    }

    globalThis.$d = (date: Date | string | number, format: string = 'YYYY-MM-DD') => {
        // logger.warn('global $d method is deprecated. use @sidekick-coder/zenith-plugin-localization instead.', {
        //     date,
        //     format
        // })

        if (container.has('LocalizationService')) {
            const service = container.get('LocalizationService') as any

            return service.date(date, format)
        }

        return new Date(date).toISOString()
    }

    globalThis.$dt = (date: Date | string | number, format: string = 'YYYY-MM-DD HH:mm:ss') => {
        // logger.warn('global $dt method is deprecated. use @sidekick-coder/zenith-plugin-localization instead.', {
        //     date,
        //     format
        // })

        if (container.has('LocalizationService')) {
            const service = container.get('LocalizationService') as any

            return service.datetime(date, format)
        }

        return new Date(date).toISOString()
    }
}
