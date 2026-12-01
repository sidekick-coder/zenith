import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { auth } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineHandler(async ({ body }) => {
    const data = validator.validate(body, v => v.object({ email: v.pipe(v.string(), v.email()), }))

    const user = await auth.users.findOne({ email: data.email, })

    if (!user) {
        return { success: true, }
    }

    await auth.sendPasswordResetEmail(user)

    return { success: true, }
})
