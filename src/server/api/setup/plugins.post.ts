import { config, defineHandler, logger, pluginService } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { set } from 'lodash-es'
import server from '#server/facades/server.facade.ts'
import { marketplacePluginSchema } from '#shared/schemas/marketplacePlugin.ts'

export default defineHandler(async ({ body }) => {
    const plugins = validator.validate(body, v => v.extras.array(marketplacePluginSchema()))

    const pconfig = config.get('plugins', {})

    for (const p of plugins) {
        const branch = p.branches.find(item => item.main)

        if (!branch) {
            logger.warn(`No main branch found for plugin ${p.id}`)
            continue
        }

        await pluginService.downloader.download({
            repository: p.repository,
            branch: branch?.branch,
        })

        set(pconfig, `registry.${p.id}.enabled`, true)
    }

    config.set('plugins', pconfig)

    setTimeout(() => server.reload(), 2000)

    return { success: true }
})
