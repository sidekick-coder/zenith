import { confirm } from '@inquirer/prompts'
import { MigrationEntity, migrator } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import { status } from './migratorStatus.ts'

interface Options {
    source?: string
    yes?: boolean
}

export async function migrate(migrations: MigrationEntity[]) {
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
}

const command = new CliCommand('migrator:latest')

command
    .need('db', 'migrator', 'shell', 'drive')
    .helpGroup('migrator')
    .description('Run all pending migrations')
    .option('-s, --source <string>', 'Filter by source name')
    .option('-y, --yes', 'Skip confirmation prompt')
    .action(async (options: Options) => {
        let pending = await migrator.list({ source: options.source })

        pending = pending
            .filter(m => !m.executedAt)
            .sort((a, b) => a.name.localeCompare(b.name))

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
