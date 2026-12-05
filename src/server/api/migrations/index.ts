import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput } from '@sidekick-coder/zenith-kit/shared'
import { migrator } from '@sidekick-coder/zenith-kit/server'

const schema = validator.create(v => v.object({
    name: v.optional(v.extras.url.array(v.string())),
    source: v.optional(v.string()),
}))

export function validate(payload: Record<string, unknown>) {
    return validator.validate(payload, schema)
}

export function list(payload: ValidatorInput<typeof schema>) {
    const validated = validator.validate(payload, schema)

    return migrator.list(validated)
}

export default async function({ acl, query }: HttpContext) {
    acl.authorize('list', 'Migration')

    const migrations = await list(query)

    return migrations
}
