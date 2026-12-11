import { LifecycleHook } from '@sidekick-coder/zenith-kit/shared'
import { container, emmitter, ServiceRegistry } from '@sidekick-coder/zenith-kit/client'

export default class extends LifecycleHook {
    public async register(): Promise<void> {
        const services = new ServiceRegistry()

        container.set(ServiceRegistry, services)

        await emmitter.emitAndWait('services:registered', { services })
    }
}
