import MarketplaceScannerService from './MarketplaceScannerService.ts'

export default class MarketplaceService {
    public static __container_key = 'MarketplaceService'

    public scanner: MarketplaceScannerService 

    constructor() {
        this.scanner = new MarketplaceScannerService()
    }
}
