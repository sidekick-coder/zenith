import { marketplace } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'

const command = new CliCommand('marketplace:scan')
    .helpGroup('marketplace')
    .argument('<uri>', 'uri of the repository to scan')
    .action(async (uri: string) => {

        const data = await marketplace.scanner.scan(uri)

        console.log(data)
    })

export default command
