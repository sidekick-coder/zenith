import type { ConfigService, ContainerService } from '@sidekick-coder/zenith-kit/shared'
import type { tryCatch } from '@sidekick-coder/zenith-kit/shared'

// Works correctly
export {}

declare global {
    var __CONFIG__: any | undefined
    var __CONTAINER__: Record<string, any> | undefined
    var __STATE__: Record<string, any> | undefined

    var config: ConfigService | undefined // only on dev
    var container: ContainerService | undefined // only on dev

    var $t: (key: string, args?: Record<string, any>) => string
    var $dt: (date: Date | string | number, format?: string) => string
    var $d: (date: Date | string | number, format?: string) => string
    var $try: tryCatch
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $t(key: string, ...args: any[]): string;
    $dt(value: any, options?: Intl.DateTimeFormatOptions): string;
    $d(value: any, options?: Intl.DateTimeFormatOptions): string;
    $translator: TranslatorService;
  }
}

