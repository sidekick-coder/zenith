import { defineConfig } from 'vitepress'
import sidebar from './sidebar.ts'
import nav from './nav.ts'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: 'Zenith',
    description: 'A CMS to conquer it all',
    lang: 'en-US',
    head: [
        ['link', {
            rel: 'icon',
            href: '/favicon.ico'
        }]
    ],
    locales: {
        root: {
            label: 'English',
            lang: 'en',
            themeConfig: {
                sidebar,
                nav 
            }
        },
    },
    themeConfig: {
        search: { provider: 'local' },
        socialLinks: [
            {
                icon: 'github',
                link: 'https://github.com/sidekick-coder/zenith'
            }
        ]
    }
})
