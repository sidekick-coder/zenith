import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async ({ acl, query }) => {
    acl.authorize('read', 'Role')

    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({
            name: v.optional(v.string()),
            description: v.optional(v.string()),
            deleted: v.optional(v.boolean()),
        })
    ]))

    return repositories.roles.paginate(payload)
})
