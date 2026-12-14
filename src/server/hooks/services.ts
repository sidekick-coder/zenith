import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { container, emmitter, ServiceRegistry } from '@sidekick-coder/zenith-kit/server'
import { database, UserRepository } from '@sidekick-coder/zenith-kit/server'

export default class extends LifecycleHook {
    public aliases = ['services']
    public async register(): Promise<void> {
        const services = new ServiceRegistry()

        container.set(ServiceRegistry, services)

        await emmitter.emitAndWait('services:registered', { services })

        // services.repositories.register('users', new UserRepository(database))
        // services.repositories.register('roles', new RoleRepository(database))
        // services.repositories.register('tokens', new TokenRepository(database))
    }
}
