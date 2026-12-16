import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import server from '#server/facades/server.facade.ts'

export default defineHandler(async ({ middleware }) => {
    await middleware('authorize', {
        action: 'restart',
        subject: 'Server',
    })

    setTimeout(() => server.reload(), 2000)

    return { success: true }
})
