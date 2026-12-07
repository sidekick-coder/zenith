import { orderBy } from 'lodash-es'
import { CliCommand, router  } from '@sidekick-coder/zenith-kit/server'
import type { TableColumn } from '@sidekick-coder/zenith-kit/server'

const command = new CliCommand('route:list')
    .helpGroup('router')
    .need('router', 'modules', 'plugins')
    .option('--json', 'Output in JSON format')
    .option('--source,-m <source>', 'Filter by source name')
    .option('--sort-by <field>', 'Sort by field (source, path, method)')
    .option('--sort-desc <desc>', 'Sort in descending order')
    .action(async (options: any) => {
        let routes: any[] = router.list()

        routes = routes.map(r => ({
            method: r.method,
            path: r.path,
            source: r.metadata?.source || r.metadata?.module || 'unknown',
            metadata: r.metadata,
        }))

        let sortBy: string[] = ['source']
        let sortDesc: ('asc'|'desc')[] = ['desc']

        if (options.source) {
            routes = routes.filter(r => r.metadata?.source === options.source)
        }


        if (options['sortBy']) {
            sortBy = options['sortBy'].split(',').map((f: string) => f.trim())
        }

        if (options['sortDesc']) {
            sortDesc = options['sortDesc'].split(',').map((d: string) => d.trim())
        }

        routes = orderBy(routes, sortBy, sortDesc)

        if (options.json) {
            console.log(JSON.stringify(routes))
            return
        }

        if (routes.length === 0) {
            console.log('No routes found')
            return
        }

        const columns: TableColumn[] = [
            {
                label: 'Method',
                value: 'method',
                width: 10,
            },
            {
                label: 'Path',
                value: 'path',
            },
        ]

        if (!options.source) {
            columns.unshift({
                label: 'Source',
                value: 'source',
                width: 15,
            })
        }

        command.table(routes, columns)
    })

export default command
