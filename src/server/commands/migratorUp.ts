import { confirm } from '@inquirer/prompts'
import { migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import { status } from './migratorStatus.ts'
import { migrate } from './migratorLatest.ts'

interface Options {
    step?: number
    source?: string
    yes?: boolean
}

const command = new CliCommand('migrator:up')

command
    .need('db', 'migrator', 'shell', 'drive')
    .helpGroup('migrator')
    .description('Run pending migrations')
    .option('-n, --step-number <number>', 'Number of migrations to run', Number)
    .option('-s, --source <string>', 'Filter by source name')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (options: Options) => {
        const step = options.step ?? 1

        let pending = await migrator.list({ source: options.source })

        pending = pending
            .filter(m => !m.executedAt)
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice(0, step)

        if (pending.length === 0) {
            console.log('No pending migrations')
            return
        }

        if (!options.yes) {

            status(pending)

            const confirmed = await confirm({
                message: `Run ${pending.length} migration(s)?`,
                default: true,
            })

            if (!confirmed) {
                console.log('Cancelled')
                return
            }
        }

        await migrate(pending)
    })

export default command
