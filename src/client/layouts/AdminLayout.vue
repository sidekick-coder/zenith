<script setup lang="ts">
import { ref, } from 'vue'
import { useHead } from '@unhead/vue'
import { menu, useCookie, cn } from '@sidekick-coder/zenith-kit/client'
import {
    Sidebar,
    SidebarInset,
    SidebarProvider,
    SidebarHeader,
    SidebarContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarTrigger,
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbPage,
} from '@sidekick-coder/zenith-kit/components'
import AdminLayoutMenu from './AdminLayoutMenu.vue'
import AdminLayoutUser from './AdminLayoutUser.vue'
import Logo from '#client/components/Logo.vue'

defineOptions({ inheritAttrs: false, })

useHead({ bodyAttrs: { class: 'admin', }, })

const open = useCookie<boolean>('sidebar_open', {
    default: () => true,
    maxAge: 60 * 60 * 24 * 7,
    parse: (value) => value === 'true',
    serialize: String,
})

defineProps({
    title: {
        type: String,
        default: 'Dashboard',
    },
})

const items = ref<any[]>([])

items.value = menu.list({
    layout: 'admin',
    allowed: true,
})
</script>

<template>
    <SidebarProvider
        v-model:open="open"
    >
        <Sidebar
            collapsible="icon"
            variant="sidebar"
        >
            <SidebarHeader
                class="border-b h-14 shrink-0 justify-center py-0"
                :class="cn(open ? 'mb-4' : '')"
            >
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            as-child
                        >
                            <router-link to="/admin">
                                <Logo
                                    :class="open ? 'size-8' : 'size-6 mx-auto'"
                                    :class-icon="open ? 'size-5' : 'size-3'"
                                />

                                <span
                                    v-show="open"
                                    class="font-medium"
                                >
                                    {{ title }}
                                </span>
                            </router-link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>



            <SidebarContent :class="cn(open ? 'gap-4' : 'gap-0')">
                <div v-if="!items.length">
                    <p class="p-4 text-sm text-muted-foreground">
                        {{ $t('No menu items available.') }}
                    </p>
                </div>

                <AdminLayoutMenu
                    :items="items"
                    :open="open"
                />
            </SidebarContent>
        </Sidebar>

        <SidebarInset>
            <header class="flex h-14 shrink-0 items-center gap-2 border-b w-full px-4">
                <SidebarTrigger />

                <div class="flex-1">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbPage class="line-clamp-1">
                                    {{ title }}
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>

                <AdminLayoutUser />
            </header>
            <div
                :class="cn(
                    'dashboard-layout-content overflow-auto',
                    'h-[calc(100dvh-56px)]',
                    'lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]',
                    'group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]',
                    'p-5'
                )"
            >
                <slot />
            </div>
        </SidebarInset>
    </SidebarProvider>
</template>

