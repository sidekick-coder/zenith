import { defineAuthHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineAuthHandler(async (ctx) => {
    ctx.acl.authorize('manage', 'User')

    const payload = validator.validate(ctx.body, v => v.object({ user_id: v.number() }))

    const user = await repositories.users.verifyById(payload.user_id)

    return user

})
