<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useCookie, cn } from '@sidekick-coder/zenith-kit/client'
import {
    Sidebar,
    SidebarInset,
    SidebarProvider,
    SidebarHeader,
    SidebarContent,
    SidebarTrigger,
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbPage,
    ZComponent
} from '@sidekick-coder/zenith-kit/components'
import AdminLayoutMenu from './AdminLayoutMenu.vue'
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
</script>

<template>
    <SidebarProvider v-model:open="open">
        <Sidebar
            collapsible="icon"
            variant="sidebar"
        >
            <router-link
                to="/admin"
                class="hover:bg-sidebar-accent mb-4"
            >
                <SidebarHeader class="border-b h-14 shrink-0 justify-center py-0">

                    <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start">
                        <Logo
                            class="transition-all duration-300"
                            :class="cn(
                                'transition-all duration-300',
                                open ? 'size-8' : 'size-6 mx-auto'
                            )"
                            :class-icon="cn(
                                'transition-all duration-300',
                                open ? 'size-5' : 'size-3'
                            )"
                        />

                        <span
                            v-show="open"
                            class="font-medium transition-all duration-300 line-clamp-1"
                        >
                            admin
                        </span>
                    </div>


                </SidebarHeader>
            </router-link>



            <SidebarContent :class="cn(open ? 'gap-4' : 'gap-0')">
                <AdminLayoutMenu :open="open" />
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

                <z-component area="AdminToolbar" />

                <!-- <AdminLayoutUser /> -->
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
