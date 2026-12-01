import { beforeEach, describe, expect, it } from 'vitest'
import { http, repositories } from '@sidekick-coder/zenith-kit/server'
import { HttpTesterService } from '@sidekick-coder/zenith-kit/test'

describe('DELETE /api/roles/[id]', () => {
    let api: HttpTesterService

    beforeEach(async () => {
        api = new HttpTesterService({ http })
        await api.loginByUsername('admin')
    })

    it('soft-deletes a role', async () => {
        let role = await repositories.roles.create({ name: 'Role delete integration test' })

        const response = await api.create(
            api.request.delete(`/api/roles/${role.id}`)
        )

        expect(response.body).toMatchObject({ success: true, })

        role = await repositories.roles.findByIdOrFail(role.id, { deleted: true })

        expect(role.deleted_at).toBeDefined()
    })
})
