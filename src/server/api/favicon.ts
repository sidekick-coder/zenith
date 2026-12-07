import fs from 'fs'
import { clientPath, defineHandler, env } from '@sidekick-coder/zenith-kit/server'

export default defineHandler(async ({ response }) => {
    let defaultIcon = clientPath('public', 'favicon.ico')

    if (env.production) {
        defaultIcon = clientPath('favicon.ico')
    }

    let contents = null

    contents = fs.readFileSync(defaultIcon)

    response.set('Content-Type', 'image/x-icon')

    response.send(contents)
})
