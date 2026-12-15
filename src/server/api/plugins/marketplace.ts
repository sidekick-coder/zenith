import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import PluginMarketplaceService from '#server/services/PluginMarketplaceService.ts'

export default async function({ middleware }: HttpContext) {
    await middleware('authorize', {
        action: 'list',
        subject: 'Plugin',
    })

    const items = await PluginMarketplaceService.create().list()

    return { items }
}
