import { confirm } from '@inquirer/prompts'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import orderBy from 'lodash-es/orderBy.js'
import { status } from './migratorStatus.ts'
import { rollback } from './migratorRollback.ts'

interface Options {
    stepNumber?: number
    source?: string
    yes?: boolean
}

const command = new CliCommand('migrator:down')

command
    .need('db', 'migrator', 'shell', 'drive')
    .helpGroup('migrator')
    .description('Rollback executed migrations')
    .option('-n, --step-number <number>', 'Number of migrations to rollback', Number)
    .option('-s, --source <string>', 'Filter by source name')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (options: Options) => {
        const step = options.stepNumber ?? 1

        let executed = await migrator.list({ source: options.source })

        executed = executed.filter(m => m.status === 'executed')

        executed = orderBy(executed, ['executedAt', 'source', 'name'], ['desc', 'desc', 'desc'])

        executed = executed.slice(0, step)

        if (executed.length === 0) {
            console.log('No migrations to rollback')
            return
        }

        if (!options.yes) {
            status(executed)

            const confirmed = await confirm({
                message: `Rollback ${executed.length} migration(s)?`,
                default: false,
            })

            if (!confirmed) {
                console.log('cancelled')
                return
            }
        }

        await rollback(executed)
    })

export default command
