import container from '@sidekick-coder/zenith-kit/server/facades/container'
import DatabaseGateway from '@sidekick-coder/zenith-kit/server/gateways/DatabaseGateway'
import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { config, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import { firstDefined } from '@sidekick-coder/zenith-kit/shared'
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

        service.logger = logger.child({ 
            label: 'db',
            level: firstDefined(
                config.get('app.log_level'),
                config.get('database.log_level'),
                logger.level,
            )
        })

        container.set(DatabaseService, service)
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
