import { createRequire } from 'module'
import { LoggerService as BaseService } from '@sidekick-coder/zenith-kit/shared'
import type { LoggerChildOptions } from '@sidekick-coder/zenith-kit/shared'
import type { Logger, LoggerOptions } from 'winston'
import winston from 'winston'

const require = createRequire(import.meta.url)

interface LoggerServiceOptions {
    winstonLogger?: Logger
}

export default class LoggerService extends BaseService {
    private logger: Logger

    constructor(options?: LoggerServiceOptions) {
        super()

        this.logger = options?.winstonLogger ||  winston.createLogger({ level: 'debug', })
    }

    public static print(
        object: any,
        indent: number = 0,
        seen = new WeakSet<object>()
    ): string {
        let result = ''

        if (object === null) {
            return 'null\n'
        }

        if (typeof object !== 'object') {
            return String(object) + '\n'
        }

        if (seen.has(object)) {
            return '[Circular]\n'
        }

        seen.add(object)

        for (const key in object) {
            let value: any

            try {
                value = object[key]
            } catch {
                result += `${'|'.padEnd(indent + 1, '-')} ${key}: [Unreadable]\n`
                continue
            }

            if (indent > 0) {
                result += '|' + '-'.repeat(indent) + ' '
            }

            result += key + ': '

            if (typeof value === 'function') {
                result += '[Function]\n'
                continue
            }

            if (value === null) {
                result += 'null\n'
                continue
            }

            if (typeof value === 'object') {
                if (indent >= 10) {
                    result += '[Max depth reached]\n'
                    continue
                }

                result += '\n' + LoggerService.print(value, indent + 2, seen)
                continue
            }

            try {
                result += String(value) + '\n'
            } catch {
                result += '[Unserializable]\n'
            }
        }

        return result
    }

    public static format(data: any) {
        const chalk = require('chalk').default

        const { raw, level, message, timestamp, label, stack, ...rest } = data

        if (raw) {
            return message
        }

        const colors: Record<string, string> = {
            error: 'red',
            warn: 'yellow',
            info: 'cyan',
            debug: 'blue',
        }

        const levelColor = (message: string) => {
            const color = colors[level]

            if (color) {
                return (chalk as any)[color](message)
            }

            return message
        }

        let result = ''

        result += `[${timestamp}] `

        result += levelColor(`[${level}]`)

        if (label) {
            result += ` ${chalk.gray(label)}`
        }

        result += ` ${message}`

        if (Object.keys(rest).length > 0) {
            result += '\n' + chalk.gray(LoggerService.print(rest).trim())
        }

        if (stack) {
            const lines = (stack as string).split('\n')
                .slice(1)
                .map(line => line.trim())
                .join('\n')

            result += '\n' + chalk.red(lines)
        }

        return result.trim()
    }

    public static console() {
        const winston = require('winston')
        const { format } = winston

        return new winston.transports.Console({
            format: format.combine(
                format.timestamp({ format: 'HH:mm:ss' }),
                format.printf(LoggerService.format)
            ),
        })
    }

    public static consoleJson() {
        const winston = require('winston')
        const { format } = winston
        return new winston.transports.Console({
            format: format.combine(
                format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                format.json()
            ),
        })
    }

    public static file(filename: string, level: string = 'info') {
        const winston = require('winston')

        return new winston.transports.File({
            filename,
            level,
            format: winston.format.json(),
        })
    }

    public static create(options?: LoggerOptions) {
        const winston = require('winston')

        return new LoggerService(winston.createLogger(options))
    }

    public info(message: string, meta?: any): void {
        if (!this.isEnabled('info')) return

        if (meta) {
            this.logger.info(message, meta)
            return
        }

        this.logger.info(message)
    }

    public debug(message: string, meta?: any): void {
        if (!this.isEnabled('debug')) return

        if (meta) {
            this.logger.debug(message, meta)
            return
        }

        this.logger.debug(message)
    }

    public warn(message: string, meta?: any): void {
        if (!this.isEnabled('warn')) return

        if (meta) {
            this.logger.warn(message, meta)
            return
        }

        this.logger.warn(message)
    }

    public error(err: string | Error, meta?: any): void {
        if (!this.isEnabled('error')) return

        if (typeof err !== 'string') {
            this.logger.error(err.message, {
                ...err,
                ...meta,
                stack: err.stack,
            })
            return
        }

        if (meta) {
            this.logger.error(err, meta)
            return
        }

        this.logger.error(err)
    }

    public child(options: LoggerChildOptions): LoggerService {
        const { level, label, meta, ...rest } = options

        const logMeta: Record<string, any> = {}

        if (label) {
            logMeta.label = label
        }

        if (meta) {
            Object.assign(logMeta, meta)
        }

        if (Object.keys(rest).length > 0) {
            Object.assign(logMeta, rest)
        }

        const logger = new LoggerService({ winstonLogger: this.logger.child(logMeta), })

        if (level) {
            logger.setLevel(level)
        }

        return logger
    }

    public addTransport(transport: any): void {
        this.logger.add(transport)
    }

    public addConsoleTransport(): LoggerService {
        this.addTransport(LoggerService.console())
        return this
    }

    public addFileTransport(filename: string, level: string = 'info'): LoggerService {
        this.addTransport(LoggerService.file(filename, level))
        return this
    }
}
