import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface MarketplacePluginSchema extends ValidatorOutput<typeof marketplacePluginSchema> {}

export function marketplacePluginSchema() {
    return validator.create(v => v.looseObject({
        id: v.string(),
        name: v.string(),
        description: v.string(),
        repository: v.string(),
        readme: v.optional(v.string()),
    }))
}
