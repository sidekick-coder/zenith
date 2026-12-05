import { migrator } from '@sidekick-coder/zenith-kit/server'
import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import { orderBy } from 'lodash-es'
import { rollback } from './rollback.post.ts'
import { migrate } from './migrate.post.ts'

export default async function({ acl, body }: HttpContext) {
    acl.authorize('fresh', 'Migration')

    const payload = validator.validate(body, v => v.object({
        name: v.optional(v.extras.url.array(v.string())),
        source: v.optional(v.string()),
    }))

    if (!payload.name && !payload.source) {
        throw new BaseException('must provide name or source')
    }

    let migrations = await migrator.list({
        name: payload.name,
        source: payload.source,
    })

    migrations = orderBy(migrations, ['executedAt', 'source', 'name'], ['asc', 'asc', 'asc'])

    let executed = migrations.filter(m => m.status === 'executed')

    executed = orderBy(executed, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])

    if (executed.length) {
        await rollback(executed)
    }

    await migrate(migrations)

    return { success: true, }

}
