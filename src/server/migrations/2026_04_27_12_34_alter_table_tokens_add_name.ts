import { defineMigration } from '@sidekick-coder/zenith-kit/server'
import { Kysely } from 'kysely'

export default defineMigration({
    skip: true,
    async up(db: Kysely<any>): Promise<void> {
        await db.schema.alterTable('tokens')
            .addColumn('name', 'varchar(255)')
            .execute()
    },
    async down(db: Kysely<any>): Promise<void> {
        await db.schema.alterTable('tokens')
            .dropColumn('name')
            .execute()
    }
})

