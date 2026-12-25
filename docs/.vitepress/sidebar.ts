import type { DefaultTheme } from 'vitepress'

const guides: DefaultTheme.SidebarItem[] = []
const references: DefaultTheme.SidebarItem[] = []

guides.push({
    text: 'Introduction',
    items: [
        {
            text: 'About',
            link: '/about'
        },
    ]
})

guides.push({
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
    ]
})


guides.push({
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
            text: 'Database',
            link: '/features/database'
        },
        {
            text: 'Migrations',
            link: '/features/migrations'
        },
        {
            text: 'Repositories',
            link: '/features/repositories'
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
})

guides.push({
    text: 'Development',
    items: [
        {
            text: 'Introduction',
            link: '/development/introduction'
        },
        {
            text: 'Creating a Plugin',
            link: '/development/create-plugin'
        },
        {
            text: 'Basics',
            link: '/development/basics'
        },
        // {
        //     text: 'Folder Structure',
        //     link: '/development/folder-structure'
        // },
        {
            text: 'Building',
            link: '/development/build'
        },
        {
            text: 'Deploy',
            link: '/development/deploy'
        },
        {
            text: 'CLI',
            link: '/development/cli'
        }
    ]
})

references.push({
    text: 'DatabaseRepository',
    link: '/references/database-repository'
})

export default {
    '/': guides,
    '/references/': references
}
