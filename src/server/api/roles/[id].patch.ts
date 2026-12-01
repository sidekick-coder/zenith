import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async ({ params, body, acl }) => {
    const id = validator.validate(params.id, v => v.extras.url.number())

    const payload = validator.validate(body, v => v.object({
        name: v.optional(v.pipe(v.string(), v.minLength(3))),
        description: v.optional(v.string()),
    }))

    const role = await repositories.roles.findByIdOrFail(id)

    acl.authorize('update', role)

    await repositories.roles.updateById(id, payload)

    Object.assign(role, payload)

    return role
})
