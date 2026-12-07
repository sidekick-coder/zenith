import { defineMigration } from '@sidekick-coder/zenith-kit/server'

const table = 'dashboard_metas'

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('dashboard_id', 'integer', (col) => col.notNull()
                .references('dashboards.id')
                .onDelete('cascade')
            )
            .addColumn('name', 'varchar', (col) => col.notNull())
            .addColumn('value', 'text')
            .execute()
    },
    async down(db) {
        await db.schema.dropTable(table).execute()
    }
})
