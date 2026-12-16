import fs from 'fs'
import path from 'path'
import { createHash } from 'crypto'
import { dataPath, readAndParse, serverPath } from '@sidekick-coder/zenith-kit/server'
import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import { dump } from 'js-yaml'
import MarketplaceScannerService from './MarketplaceScannerService.ts'


export interface MarketplaceServiceOptions {
    logger?: LoggerService
}

export default class MarketplaceService {
    public static __container_key = 'MarketplaceService'

    public logger: LoggerService
    public scanner: MarketplaceScannerService 
    public files: Set<string>

    constructor(options: MarketplaceServiceOptions = {}) {
        this.scanner = new MarketplaceScannerService()
        this.logger = options.logger ?? new LoggerService()

        this.files = new Set<string>()

        this.files.add(serverPath('resources', 'yml', 'marketplace.yml'))
    }

    public async findUrls(){
        const urls = new Set<string>()

        for (const f of this.files.values()) {
            const marketplace = await readAndParse(f)

            if (!marketplace?.plugins) {
                this.logger.warn(`Marketplace source ${f} has no plugins`)
                continue
            }

            for (const p of marketplace.plugins) {
                urls.add(p.repository)
            }
        }

        return Array.from(urls)
    }

    public async refresh(): Promise<void> {
        const items = await this.findUrls()

        const folder = dataPath('marketplace')

        if (!fs.existsSync(folder)) {
            await fs.promises.mkdir(folder, { recursive: true })
        }

        for (const url of items) {
            const [error, data] = await $try(() => this.scanner.scan(url))

            if (error) {
                this.logger.error(error)
                continue
            }

            const hash = createHash('sha256')
                .update(url)
                .digest('hex')


            const basename = path.format({
                name: hash,
                ext: '.yml',
            })

            const filename = path.join(folder, basename)

            await fs.promises.writeFile(filename, dump(data))

            this.logger.info('marketplace refreshed', {
                url,
                data 
            })
        }
    }
}
