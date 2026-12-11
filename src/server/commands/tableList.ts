import { tryCatch } from '@sidekick-coder/zenith-kit/shared/utils/tryCatch'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import db from '#server/facades/db.facade.ts'

const command = new CliCommand('table:list')
    .need('db', 'services')
    .description('List all tables in the database')
    .option('-j, --json', 'Output in JSON format')
    .helpGroup('table')
    .action(async (options: any) => {
        const [error, response] = await tryCatch(async () => {
            const result = await db.introspection.getTables()

            return result
        })

        if (error) {
            console.log('Error executing query:', error)
            return
        }

        if (options.json) {
            console.log(JSON.stringify(response, null, 2))
            return
        }

        const items = response.map(r => ({
            name: r.name,
            columns: r.columns.map(c => c.name).join(', '),
        }))

        command.table(items)
    })

export default command
