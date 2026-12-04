
import { CliCommand, env } from '@sidekick-coder/zenith-kit/server'

const command = new CliCommand('env:dump')
    .helpGroup('env')
    .option('-z, --zenith-only', 'Only output Zenith-specific environment variables', )
    .option('-j, --json', 'Output in JSON format', )
    .action(async (options) => {
        const vars = env.toRecord()

        let items = Object.entries(vars).map(([key, value]) => ({
            key,
            value 
        }))

        if (options.zenithOnly) {
            items = items.filter(({ key }) => key.startsWith('ZENITH_'))
        }

        if (options.json) {
            console.log(JSON.stringify(items))
            return
        }

        for (const { key, value } of items) {
            console.log(`${key}=${JSON.stringify(value)}`)
        }

    })

export default command
