import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import marketplace from '#server/facades/marketplace.ts'

const command = new CliCommand('marketplace:scan')
    .helpGroup('marketplace')
    .argument('<uri>', 'uri of the repository to scan')
    .action(async (uri: string) => {

        const data = await marketplace.scanner.scan(uri)

        console.log(data)
    })

export default command
