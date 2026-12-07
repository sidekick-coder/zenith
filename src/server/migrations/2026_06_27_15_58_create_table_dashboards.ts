import { defineMigration } from '@sidekick-coder/zenith-kit/server'

const table = 'dashboards'

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('name', 'varchar', (col) => col.notNull())
            .addColumn('description', 'text')
            .addTimestampColumns()
            .addSoftDeleteColumn()
            .execute()

    },
    async down(db) {
        await db.schema.dropTable(table).execute()
    }
})

