import LifecycleHook from '@sidekick-coder/zenith-kit/shared/entities/LifecycleHook'
import { config, container, logger } from '@sidekick-coder/zenith-kit/server'
import { firstDefined } from '@sidekick-coder/zenith-kit/shared'
import MarketplaceService from '#server/services/MarketplaceService.ts'

export default class extends LifecycleHook {
    public aliases = ['marketplace']

    public async register(): Promise<void> {
        const marketplace = new MarketplaceService({
            logger: logger.child({
                label: 'marketplace',
                level: firstDefined(
                    config.get('app.log_level'),
                    config.get('marketplace.log_level'),
                    logger.level,
                )
            }),
        })

        container.set(MarketplaceService, marketplace)
    }

    public async load(): Promise<void> {
        const marketplace = container.get<MarketplaceService>(MarketplaceService)

        await marketplace.load()
    }
}
