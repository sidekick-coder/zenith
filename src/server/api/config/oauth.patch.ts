import { defineAuthHandler, config } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async ({ acl, body }) => {
    acl.authorize('update', 'Config', { key: 'oauth' })

    const payload = validator.validate(body, v => v.object({
        google_enabled: v.optional(v.boolean()),
        google_client_id: v.optional(v.string()),
        google_client_secret: v.optional(v.string()),
    }))

    const auth: any = {
        ...config.get('oauth', {}),
        ...payload,
    }

    config.set('oauth', auth)

    return config.get('oauth', {})
})
