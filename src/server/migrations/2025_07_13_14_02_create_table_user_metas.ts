import { defineMigration } from '@sidekick-coder/zenith-kit/server'
import { Kysely } from 'kysely'

const table = 'user_metas'

export default defineMigration({
    skip: true,
    async up(db: Kysely<any>): Promise<void> {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('user_id', 'integer', col => col.notNull().references('users.id')
                .onDelete('cascade'))
            .addColumn('name', 'text', col => col.notNull())
            .addColumn('value', 'text')
            .addTimestampColumns()
            .addSoftDeleteColumn()
            .execute()
    },
    async down(db: Kysely<any>): Promise<void> {
        await db.schema.dropTable(table).execute()
    }
})

