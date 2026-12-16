import { config, dataPath, defineHandler, env, migrator } from '@sidekick-coder/zenith-kit/server'
import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import db from '#server/facades/db.facade.ts'
import server from '#server/facades/server.facade.ts'

async function migrate(){
    await migrator.load()

    const migrations = await migrator.list({ source: 'root' })

    for (const migration of migrations) {
        const [error] = await $try(async () => migrator.migrateUp(migration))

        if (error) {
            throw error
        }

        migrator.logger.info(`[${migration.status}] ${migration.source}: ${migration.name}`)
    }
}

export default defineHandler( async ({ body }) => {
    const payload = body
    const driver = payload.type
    const options = payload.options || {}
    const evaluatedOptions = {} as Record<string, any>

    const context = {
        env: env.toRecord(),
        data_path: dataPath(),
    }

    for (const key in options) {
        evaluatedOptions[key] = config.evaluate(options[key], context)
    }

    if (!config.get('setup.need_database')) {
        throw new BaseException($t('Database setup already completed'), 400)
    }

    const connection = db.createConnection(driver, evaluatedOptions)

    const database = config.get('database', {
        default: 'default',
        connections: {},
    })

    database.connections['default'] = connection
    
    config.set('database', database, 'runtime')

    db.connections = database.connections
    db.defaultConnection = database.default

    const [error] = await $try(async () => {
        await db.load('default')

        await migrate()
    })

    if (error) {
        throw error
    }

    database.connections['default'] = db.createConnection(driver, options)

    config.set('database', database)

    // reload server 
    // setTimeout(() => server.reload(), 2000)

    return { status: 200, }
})
