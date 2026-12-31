import { defineListener } from '@sidekick-coder/zenith-kit/client'
import { defineHandler, emmitter } from '@sidekick-coder/zenith-kit/server'
import type { DefineListener } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ response, query }) => {

    const payload = validator.validate(query, v => v.object({ event: v.extras.url.array(v.string()), }))

    response.setHeader('Content-Type', 'text/event-stream')
    response.setHeader('Cache-Control', 'no-cache')
    response.setHeader('Connection', 'keep-alive')
    response.setHeader('X-Accel-Buffering', 'no')
    response.setHeader('Content-Encoding', 'none')

    response.flushHeaders()

    const listeners: DefineListener[] = []

    for (const event of payload.event) {
        const listener = defineListener(event, (payload) => {
            const data = {
                event,
                data: payload
            }

            response.write(`data: ${JSON.stringify(data)}\n\n`)

            if (typeof response.flush === 'function') {
                response.flush()
            }
        })

        listeners.push(listener)

        emmitter.on(event, listener.listener)
    }

    function unsubscribe() {
        for (const listener of listeners) {
            emmitter.off(listener.event, listener.listener)
        }
    }

    response.on('close', unsubscribe)
})
