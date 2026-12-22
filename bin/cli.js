#!/usr/bin/env node
import path from 'path'
import EnvService from '@sidekick-coder/zenith-kit/server/services/EnvService'
import { WrapperService } from '@sidekick-coder/zenith-kit/server'
import { serverPath } from '@sidekick-coder/zenith-kit/server'

process.env['ZENITH_BASE_PATH'] = path.resolve(import.meta.dirname, '..')

const wrapper = new WrapperService()

let filename = serverPath('cli.mjs')

if (process.env.NODE_ENV !== 'production') {
    filename = serverPath('cli.ts')
}

EnvService
    .create()
    .addFile(path.join(import.meta.dirname, '..', '.env'))
    .load()


async function main() {
    const node = await wrapper.spawn([
        filename,
        ...process.argv.slice(2)
    ])

    process.on('SIGINT', () => node.kill())
    process.on('SIGTERM', () => node.kill())
    process.on('exit', () => node.kill())
}

main().catch(err => {
    console.error(err)
    process.exit(1)
})

