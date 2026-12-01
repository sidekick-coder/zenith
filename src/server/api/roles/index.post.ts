import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async ({ body, acl }) => {
    acl.authorize('create', 'Role')

    const payload = validator.validate(body, v => v.object({
        name: v.pipe(v.string(), v.minLength(3)),
        description: v.optional(v.string()),
    }))

    return repositories.roles.create(payload)
})
