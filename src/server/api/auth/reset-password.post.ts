import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { auth } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, v => v.object({
        token: v.string(),
        password: v.pipe(v.string(), v.minLength(6)),
    }))

    const [error] = await $try(() => auth.resetPassword(payload.token, payload.password))

    if (error) {
        throw new BaseException(error.message || $t('Invalid or expired password reset token'), 400)
    }

    return { success: true, }
})
