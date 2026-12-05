import type { HttpContext, MigrationEntity } from '@sidekick-coder/zenith-kit/server'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { orderBy } from 'lodash-es'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export async function rollback(migrations: MigrationEntity[]) {
    const ordered = orderBy(migrations, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])

    for await (const migration of ordered) {
        const [error] = await $try(() => migrator.migrateDown(migration))

        if (error) {
            migrator.logger.error(`failed: ${migration.name}`, error)
            throw error
        }

        if (migration.status === 'skipped') {
            migrator.logger.warn(`skipped: ${migration.name}`)
            continue
        }

        migrator.logger.info(`rollback: ${migration.name}`)
    }
}

export default async function ({ acl, body }: HttpContext) {
    acl.authorize('rollback', 'Migration')

    const payload = validator.validate(body, v => v.object({
        name: v.optional(v.extras.url.array(v.string())),
        source: v.optional(v.string()),
        limit: v.optional(v.extras.number()),
    }))

    let migrations = await migrator.list({
        name: payload.name,
        source: payload.source,
    })

    migrations = migrations.filter(m => m.status === 'executed')
    migrations = orderBy(migrations, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])

    if (payload.limit) {
        migrations = migrations.slice(0, payload.limit)
    }

    await rollback(migrations)

    return { success: true, }
}
