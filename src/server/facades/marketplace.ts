import { container } from '@sidekick-coder/zenith-kit/server'
import MarketplaceService from '#server/services/MarketplaceService.ts'

const marketplace = container.proxy(MarketplaceService)

export default marketplace
