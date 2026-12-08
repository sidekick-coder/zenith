import { defineMigration } from '@sidekick-coder/zenith-kit/server'
import { Kysely } from 'kysely'

export default defineMigration({
    skip: true,
    async up(db: Kysely<any>): Promise<void> {
        await db.schema.createTable('tokens')
            .addIdColumn()
            .addColumn('user_id',
                'integer',
                col => col
                    .notNull()
                    .references('users.id')
                    .onDelete('cascade')
            )
            .addColumn('token', 'varchar(255)', col => col.notNull().unique())
            .addColumn('type', 'varchar(255)', col => col.notNull().defaultTo('auth'))
            .addColumn('expires_at', 'timestamp')
            .addTimestampColumns()
            .execute()
    },
    async down(db: Kysely<any>): Promise<void> {
        await db.schema.dropTable('tokens').execute()
    }
})

