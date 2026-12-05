import { MigrationEntity, migrator } from '@sidekick-coder/zenith-kit/server'
import { orderBy } from 'lodash-es'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'

const command = new CliCommand('migrator:status')

const colors = command.colors

export function status(migrations: MigrationEntity[]) {
    command.table(migrations, [
        {
            label: 'source',
            width: 20,
            value: i => i.source || colors.dim('root'),
        },
        {
            label: 'status',
            width: 20,
            value: i => {
                if (i.status === 'pending') {
                    return colors.yellow(i.status)
                }

                if (i.status === 'executed') {
                    return colors.green(i.status)
                }

                if (i.status === 'skipped') {
                    return colors.dim(i.status)
                }

                return i.status
            }
        },
        {
            label: 'name',
            value: 'name',
        },
    ])
}

command
    .need('db', 'migrator', 'plugins')
    .helpGroup('migrator')
    .option('-s, --source <source>', 'Filter by source')
    .option('-r, --root ', 'Run only root migrations')
    .action(async (options: any) => {
        let items: any = await migrator.list(options)

        items = orderBy(items, ['status', 'source', 'name'], ['asc', 'desc', 'asc'])

        status(items)
    })


export default command
