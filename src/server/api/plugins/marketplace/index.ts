import { marketplace  } from '@sidekick-coder/zenith-kit/server'
import type { HttpContext } from '@sidekick-coder/zenith-kit/server'

export default async function({ middleware }: HttpContext) {
    await middleware('authorize', {
        action: 'list',
        subject: 'Plugin',
    })

    return await marketplace.list()
}
