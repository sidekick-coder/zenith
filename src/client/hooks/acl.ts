import { LifecycleHook } from '@sidekick-coder/zenith-kit/shared'
import { container, logger } from '@sidekick-coder/zenith-kit/client'

export default class AclLifecycleHook extends LifecycleHook {
    public async register(): Promise<void> {
        const acl = {
            can: (action: string, subject: string) => {
                logger.warn('acl is deprecated')
            },
            cannot: (action: string, subject: string) => {
                logger.warn('acl is deprecated')
            }
        }

        container.set('AclEntity', acl)
        container.set('acl', acl)
    }
}
