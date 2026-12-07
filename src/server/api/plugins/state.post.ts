import { pluginService } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { HttpContext } from '#server/contracts/httpContext.contract.ts'
import server from '#server/facades/server.facade.ts'

export default async function({ acl, body }: HttpContext) {
    acl.authorize('update', 'Plugin')

    const states = validator.validate(body, v => v.extras.array(v.object({
        id: v.string(),
        enable: v.boolean(),
    })))

    for (const state of states) {
        const plugin = await pluginService.repository.findByIdOrFail(state.id)

        if (state.enable) {
            plugin.enable()
            continue
        }

        plugin.disable()
    }

    setTimeout(() => server.reload(), 1000)

    return { success: true }
}
