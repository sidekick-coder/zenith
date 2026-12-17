import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import { NotFound, validator } from '@sidekick-coder/zenith-kit/shared'
import marketplace from '#server/facades/marketplace.ts'

export default async function({ acl, params }: HttpContext) {
    const repository = validator.validate(params.repository, v => v.pipe(v.string(), v.transform(decodeURIComponent)))

    acl.authorize('list', 'Plugin')

    const item = await marketplace.findByRepository(repository)

    if (!item) {
        throw new NotFound('MarketplacePlugin')
    }

    return item
}
