import { confirm } from '@inquirer/prompts'
import { MigrationEntity, migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import orderBy from 'lodash-es/orderBy.js'
import { status } from './migratorStatus.ts'

interface Options {
    source?: string
    yes?: boolean
}

export async function rollback(migrations: MigrationEntity[]) {
    for await (const migration of migrations) {
        const [error] = await $try(() => migrator.migrateDown(migration))

        if (error) {
            console.log(command.colors.red('[failed]'), migration.name, error.message)
            return
        }

        if (migration.status === 'skipped') {
            console.log(command.colors.dim('[skipped]'), migration.name)
            continue
        }

        console.log(command.colors.blue('[rolled back]'), migration.name)
    }
}

const command = new CliCommand('migrator:rollback')
    .need('db', 'migrator', 'shell', 'drive')
    .helpGroup('migrator')
    .description('Rollback pending migrations')
    .option('-s, --source <string>', 'Filter by source name')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (options: Options) => {
        let migrations = await migrator.list({ source: options.source, })

        migrations = migrations.filter(m => m.status === 'executed')

        migrations  = orderBy(migrations, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])

        if (migrations.length === 0) {
            console.log('No pending migrations')
            return
        }

        if (!options.yes) {
            console.log('The following migrations will be rolled back:')

            status(migrations)

            const confirmed = await confirm({
                message: `Rollback ${migrations.length} migration(s)?`,
                default: true,
            })

            if (!confirmed) {
                console.log('Cancelled')
                return
            }
        }

        await rollback(migrations)
    })

export default command
