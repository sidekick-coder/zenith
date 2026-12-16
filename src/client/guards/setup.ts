import { config } from '@sidekick-coder/zenith-kit/client'
import type { NavigationGuard } from 'vue-router'

const setupGuard: NavigationGuard = (to) => {
    const setup = config.get<any>('setup')

    const completed = !setup?.need_database && !setup?.need_plugins

    if (completed && to.path.startsWith('/setup')) {
        return '/'
    }

    if (completed) {
        return true
    }

    // not completed, redirect to setup
    if (!to.path.startsWith('/setup')) {
        return '/setup'
    }

    if (!setup?.need_database && to.path === '/setup/database') {
        return '/setup/plugins'
    }

    if (to.path === '/setup') {
        return true
    }

    return true
}

export default setupGuard

