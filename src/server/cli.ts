import { styleText } from 'node:util'
import CliService, { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import { dataPath, serverPath } from '@sidekick-coder/zenith-kit/server/utils/basePath'
import container from '@sidekick-coder/zenith-kit/server/facades/container'
import emmitter from '@sidekick-coder/zenith-kit/server/facades/emmitter'
import { Help } from 'commander'
import type { LoggerLevel } from '@sidekick-coder/zenith-kit/shared'
import { createApp } from './app.ts'
import LoggerService from './services/LoggerService.ts'

const logger = new LoggerService()

logger
    .setLevel((process.env.ZENITH_LOG_LEVEL || 'info') as LoggerLevel)
    .addFileTransport(dataPath('logs/cli-error.log'), 'error')
    .addFileTransport(dataPath('logs/cli.log'))

const { config, emmiter, lifecycle } = await createApp({ logger })

const cli = CliService
    .create()
    .setLogger(logger.child({ label: 'cli' }))
    .setDebug(config.getOne(['cli.debug', 'app.debug', 'debug'], false))
    .setEmmitter(emmitter)

cli.addDir(serverPath('commands'))

container.set(CliService, cli)

await emmiter.emitAndWait('cli:registered', { cli })

async function onPreAction(command: CliCommand) {

    // enable logger console transport
    logger.addConsoleTransport()

    container.set(LoggerService, logger)

    const include = Array.from(command.needs)
    const defaults = ['TrasnlatorLifecycleHook']

    include.unshift(...defaults)

    await lifecycle.emit(['register', 'load', 'boot'], { include })
}

async function onPostAction(command: CliService) {
    const include = Array.from(command.needs)
    const defaults = ['TrasnlatorLifecycleHook']

    include.unshift(...defaults)

    await lifecycle.emit('shutdown', { include })
}

await cli.load()

cli.configureHelp({
    styleTitle: (str) => styleText('bold', str),
    styleCommandText: (str) => styleText('cyan', str),
    styleCommandDescription: (str) => styleText('magenta', str),
    styleDescriptionText: (str) => styleText('italic', str),
    styleOptionText: (str) => styleText('green', str),
    styleArgumentText: (str) => styleText('yellow', str),
    styleSubcommandText: (str) => styleText('blue', str),
    formatHelp(cmd, helper) {
        const group = cli.opts().helpGroup
        const prefix = cli.opts().helpPrefix

        if (group) {
            const originalVisibleCommands = helper.visibleCommands.bind(helper)

            helper.visibleCommands = (tc) => originalVisibleCommands(tc).filter(
                (sub) => sub.helpGroup() === group
            )
        }

        if (prefix) {
            const originalVisibleCommands = helper.visibleCommands.bind(helper)
            helper.visibleCommands = (tc) => originalVisibleCommands(tc).filter(
                (sub) => sub.name().startsWith(prefix)
            )
        }

        return Help.prototype.formatHelp.call(helper, cmd, helper)
    }
})

cli
    .name('zenith')
    .option('--help-group <helpGroup>', 'Filter commands by group')
    .option('--help-prefix <helpPrefix>', 'Filter commands by prefix')
    .hook('preAction', (_thisCommand, actionCommand) => onPreAction(actionCommand as any))
    .hook('postAction', (_thisCommand, actionCommand) => onPostAction(actionCommand as any))
    .parse()
