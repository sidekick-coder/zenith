import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async ({ params, acl }) => {
    const id = validator.validate(params.id, v => v.extras.url.number())

    const role = await repositories.roles.findByIdOrFail(id)

    acl.authorize('delete', role)

    await repositories.roles.deleteById(id)

    return { success: true, }
})
