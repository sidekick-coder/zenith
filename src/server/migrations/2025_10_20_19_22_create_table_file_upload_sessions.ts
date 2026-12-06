/** This table was migrated to @sidekick-coder/zenith-plugin-files */
import { defineMigration } from '@sidekick-coder/zenith-kit/server'

const table = 'file_upload_sessions'

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('purpose', 'varchar(255)', col => col.notNull())
            .addColumn('mime_types', 'text', col => col.notNull())
            .addColumn('max_size', 'integer', col => col.notNull())
            .addColumn('expires_at', 'timestamp', col => col.notNull())
            .execute()

    },
    down(db) {
        return db.schema.dropTable(table).execute()
    }
})
