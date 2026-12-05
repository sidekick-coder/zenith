import path from 'node:path'
import mime from 'mime'
import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { drive } from '@sidekick-coder/zenith-kit/server'
import { encrypt } from '@sidekick-coder/zenith-kit/server'
import BaseException from '#server/exceptions/base.ts'
import validator from '#shared/services/validator.service.ts'
import FileEntity from '#server/entities/file.entity.ts'
import { cuid } from '#server/utils/cuid.util.ts'

export default defineHandler(async ({ acl, params, query, request }) => {
    const payload = validator.validate(query, v => v.object({ 
        client_name: v.string(), 
        drive: v.optional(v.string()),
        public: v.optional(v.boolean())
    }))

    const current = drive.use(payload.drive || drive.defaultDrive)

    const size = request.headers['content-length']
        ? Number(request.headers['content-length'])
        : null

    acl.authorize('upload', 'DriveEntry', current)

    const ext = path.extname(payload.client_name)
    const filename = `${cuid()}${ext}`

    if (request.readableEnded || request.destroyed) {
        throw new BaseException('Request body is required for upload', 400)
    }


    if (!size || size <= 0) {
        throw new BaseException('Content-Length header is required for upload', 400)
    }

    await current.writeStream(filename, request as any)

    const file = await FileEntity.create({
        client_name: payload.client_name,
        // @ts-expect-error ignore for now
        public: payload.public ? 1 : 0,
        mimetype: mime.getType(payload.client_name) || 'application/octet-stream',
        filename: filename,
        drive: current.selected!,
    })

    await file.loadUrl()

    return { success: true }
})
