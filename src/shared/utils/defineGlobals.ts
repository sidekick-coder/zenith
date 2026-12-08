import { tryCatch   } from '@sidekick-coder/zenith-kit/shared'
import type { ContainerService, LoggerService } from '@sidekick-coder/zenith-kit/shared'
import { format } from 'date-fns'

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

    globalThis.$d = (date: Date | string | number, opts?: any) => {
        // logger.warn('global $d method is deprecated. use @sidekick-coder/zenith-plugin-localization instead.', {
        //     date,
        //     format
        // })

        if (container.has('LocalizationService')) {
            const service = container.get('LocalizationService') as any

            return service.date(date, opts)
        }

        return format(new Date(date), opts?.format || 'yyyy-MM-dd')
    }

    globalThis.$dt = (date: Date | string | number, opts?: any) => {
        // logger.warn('global $dt method is deprecated. use @sidekick-coder/zenith-plugin-localization instead.', {
        //     date,
        //     format
        // })

        if (container.has('LocalizationService')) {
            const service = container.get('LocalizationService') as any

            return service.date(date, opts)
        }

        return format(new Date(date), opts?.format || 'yyyy-MM-dd HH:mm')
    }
}
