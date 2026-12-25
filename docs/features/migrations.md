# Migrations

Migrations change the database schema and keep track of those changes. Plugins
register a migration source with a unique `id` and the directory containing
their migration files.

## Registering a migration source

```ts
import path from 'node:path';
import { defineListener } from '@sidekick-coder/zenith-kit/server';

export default defineListener('migrator:registered', ({ migrator }) => {
    migrator.addSource({
        id: 'myplugin',
        directory: path.resolve(import.meta.dirname, '..', 'migrations'),
    });
});
```

Migration sources are loaded in source and file-name order, so use a numeric
prefix when migrations depend on one another:

```text
src/server/migrations/
├── 001_create_table_tracks.ts
├── 002_create_table_track_metas.ts
└── 003_create_table_queue_tracks.ts
```

## Migration files

A migration file exports an asynchronous `up` function to apply its change and
an asynchronous `down` function to undo it. Both receive a Kysely database
instance.

```ts
import { defineMigration } from '@sidekick-coder/zenith-kit/server';

const tableName = 'items';

export default defineMigration({
    async up(db) {
        await db.schema
            .createTable(tableName)
            .addColumn('id', 'integer', 
                column => column
                    .primaryKey()
                    .autoIncrement()
            )
            .addColumn('name', 'varchar(255)', column => column.notNull())
            .execute();
    },

    async down(db) {
        await db.schema.dropTable(tableName).execute();
    },
});
```

The file name identifies the migration, and its `up` function is run when the
migration is pending. Its `down` function is used when rolling it back.

Each migration runs inside its own database transaction. The migration
operation and its migration-record update are committed together. If either
the migration or the record update fails, the transaction is rolled back.

## Skipping a migration

Set `skip: true` on a migration when it should be recorded as skipped without
running its `up` function. 

Skipped migrations receive a `skipped` status and can be kept in the source without changing the database.

This is useful to mark migrations as legacy and/or move tables to a different code base


```ts
import { defineMigration } from '@sidekick-coder/zenith-kit/server';

export default defineMigration({
    skip: true,
    async up(db) {
        await db.schema
            .createTable('legacy_items')
            .addColumn('id', 'integer', column => column.primaryKey())
            .execute();
    },
    async down(db) {
        await db.schema.dropTable('legacy_items').execute();
    },
});
```

The migration remains visible in migration listings with `skipped` status.
Because its `up` function is not executed, the example does not create the
`legacy_items` table.
