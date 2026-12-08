import config from '@sidekick-coder/zenith-kit/server/facades/config'
import container from '@sidekick-coder/zenith-kit/server/facades/container'
import PageRequestContextEntity from '@sidekick-coder/zenith-kit/server/entities/PageRequestContextEntity'
import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'

import { hasher, tokenRepository, userRepository, AuthService, emmitter } from '@sidekick-coder/zenith-kit/server'
import Permission from '#server/entities/permission.entity.ts'
import UserMeta from '#server/entities/userMeta.entity.ts'
import { loadPermissions } from '#server/loaders/createPermissionLoader.ts'

export default class extends LifecycleHook {
    public order = 3

    public async onPageRequest(ctx: PageRequestContextEntity): Promise<void> {
        const { request, cookies } = ctx

        const needSetup = config.getOne(['setup.need_database', 'setup.need_users'], false)

        if (needSetup) {
            return
        }

        const auth = container.get<AuthService>(AuthService)

        let token = cookies.get('Authorization', '')

        if (!token && request.headers['authorization']) {
            token = request.headers['authorization'] as string
        }

        if (!token) {
            return
        }

        const user = await auth.authenticate(token)

        if (!user) {
            return
        }

        await loadPermissions(user, {
            assignableType: 'user',
            assignableId: e => String(e.id),
        })

        ctx.setState('auth:user', user)

        const permissions = Permission.applyContext(user.permissions, { auth: { user: user }, })

        const metasRows = await UserMeta.list({ where: eb => eb('user_id', '=', user.id) })

        const metas = Object.fromEntries(metasRows.map(m => [m.name, m.value]))

        ctx.setState('permissions', permissions)
        ctx.setState('user:metas', metas)

        ctx.setConfigValue('oauth', { google_enabled: config.get('oauth.google_enabled', false), })
        ctx.setConfigValue('auth', config.get('auth', {}))
    }

    public async register(): Promise<void> {
        const auth = AuthService
            .create()
            .setHasher(hasher)
            .setUserRepository(userRepository)
            .setTokenRepository(tokenRepository)

        container.set(AuthService, auth)

        await emmitter.emitAndWait('auth:registered', { auth, })

        emmitter.on('page:request:start', ctx => this.onPageRequest(ctx))
    }
}

