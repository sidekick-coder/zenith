import { defineMiddleware, config } from '@sidekick-coder/zenith-kit/server'

export default defineMiddleware((ctx) => {
    const exclude = [
        /\.js$/,
        /\.css$/,
        /\.png$/,
        /\.jpg$/,
        /\.jpeg$/,
        /\.gif$/,
        /\.json$/,
        /\/api\/setup/,
        /\/api\/health/,
        /\/setup/,
    ]

    const shouldExclude = exclude.some((pattern) => {
        if (typeof pattern === 'string') {
            return ctx.url.startsWith(pattern)
        }

        return pattern.test(ctx.url)
    })

    if (shouldExclude) {
        return
    }


    const setup = config.get('setup')

    const completed = !setup?.need_database && !setup?.need_users

    if (completed) {
        return
    }

    return { redirect: '/setup', }
})
