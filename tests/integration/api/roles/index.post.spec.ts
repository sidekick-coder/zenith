import { beforeEach, describe, expect, it } from 'vitest'
import { http, repositories } from '@sidekick-coder/zenith-kit/server'
import { HttpTesterService } from '@sidekick-coder/zenith-kit/test'

describe('POST /api/roles', () => {
    let api: HttpTesterService

    beforeEach(() => {
        api = new HttpTesterService({ http })
    })

    it('requires authentication', async () => {
        const response = await api.post('/api/roles', { name: 'Unauthorized role', })

        expect(response.body).toMatchObject({ status: 401 })
    })

    it('creates a role', async () => {
        const payload = {
            name: 'Role create integration test',
            description: 'Role create description',
        }

        await api.loginByUsername('admin')

        const response = await api.post('/api/roles', payload)

        expect(response.body).toEqual({ 
            id: expect.any(Number),
            name: payload.name,
            description: payload.description,
            created_at: expect.any(String),
            updated_at: expect.any(String),
            deleted_at: null,
        })

        const role = await repositories.roles.findByIdOrFail(response.body.id)

        expect(role).toMatchObject({
            name: payload.name,
            description: payload.description,
        })
    })
})
