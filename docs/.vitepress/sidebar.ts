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
        text: 'Features',
        items: [
            {
                text: 'Container',
                link: '/features/container'
            },
            {
                text: 'Config',
                link: '/features/config'
            },
            {
                text: 'Logger',
                link: '/features/logger'
            },
            {
                text: 'Events',
                link: '/features/events'
            },
            {
                text: 'Shell',
                link: '/features/shell'
            },
            {
                text: 'Encrypt',
                link: '/features/encrypt'
            },
            {
                text: 'Hasher',
                link: '/features/hasher'
            },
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
