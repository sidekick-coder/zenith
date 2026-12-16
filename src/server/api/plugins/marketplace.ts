import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import marketplace from '#server/facades/marketplace.ts'

export default async function({ middleware }: HttpContext) {
    await middleware('authorize', {
        action: 'list',
        subject: 'Plugin',
    })

    return await marketplace.list()
}
