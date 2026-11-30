import { Kysely } from 'kysely'

// emails was migrated to a dedicated plugin, so we can drop the table and all its data
const table = 'email_templates'

export async function up(db: Kysely<any>): Promise<void> {
    await db.schema.dropTable(table).execute()
}

export async function down(db: Kysely<any>): Promise<void> {
    await db.schema.createTable(table)
        .addIdColumn()
        .addColumn('name', 'varchar', (col) => col.notNull())
        .addColumn('key', 'varchar', (col) => col.notNull())
        .addColumn('subject', 'varchar', (col) => col.notNull())
        .addColumn('engine', 'varchar')
        .addColumn('body', 'text')
        .addTimestampColumns()
        .addSoftDeleteColumn()
        .addUniqueConstraint('email_templates_key_unique', ['key', 'deleted_at'])
        .execute()
}

