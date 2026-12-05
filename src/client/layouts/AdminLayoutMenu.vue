<script setup lang="ts">
import { ref } from 'vue'
import type { MenuItem } from '@sidekick-coder/zenith-kit/client'
import { menu, parseTo } from '@sidekick-coder/zenith-kit/client'
import { RouterLink } from 'vue-router'
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSubItem,
    SidebarMenuSub
} from '@sidekick-coder/zenith-kit/components'
import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
    ZIcon
} from '@sidekick-coder/zenith-kit/components'
import { cn } from '@sidekick-coder/zenith-kit/client'
import {
    TooltipProvider,
    Tooltip,
    TooltipTrigger,
    TooltipContent
} from '@sidekick-coder/zenith-kit/components'

defineProps({
    open: {
        type: Boolean,
        default: true
    }
})
const items = ref<MenuItem[]>([])
const groups = ref<GroupedMenu[]>([])

interface GroupedMenu {
    id: string
    label: string
    open: boolean
    items: any[]
}


function load() {
    const result = [] as GroupedMenu[]
    items.value = menu.list({
        layout: 'admin',
        allowed: true,
    })

    for (const item of items.value) {
        const group = item.group || 'ungrouped'

        let current = result.find(g => g.id === group)


        if (!current) {
            current = {
                id: group,
                label: group,
                items: [],
                open: true
            }

            result.push(current)
        }

        current.items.push(item)
    }

    groups.value = result
}

function hasChildren(item: MenuItem) {
    return items.value.some(i => i.parent === item.id)
}

load()
</script>

<template>
    <Collapsible
        v-for="group in groups"
        :key="group.id"
        v-model:open="group.open"
        class="group/collapsible"
    >
        <SidebarGroup :class="open ? 'py-0' : 'py-0'">
            <SidebarGroupLabel
                class="p-0 h-auto"
                :class="open && group.label !== 'ungrouped' ? '' : 'hidden'"
            >
                <CollapsibleTrigger as-child>
                    <div class="cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1">
                        {{ group.label }}
                    </div>
                </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
                <SidebarMenu class="gap-0">
                    <template
                        v-for="(item, index) in group.items"
                        :key="index"
                    >
                        <Collapsible
                            v-if="hasChildren(item) && open"
                            default-open
                            class="group/collapsible-2"
                        >
                            <SidebarMenuItem>
                                <CollapsibleTrigger as-child>
                                    <SidebarMenuButton :tooltip="item.label">
                                        <z-icon :icon="item.icon || 'heroicons:cube'" />
                                        <span>{{ item.label }}</span>
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                v-for="child in items.filter((i) => i.parent === item.id)"
                                                :key="child.label"
                                                as-child
                                                :is-active="child.to === $route.path"
                                                :tooltip="child.label"
                                            >
                                                <RouterLink :to="parseTo(child.to ?? '#')">
                                                    {{ child.label }}
                                                </RouterLink>
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>

                        <SidebarMenuItem v-else-if="!item.parent">
                            <TooltipProvider v-if="!open">
                                <Tooltip>
                                    <TooltipTrigger>
                                        <SidebarMenuButton
                                            :as="RouterLink"
                                            :is-active="item.to === $route.path"
                                            :tooltip="item.label"
                                            size="sm"
                                            :to="parseTo(item.to ?? '#')"
                                            :target="item.target ?? '_self'"
                                        >
                                            <z-icon
                                                :icon="item.icon || 'lucide:box'"
                                                :class="cn(
                                                    open ? '' : 'mx-auto'
                                                )"
                                            />
                                        </SidebarMenuButton>
                                    </TooltipTrigger>
                                    <TooltipContent side="right">
                                        <span>{{ group.label.toLowerCase() }} - {{ item.label }}</span>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                            <SidebarMenuButton
                                v-else
                                :as="RouterLink"
                                :is-active="item.to === $route.path"
                                :tooltip="item.label"
                                size="sm"
                                :to="parseTo(item.to ?? '#')"
                                :target="item.target ?? '_self'"
                            >
                                <z-icon
                                    :icon="item.icon || 'lucide:box'"
                                    :class="cn(
                                        open ? '' : 'mx-auto'
                                    )"
                                />
                                <span>{{ item.label.toLowerCase() }}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </template>
                </SidebarMenu>
            </CollapsibleContent>
        </SidebarGroup>
    </Collapsible>
</template>
