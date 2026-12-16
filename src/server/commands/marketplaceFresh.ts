import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import marketplace from '#server/facades/marketplace.ts'

const command = new CliCommand('marketplace:refresh')
    .helpGroup('marketplace')
    .action(async () => {
        await marketplace.refresh()
    })

export default command
