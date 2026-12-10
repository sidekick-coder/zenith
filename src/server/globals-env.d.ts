import type { tryCatch } from '@sidekick-coder/zenith-kit/shared'

declare global {
    var $t: any
    var $try: typeof tryCatch
}
