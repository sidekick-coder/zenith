import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import { validator  } from '@sidekick-coder/zenith-kit/shared'
import { migrator } from '@sidekick-coder/zenith-kit/server'


export default async function({ acl, query }: HttpContext) {
    acl.authorize('list', 'Migration')

    const payload = validator.validate(query, v => v.object({
        name: v.optional(v.extras.url.array(v.string())),
        source: v.optional(v.string()),
    }))

    await migrator.load()

    const migrations = await migrator.list(payload)

    return migrations
}
