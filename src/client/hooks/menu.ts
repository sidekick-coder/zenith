import { container, config, MenuService, emmitter, logger } from '@sidekick-coder/zenith-kit/client'
import { LifecycleHook } from '@sidekick-coder/zenith-kit/shared'

export default class extends LifecycleHook {
    public async register(): Promise<void> {
        const menu = {
            add(item: any) {
                logger.warn('menu is deprecated and was moved to admin plugin', item)

                if (container.has('AdminService')) {
                    const admin = container.get<any>('AdminService')

                    admin.menu.add(item)
                }
            }
        }

        container.set(MenuService, menu)

        // database 
        // menu.add({
        //     layout: 'admin',
        //     label: $t('Migrations'),
        //     to: '/admin/migrations',
        //     icon: 'Database',
        //     group: $t('database')
        // })
        //
        // menu.add({
        //     layout: 'admin',
        //     label: $t('Seeders'),
        //     to: '/admin/seeders',
        //     icon: 'database',
        //     group: $t('database')
        // })


        // site
        // menu.add({
        //     label: $t('Config'),
        //     layout: 'admin',
        //     group: $t('design'),
        //     icon: 'Settings',
        //     to: '/admin/settings/site/general'
        // })
        //
        // menu.add({
        //     label: $t('Themes'),
        //     layout: 'admin',
        //     group: $t('design'),
        //     icon: 'Palette',
        //     to: '/admin/settings/site/appearance'
        // })

        await emmitter.emitAndWait('menu:registered', { menu })
    }
}
