/** This table was migrated to @sidekick-coder/zenith-plugin-files */
import { defineMigration } from '@sidekick-coder/zenith-kit/server'

const table = 'file_metas'

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('file_id', 'integer', col => col.notNull()
                .references('files.id')
                .onDelete('cascade')
            )
            .addColumn('name', 'varchar(255)', col => col.notNull())
            .addColumn('value', 'text')
            .addTimestampColumns()
            .addSoftDeleteColumn()
            .execute()
    },
    async down(db) {
        await db.schema.dropTable(table).execute()
    }

})
