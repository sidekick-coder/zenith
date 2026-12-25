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
                link: '/plugins/introduction'
            },
            {
                text: 'Creating a Plugin',
                link: '/plugins/creating-a-plugin'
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
                text: 'Router',
                link: '/features/router'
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
                link: '/database/database'
            },
            {
                text: 'Migrations',
                link: '/database/migrations'
            },
            {
                text: 'Database repository',
                link: '/database/database-repository'
            },
            {
                text: 'User repository',
                link: '/database/user-repository'
            },
        ]
    },
    {
        text: 'Router',
        items: [
            {
                text: 'Router',
                link: '/router/router'
            },
            {
                text: 'Route files',
                link: '/router/routes-files'
            },
            {
                text: 'Route FS routing',
                link: '/router/routes-fs-routing'
            },
        ]
    },
]

export default sidebar
