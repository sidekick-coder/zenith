import container from '@sidekick-coder/zenith-kit/server/facades/container'
import DatabaseGateway from '@sidekick-coder/zenith-kit/server/gateways/DatabaseGateway'
import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { config, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import DatabaseService from '#server/services/DatabaseService.ts'

export default class DatabaseLifecycleHook extends LifecycleHook {
    public order = 2
    public aliases = ['database', 'db']

    public async register(): Promise<void> {

        const defaultConnection = config.get('database.default', 'memory')
        const connections = config.get('database.connections', {})

        connections['memory'] = { dialect: 'memory', }

        const service = DatabaseService.createTemporatyDatabase()

        service.defaultConnection = defaultConnection
        service.connections = connections

        service.logger = logger.child({ label: 'db' })
        service.debug = config.getOne(['database.debug', 'app.debug'], false)

        container.set(DatabaseService, service)

        if (!config.has('database')) {
            config.set('setup.need_database', true, 'runtime')

            service.logger.warn('using temporary connection, this is used only for setup, please configure a database connection')
        }
    }

    public async load(): Promise<void> {

        const service = container.get<DatabaseService>(DatabaseService)

        await service.load(service.defaultConnection || 'memory')

        await emmitter.emitAndWait('database:ready')

        container.set(DatabaseGateway, container.get(DatabaseService))
    }

    public async shutdown(): Promise<void> {
        const db = container.get<DatabaseService>(DatabaseService)

        await db.destroy()
    }
}
