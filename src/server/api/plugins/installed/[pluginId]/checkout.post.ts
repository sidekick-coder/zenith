import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import { pluginService, shell } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import server from '#server/facades/server.facade.ts'

export default async function({ params, body, acl }: HttpContext) {

    const id = validator.validate(params.pluginId, v => v.string())

    const payload = validator.validate(body, v => v.object({ commit_hash: v.string(), }))

    const plugin = await pluginService.repository.findByIdOrFail(id)

    acl.authorize('update', 'Plugin', plugin)

    await plugin.commits.checkout(payload.commit_hash)

    await shell.command('npm', ['install', '--omit=dev'], { cwd: plugin.directory, })

    setTimeout(() => server.reload(), 1000)

    return { success: true }
}
