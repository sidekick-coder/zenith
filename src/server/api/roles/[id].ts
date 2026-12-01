import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async ({ params, acl }) => {
    const roleId = validator.validate(params.id, v => v.extras.url.number())
    const role = await repositories.roles.findByIdOrFail(roleId)

    acl.authorize('read', role)

    return role
})
