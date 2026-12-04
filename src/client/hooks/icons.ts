import { LifecycleHook } from '@sidekick-coder/zenith-kit/shared'
import { IconService } from '@sidekick-coder/zenith-kit/client'

export default class extends LifecycleHook {
    public async register(): Promise<void> {
        const icon = new IconService()

        icon.load()
    }
}
