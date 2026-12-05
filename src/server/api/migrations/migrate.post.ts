import type { HttpContext, MigrationEntity } from '@sidekick-coder/zenith-kit/server'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { orderBy } from 'lodash-es'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export async function migrate(migrations: MigrationEntity[]) {
    for await (const migration of migrations) {
        const [error] = await $try(() => migrator.migrateUp(migration))

        if (error) {
            migrator.logger.error(`failed: ${migration.name}`, error)
            throw error
        }

        if (migration.status === 'skipped') {
            migrator.logger.warn(`skipped: ${migration.name}`)
            continue
        }

        migrator.logger.info(`executed: ${migration.name}`)
    }
}

export default async function ({ acl, body }: HttpContext) {
    acl.authorize('migrate', 'Migration', body)

    const payload = validator.validate(body, v => v.object({
        name: v.optional(v.extras.url.array(v.string())),
        source: v.optional(v.string()),
        limit: v.optional(v.extras.number()),
    }))

    let migrations = await migrator.list({
        name: payload.name,
        source: payload.source,
    })

    migrations = migrations.filter(m => m.status === 'pending')

    migrations = orderBy(migrations, ['executedAt', 'source', 'name'], ['asc', 'asc', 'asc'])

    if (payload.limit) {
        migrations = migrations.slice(0, payload.limit)
    }

    await migrate(migrations)

    return { success: true, }
}
