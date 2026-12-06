/** This table was migrated to @sidekick-coder/zenith-plugin-files */
import { defineMigration } from '@sidekick-coder/zenith-kit/server'

const table = 'files'

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('public', 'boolean', col => col.notNull().defaultTo(false))
            .addColumn('drive', 'varchar(80)', col => col.notNull())
            .addColumn('mimetype', 'varchar(255)', col => col.notNull())
            .addColumn('client_name', 'varchar(255)', col => col.notNull())
            .addColumn('filename', 'text', col => col.notNull())
            .addColumn('origin', 'varchar(255)')
            .addColumn('purpose', 'varchar(255)')
            .addTimestampColumns()
            .addSoftDeleteColumn()
            .execute()

    },
    async down(db) {
        await db.schema.dropTable(table).execute()
    }
})


