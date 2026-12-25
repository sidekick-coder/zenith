import type { DefaultTheme } from 'vitepress'


const sidebar: DefaultTheme.SidebarItem[] = [
    {
        text: 'Introduction',
        items: [
            {
                text: 'About',
                link: '/about'
            },
        ]
    },
    {
        text: 'Installation',
        items: [
            {
                text: 'Docker',
                link: '/installation/docker'
            },
            {
                text: 'Desktop',
                link: '/installation/desktop'
            },
            {
                text: 'Source',
                link: '/installation/source'
            },
        ],
    },
    {
        text: 'Plugins',
        items: [
            {
                text: 'Introduction',
                link: '/guides/plugins/introduction'
            },
            {
                text: 'Creating a Plugin',
                link: '/guides/plugins/creating-a-plugin'
            },
        ]
    },
    {
        text: 'Core',
        items: [
            {
                text: 'Container',
                link: '/guides/core/container'
            },
            {
                text: 'Logger',
                link: '/guides/core/logger'
            },
            {
                text: 'Events',
                link: '/guides/core/events'
            },
            {
                text: 'Drive',
                link: '/guides/core/drive'
            },
            {
                text: 'Scheduler',
                link: '/guides/core/scheduler'
            },
            {
                text: 'Shell',
                link: '/guides/core/shell'
            },
            {
                text: 'Encrypt',
                link: '/guides/core/encrypt'
            },
            {
                text: 'Hasher',
                link: '/guides/core/hasher'
            },
        ]
    },
    {
        text: 'Config',
        items: [
            {
                text: 'Config',
                link: '/guides/config/config'
            },
            {
                text: 'Config FS',
                link: '/guides/config/config-fs'
            },
            {
                text: 'Config S3',
                link: '/guides/config/config-s3'
            }
        ]
    },
    {
        text: 'Database',
        items: [
            {
                text: 'Database',
                link: '/guides/database/database'
            },
            {
                text: 'Migrations',
                link: '/guides/database/migrations'
            },
            {
                text: 'Database repository',
                link: '/guides/database/database-repository'
            },
            {
                text: 'User repository',
                link: '/guides/database/user-repository'
            },
        ]
    },
    {
        text: 'Router',
        items: [
            {
                text: 'Router',
                link: '/guides/router/router'
            },
            {
                text: 'Route files',
                link: '/guides/router/routes-files'
            },
            {
                text: 'Route FS routing',
                link: '/guides/router/routes-fs-routing'
            },
        ]
    },
    {
        text: 'Dashboards',
        items: [
            {
                text: 'Dashboards',
                link: '/guides/dashboard/intro'
            },
        ]
    }
]

export default sidebar
