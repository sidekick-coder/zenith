import { defineMigration } from '@sidekick-coder/zenith-kit/server'
import { Kysely } from 'kysely'

export default defineMigration({
    skip: true,
    async up(db: Kysely<any>): Promise<void> {
        await db.schema.alterTable('users')
            .addColumn('verified_at', 'timestamp')
            .execute()
    },
    async down(db: Kysely<any>): Promise<void> {
        await db.schema.alterTable('users')
            .dropColumn('verified_at')
            .execute()
    }
})

