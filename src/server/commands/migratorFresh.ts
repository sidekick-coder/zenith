import { confirm } from '@inquirer/prompts'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import orderBy from 'lodash-es/orderBy.js'

interface Options {
    source?: string
    steps?: number
    yes?: boolean
}

const command = new CliCommand('migrator:fresh')
    .need('db', 'migrator', 'shell', 'drive')
    .helpGroup('migrator')
    .description('Rollback all migrations and re-run them')
    .option('-s, --source <string>', 'Filter by source name')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (options: Options) => {
        let migrations = await migrator.list({ source: options.source, })
        let rollback = migrations.filter(m => m.status === 'executed')

        rollback = orderBy(rollback, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])
        migrations = orderBy(migrations, ['executedAt', 'source', 'name'], ['asc', 'asc', 'asc'])

        if (options.steps !== undefined) {
            migrations = migrations.slice(0, options.steps)
        }

        if (migrations.length === 0) {
            console.log('No migrations to rollback')
            return
        }


        if (!options.yes) {
            const columns = [
                {
                    label: 'source',
                    value: 'source',
                    width: 20 
                },
                {
                    label: 'name',
                    value: 'name' 
                },
            ]

            if (rollback.length > 0) {
                console.log('The following migrations will be rolled back:')

                command.table(rollback, columns)
            }

            command.table(migrations, columns)

            const confirmed = await confirm({
                message: `rollback ${migrations.length} migration(s) and re-run them?`,
                default: false,
            })

            if (!confirmed) {
                console.log('Cancelled')
                return
            }
        }



        for await (const migration of rollback) {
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

        for await (const migration of migrations) {
            const [error] = await $try(() => migrator.migrateUp(migration))

            if (error) {
                console.log(command.colors.red('[failed]'), migration.name, error.message)
                return
            }

            if (migration.status === 'skipped') {
                console.log(command.colors.dim('[skipped]'), migration.name)
                continue
            }

            console.log(command.colors.green('[executed]'), migration.name)
        }

    })

export default command
