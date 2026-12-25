# Repositories

Repositories provide a common API for reading and writing application data.
Use `DatabaseRepository2` for database tables and `ConfigRepository` for
collections stored in the application configuration.

## DatabaseRepository2

Extend `DatabaseRepository2` for a Kysely-backed repository. Its generic
parameters are the database table name, primary-key column, optional query
options, and the entity type returned by the repository.

```ts
import {
    DatabaseRepository2,
    type SelectBuilder,
} from '@sidekick-coder/zenith-kit/server';
import {
    validator,
    type ValidatorInput,
} from '@sidekick-coder/zenith-kit/shared';

const schema = validator.create(v =>
    v.object({
        search: v.optional(v.string()),
    }),
);

export interface QueryOptions extends ValidatorInput<typeof schema> {}

export default class ItemRepository extends DatabaseRepository2<
    'items',
    'id',
    QueryOptions
> {
    public autoCreatedAt = true;
    public autoUpdatedAt = true;

    constructor(db: ItemRepository['db']) {
        super(db, 'items', 'id');
    }

    public query(payload: QueryOptions = {}) {
        let query = super.query(payload) as SelectBuilder<'items'>;

        const options = validator.validate(payload, schema);

        if (options.search) {
            query = query.where('name', 'like', `%${options.search}%`);
        }

        return query;
    }
}
```

The table name, primary key, and query builder are typed through the
`DatabaseRepository2` generic parameters and the application's database types.

The base class provides common methods for crud operations such as `findMany`, `findById`, `paginate`, `create`, `createMany`,

You can check all the available methods on the [DatabaseRepository2 API reference](/references/database-repository).

## ConfigRepository

Extend `ConfigRepository` for entities stored as an array under a configuration
key. Its constructor receives the configuration service, the key, and an
optional primary-key name. The default primary key is `id`.

```ts
import { ConfigRepository } from '@sidekick-coder/zenith-kit/server';
import {
    validator,
    type ValidatorInput,
    type ConfigService,
} from '@sidekick-coder/zenith-kit/shared';
import type { SettingSchema } from '#client/shared/schemas/setting.ts'

const schema = validator.create(v =>
    v.object({
        name: v.optional(v.string()),
    }),
);

export interface QueryOptions extends ValidatorInput<typeof schema> {}

export default class SettingRepository extends ConfigRepository<
    SettingSchema,
    QueryOptions
> {
    constructor(config: ConfigService) {
        super(config, 'app.settings', 'id');
    }

    public override query(payload: QueryOptions = {}): SettingSchema[] {
        const options = validator.validate(payload, schema);
        const settings = super.query();

        if (!options.name) {
            return settings;
        }

        return settings.filter(setting => setting.name === options.name);
    }
}
```

The repository reads and writes the array at `app.settings` and provides common
methods such as `findMany`, `findById`, `paginate`, `create`, `createMany`,
`updateById`, and `deleteById`. Override `query` when the repository needs
custom filtering or option handling.
