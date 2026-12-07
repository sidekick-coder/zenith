import { CliCommand, ulid } from '@sidekick-coder/zenith-kit/server'

const command = new CliCommand('util:ulid')

command
    .helpGroup('utils')
    .description('Generate a unique plugin ID to be added to zenith.config.yml file')
    .action(async () => {
        const id = ulid()

        console.log(id)
    })

export default command




