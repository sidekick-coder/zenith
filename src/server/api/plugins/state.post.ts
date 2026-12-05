import * as v from 'valibot'
import { pluginService } from '@sidekick-coder/zenith-kit/server'
import type { HttpContext } from '#server/contracts/httpContext.contract.ts'
import validator from '#shared/services/validator.service.ts'
import server from '#server/facades/server.facade.ts'

export default async function({ acl, body }: HttpContext) {
    acl.authorize('update', 'Plugin')

    const states = validator.validate(body, v.array(v.object({
        id: v.string(),
        enable: v.boolean(),
    })))

    for (const state of states) {
        const plugin = await pluginService.repository.findByIdOrFail(state.id)

        if (state.enable) {
            plugin.enable()
        } else {
            plugin.disable()
        }
    }

    setTimeout(() => server.reload(), 1000)

    return { success: true }
}
