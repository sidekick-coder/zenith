import path from 'path'
import chokidar from 'chokidar'
import { debounce } from 'lodash-es'
import { serverPath, EnvService, WrapperService } from '@sidekick-coder/zenith-kit/server'
import { LoggerService } from '@sidekick-coder/zenith-kit/shared'

const basePath = path.resolve(import.meta.dirname, '..')

process.env['ZENITH_BASE_PATH'] = basePath

const logger = new LoggerService()

logger.info = console.log
logger.error = console.log
logger.warn = console.log
logger.debug = console.log
logger.verbose = (...args) => {
    console.log( ...args)
}

const env = EnvService
    .create()
    .addFile(path.join(import.meta.dirname, '..', '.env'))
    .load()

const wrapper = new WrapperService()

let filename = serverPath('server.mjs')


if (process.env.NODE_ENV !== 'production') {
    filename = serverPath('server.ts')

    wrapper
        .addArg('--no-warnings')
        .addArg('--experimental-strip-types')
        .addArg('--enable-source-maps')
}


/** @type {import('child_process').ChildProcess} */
let child = null
let reloadPromise = null

async function start() {
    const execArgv = []

    if (process.env.NODE_ENV !== 'production') {
        execArgv.push('--no-warnings', '--experimental-strip-types')
    }

    // const data = wrapper.parse(process.argv.slice(2))
    wrapper.addEnv('ZENITH_BASE_PATH', basePath)

    child = await wrapper.fork(filename, process.argv.slice(2))

    child.on('error', logger.error)

    child.on('exit', (code, signal) => {
        if (code !== null && code !== 0) {
            logger.error(`server process exited with code ${code}`)
        }

        if (signal) {
            logger.debug(`server process killed with signal ${signal}`)
        }
    })

    // Listen for server-restart events from the child process
    child.on('message', (message) => {
        if (message === 'server-restart') {
            logger.info('server requested restart, reloading...')
            void reload().catch(() => {})
        }
    })
}

async function stop() {
    if (!child) return

    const current = child

    await new Promise((resolve, reject) => {
        current.send({ type: 'shutdown' })

        const timeout = setTimeout(() => {
            logger.error('Server process did not exit in time during reload.')
            current.kill('SIGTERM')
            reject(new Error('Server process did not exit in time during reload.'))
        }, 15000)

        current.once('exit', () => {
            clearTimeout(timeout)
            resolve()
        })
    })

    if (child === current) {
        child = null
    }
}

async function reload() {
    if (reloadPromise) {
        return reloadPromise
    }

    reloadPromise = (async () => {
        logger.info('Reloading server...')
        await stop()
        await start()
        logger.info('Server reload completed.')
    })()

    try {
        await reloadPromise
    } catch (error) {
        logger.error('Server reload failed:', error)
        throw error
    } finally {
        reloadPromise = null
    }
}

function kill() {
    if (child) {
        child.kill('SIGTERM')
    }

    logger.debug('shutting down...')

    process.exit(0)
}

const reloadDebounced = debounce(reload, 500)

async function run() {
    await start()

    if (!child) {
        logger.error('Failed to start server process')
        return
    }

    process.on('SIGINT', kill)
    process.on('SIGTERM', kill)

    const serverWatch = env.get('ZENITH_SERVER_WATCH', '')
    const nodeEnv = env.get('NODE_ENV')

    let watchEntries = [
        path.resolve(import.meta.dirname, '..', 'src', 'server'),
        path.resolve(import.meta.dirname, '..', 'src', 'shared'),
    ]

    let envEntries = env.get('ZENITH_SERVER_WATCH', '')

    envEntries = Array.isArray(envEntries) ? envEntries : envEntries.split(':')

    envEntries.map(e => watchEntries.push(e))

    watchEntries = watchEntries.filter(e => e && e.trim().length > 0)

    if (nodeEnv === 'production' || !serverWatch || watchEntries.length === 0) {
        return
    }

    if (!watchEntries.length) {
        logger.warn('No watch entries specified.')
        return
    }

    const ignore = [
        '.git',
        'node_modules',
        'package-lock.json',
        'dist'
    ]


    const watcher = chokidar.watch(watchEntries, {
        persistent: true,
        ignoreInitial: true,
        ignored: (path) => {
            if (ignore.some(i => path.includes(i))) {
                return true
            }

            return false
        }
    })

    watcher.on('all', (_event, path) => {
        logger.warn(`file change: ${path}`)

        reloadDebounced()
    })

    watcher.on('error', (error) => {
        logger.error('watcher error:', error)
    })

    watcher.on('ready', () => {
        logger.debug('watcher ready, watching for changes...')

        for (const entry of watchEntries) {
            logger.verbose(`watching: ${entry}`)
        }
    })

}

run().catch((error) => {
    logger.error(error)

    process.exit(1)
})
