import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { marketplace } from '@sidekick-coder/zenith-kit/server'
import { CliCommand } from '@sidekick-coder/zenith-kit/server/services/CliService'
import type { MarketplacePluginSchema } from '@sidekick-coder/zenith-kit/shared'

function escapeText(value: string) {
    return value.replaceAll('\n', ' ').trim()
}

function renderMarketplace(items: MarketplacePluginSchema[]) {
    const plugins = items.map((item) => {
        const name = escapeText(item.name)
        const description = escapeText(item.description)

        let label = item.repository

        label = escapeText(label)

        const link = `[${label}](${item.repository})`

        return [
            `## ${name}`,
            '',
            '| Property | Value |',
            '| --- | --- |',
            `| ID | ${item.id} |`,
            `| Repository | ${link} |`,
            `| Description | ${description} |`,
        ].join('\n')
    })

    return [
        '# Marketplace',
        '',
        'These are plugins created and maintained by core team of zenith',
        '',
        ...plugins,
        '',
    ].join('\n')
}

const command = new CliCommand('marketplace:docs')
    .helpGroup('plugins')
    .need('marketplace')
    .option('-o, --output <path>', 'Output markdown file', 'docs/marketplace.md')
    .action(async (options: { output: string }) => {
        const items = await marketplace.list()
        const output = path.resolve(process.cwd(), options.output)

        await mkdir(path.dirname(output), { recursive: true })
        await writeFile(output, renderMarketplace(items), 'utf8')

        console.log(`Marketplace documentation written to ${output}`)
    })

export default command
