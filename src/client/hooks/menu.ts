import { container, config, MenuService, auth, emmitter } from '@sidekick-coder/zenith-kit/client'
import { LifecycleHook } from '@sidekick-coder/zenith-kit/shared'

export default class extends LifecycleHook {
    public menu: MenuService

    public async addDashboards() {

        // dashboard 
        this.menu.add({
            layout: 'admin',
            label: $t('Dashboards'),
            to: '/admin/dashboards',
            icon: 'LayoutDashboard',
            group: $t('dashboards')
        })
    }

    public async register(): Promise<void> {
        const menu = new MenuService()

        container.set(MenuService, menu)

        this.menu = menu

        if (auth.user) {
            await this.addDashboards()
        }

        // auth
        menu.add({
            layout: 'admin',
            label: $t('Users'),
            to: '/admin/users',
            icon: 'Users',
            group: $t('users')
        })

        menu.add({
            layout: 'admin',
            label: $t('Permissions'),
            to: '/admin/permissions',
            icon: 'Lock',
            group: $t('authorization')
        })

        menu.add({
            layout: 'admin',
            label: $t('Roles'),
            to: '/admin/roles',
            icon: 'Shield',
            group: $t('authorization')
        })


        menu.add({
            label: $t('Tokens'),
            group: $t('tokens'),
            layout: 'admin',
            icon: 'Key',
            to: '/admin/tokens'
        })

        menu.add({
            label: $t('Config'),
            group: $t('auth'),
            layout: 'admin',
            icon: 'Settings',
            to: '/admin/config/auth'
        })

        // storage
        // menu.add({
        //     layout: 'admin',
        //     label: $t('Drives'),
        //     to: '/admin/drives',
        //     icon: 'Folder',
        //     group: $t('old-storage')
        // })
        //
        // menu.add({
        //     layout: 'admin',
        //     label: $t('Files'),
        //     to: '/admin/files',
        //     icon: 'File',
        //     group: $t('old-storage')
        // })

        // database 
        menu.add({
            layout: 'admin',
            label: $t('Migrations'),
            to: '/admin/migrations',
            icon: 'Database',
            group: $t('database')
        })

        menu.add({
            layout: 'admin',
            label: $t('Seeders'),
            to: '/admin/seeders',
            icon: 'database',
            group: $t('database')
        })


        // site
        menu.add({
            label: $t('Config'),
            layout: 'admin',
            group: $t('design'),
            icon: 'Settings',
            to: '/admin/settings/site/general'
        })

        menu.add({
            label: $t('Themes'),
            layout: 'admin',
            group: $t('design'),
            icon: 'Palette',
            to: '/admin/settings/site/appearance'
        })

        menu.add({
            group: $t('pwa'),
            label: $t('Config'),
            icon: 'Tablet',
            layout: 'admin',
            to: '/admin/settings/site/pwa'
        })

        menu.add({
            group: $t('localization'),
            label: $t('Config'),
            layout: 'admin',
            to: '/admin/translator/general'
        })

        menu.add({
            layout: 'admin',
            label: $t('Plugins'),
            to: '/admin/plugins',
            icon: 'Puzzle',
            group: $t('plugins'),
            order: 1000
        })

        menu.add({
            layout: 'admin',
            label: $t('Marketplace'),
            to: '/admin/plugins/marketplace',
            icon: 'Puzzle',
            group: $t('plugins'),
            order: 1000
        })

        await emmitter.emitAndWait('menu:registered', { menu })
    }

    public async boot(): Promise<void> {
        const menu = container.get<MenuService>(MenuService)

        config.get<string>('menu.hide', '').split(',')
            .map((s: string) => s.trim())
            .forEach(id => menu.remove(id))
    }
}
