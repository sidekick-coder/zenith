import { defineHandler, makeUrl } from '@sidekick-coder/zenith-kit/server'
import { auth } from '@sidekick-coder/zenith-kit/server'
import validator from '#shared/services/validator.service.ts'

export default defineHandler(async ({ query, response }) => {
    const token = validator.validate(query.token, v => v.string())

    const [error] = await $try(() => auth.users.verifyByToken(token))

    if (error) {
        const url = makeUrl('/auth/message', {
            query: {
                title: $t('Email Verification Failed'),
                message: error.message || $t('Invalid or expired email verification token')
            }
        })

        response.redirect(url.toString())

        return
    }

    const url = makeUrl('/auth/message', {
        query: {
            title: $t('Email Verified'),
            message: $t('Email verified successfully')
        }
    })

    response.redirect(url)
})
