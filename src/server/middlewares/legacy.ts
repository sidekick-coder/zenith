import { defineMiddleware, logger } from '@sidekick-coder/zenith-kit/server'

export default defineMiddleware((ctx) => {
    const acl = {
        authorize(action: string, subject: string, conditions?: Record<string, any>) {
            logger.warn('acl is deprecated and was migrated to authroziation plugin, please use middleware fn', {
                url: ctx.url,
                method: ctx.method,
            })

            return ctx.middleware
                .options({ required: false })('authorize', {
                    action,
                    subject,
                    conditions
                })
        }
    }

    ctx.acl = acl
})
