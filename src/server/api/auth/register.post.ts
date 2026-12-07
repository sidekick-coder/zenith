import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import { defineHandler, config } from '@sidekick-coder/zenith-kit/server'
import { auth } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'
import schemas from '#shared/validators/index.ts'

export default defineHandler(async ({ body, user }) => {
    if (!config.get('auth.enable_registration', false)) {
        throw new BaseException('Registration is disabled', 403)
    }

    if (user) {
        throw new BaseException('Already logged in', 403)
    }

    const credentials = validator.validate(body, schemas.user.create)

    return auth.register(credentials)
})
