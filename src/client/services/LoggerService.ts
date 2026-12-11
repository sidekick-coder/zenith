import { LoggerService as BaseService } from '@sidekick-coder/zenith-kit/shared'
import type { LoggerChildOptions, LoggerLevel } from '@sidekick-coder/zenith-kit/shared'

const colors: any = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    underscore: '\x1b[4m',
    blink: '\x1b[5m',
    reverse: '\x1b[7m',
    hidden: '\x1b[8m',

    fgBlack: '\x1b[30m',
    fgRed: '\x1b[31m',
    fgGreen: '\x1b[32m',
    fgYellow: '\x1b[33m',
    fgBlue: '\x1b[34m',
    fgMagenta: '\x1b[35m',
    fgCyan: '\x1b[36m',
    fgWhite: '\x1b[37m',

    bgBlack: '\x1b[40m',
    bgRed: '\x1b[41m',
    bgGreen: '\x1b[42m',
    bgYellow: '\x1b[43m',
    bgBlue: '\x1b[44m',
    bgMagenta: '\x1b[45m',
    bgCyan: '\x1b[46m',
    bgWhite: '\x1b[47m',
}

export default class LoggerService extends BaseService {
    private commonMeta: any = {}

    constructor(commonMeta: any = {}) {
        super()
        this.commonMeta = commonMeta
    }

    public color(text: string, color: keyof typeof colors): string {
        return (colors as any)[color] + text + colors.reset
    }

    public log(level: LoggerLevel, message: string, meta?: any): void {
        if (!this.isEnabled(level)) return

        const { label } = this.commonMeta

        const colorLevels: Record<LoggerLevel, keyof typeof colors> = {
            info: 'fgCyan',
            debug: 'fgBlue',
            warn: 'fgYellow',
            error: 'fgRed',
            verbose: 'fgGreen',
            silly: 'fgMagenta',
        }

        let result = this.color(`[${level}]`, colorLevels[level]) + ' '

        if (label) {
            result += `[${label}] `
        }

        result += message

        console.log(result, meta)
    }

    public child(options: LoggerChildOptions): LoggerService {
        const { level, label, meta, ...rest } = options

        const logMeta: Record<string, any> = { ...this.commonMeta, }

        if (label) {
            logMeta.label = label
        }

        if (meta) {
            Object.assign(logMeta, meta)
        }

        if (Object.keys(rest).length > 0) {
            Object.assign(logMeta, rest)
        }

        const logger = new LoggerService(logMeta)

        if (level) {
            logger.setLevel(level)
        }

        return logger
    }
}
