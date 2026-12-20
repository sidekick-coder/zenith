import { marketplace } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'

const command = new CliCommand('marketplace:load')
    .helpGroup('marketplace')
    .action(async () => {
        await marketplace.load()
    })

export default command
