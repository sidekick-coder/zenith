import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { services, RoleRepository, database, UserRepository, TokenRepository } from '@sidekick-coder/zenith-kit/server'

export default class extends LifecycleHook {
    public aliases = ['encrypt']

    public async register(): Promise<void> {
        services.repositories.register('roles', new RoleRepository(database))
        services.repositories.register('users', new UserRepository(database))
        services.repositories.register('tokens', new TokenRepository(database))
    }
}
