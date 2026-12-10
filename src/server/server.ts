import { register } from 'module'
import { dataPath } from '@sidekick-coder/zenith-kit/server'
import type { LoggerLevel } from '@sidekick-coder/zenith-kit/shared'
import { createApp } from './app.ts'
import LoggerService from './services/LoggerService.ts'

register('../../loader.js', import.meta.url)

const isDev = process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test'
const isProd = process.env.NODE_ENV === 'production'

const prettyLogger = isDev || process.env.ZENITH_LOG_PRETTY === 'true'

const logger = new LoggerService()

logger.setLevel((process.env.ZENITH_LOG_LEVEL || 'info') as LoggerLevel)
    .addFileTransport(dataPath('logs/app-error.log'), 'error')
    .addFileTransport(dataPath('logs/app.log'))

if (prettyLogger) {
    logger.addConsoleTransport()
}

if (isProd && prettyLogger) {
    logger.warn('Pretty logging is enabled in production.')
}

const { lifecycle } = await createApp({ logger })

async function exit(code = 0) {
    process.exit(code)
}

process.on('SIGINT', () => exit(0))

process.on('message', (data: any) => {
    if (data?.type === 'shutdown') {
        logger.info('server stopping...')
        exit(0)
    }
})

// console.log('server starting...', { config: config.dump(), })

await lifecycle.emit(['register', 'load', 'boot'])
