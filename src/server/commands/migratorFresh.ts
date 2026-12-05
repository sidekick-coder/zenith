import { confirm } from '@inquirer/prompts'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import orderBy from 'lodash-es/orderBy.js'
import { status } from './migratorStatus.ts'
import { rollback } from './migratorRollback.ts'
import { migrate } from './migratorLatest.ts'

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
        let executed = migrations.filter(m => m.status === 'executed')

        executed = orderBy(migrations, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])
        migrations = orderBy(migrations, ['executedAt', 'source', 'name'], ['asc', 'asc', 'asc'])

        if (options.steps !== undefined) {
            migrations = migrations.slice(0, options.steps)
        }

        if (migrations.length === 0) {
            console.log('No migrations to rollback')
            return
        }


        if (!options.yes) {
            if (executed.length > 0) {
                console.log('The following migrations will be rolled back:')

                status(executed)
            }

            console.log('The following migrations will be re-run:')

            status(migrations)


            const confirmed = await confirm({
                message: `rollback ${migrations.length} migration(s) and re-run them?`,
                default: false,
            })

            if (!confirmed) {
                console.log('Cancelled')
                return
            }
        }


        await rollback(executed)

        await migrate(migrations)
    })

export default command
