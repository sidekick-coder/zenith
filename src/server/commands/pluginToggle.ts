import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import { pluginService } from '@sidekick-coder/zenith-kit/server'

const command = new CliCommand('plugin:toggle')
    .need('plugins')
    .helpGroup('plugins')
    .option('-p, --plugin <id>', 'Module name/id/alias to toggle')
    .action(async (options) => {
        let id = options.plugin

        if (!id) {
            const all = await pluginService.repository.findMany()

            id = await command.inquirer.select({
                message: 'Select a plugin to toggle',
                choices: all.map(p => ({
                    name: p.name,
                    value: p.id 
                })),
            })
        }

        if (!id) {
            command.error('No plugin id provided')
            return
        }

        const plugin = await pluginService.repository.findByIdOrFail(id)

        plugin.toggle()
    })

export default command
