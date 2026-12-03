<script setup lang="ts">
import { ref } from 'vue'
import type { MenuItem } from '@sidekick-coder/zenith-kit/client'
import { parseTo } from '@sidekick-coder/zenith-kit/client'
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
    Icon
} from '@sidekick-coder/zenith-kit/components'
import { cn } from '@sidekick-coder/zenith-kit/client'

const props = defineProps({
    items: {
        type: Array as () => MenuItem[],
        required: true
    },
    open: {
        type: Boolean,
        default: true
    }
})

const groups = ref<GroupedMenu[]>([])

interface GroupedMenu {
    id: string
    label: string
    open: boolean
    items: any[]
}

function load() {
    const result = [] as GroupedMenu[]
    const items = props.items

    for (const item of items) {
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
    return props.items.some(i => i.parent === item.id)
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
                                        <Icon :name="item.icon || 'heroicons:cube'" />
                                        <span>{{ item.label }}</span>
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                    <SidebarMenuSub>
                                        <SidebarMenuSubItem>
                                            <SidebarMenuButton
                                                v-for="child in items.filter((i: MenuItem) => i.parent === item.id)"
                                                :key="child.label"
                                                as-child
                                                :is-active="child.to === $route.path"
                                                :tooltip="child.label"
                                            >
                                                <RouterLink
                                                    :to="parseTo(child.to ?? '#')"
                                                >
                                                    {{ child.label }}
                                                </RouterLink>
                                            </SidebarMenuButton>
                                        </SidebarMenuSubItem>
                                    </SidebarMenuSub>
                                </CollapsibleContent>
                            </SidebarMenuItem>
                        </Collapsible>

                        <SidebarMenuItem v-else-if="!item.parent">
                            <SidebarMenuButton
                                as-child
                                :is-active="item.to === $route.path"
                                :tooltip="item.label"
                                size="sm"
                            >
                                <RouterLink
                                    :to="parseTo(item.to ?? '#')"
                                    :target="item.target ?? '_self'"
                                >
                                    <Icon
                                        :name="item.icon || 'heroicons:cube'"

                                        :class="cn(
                                            open ? '' : 'mx-auto'
                                        )"
                                    />
                                    <span v-if="open">{{ item.label.toLowerCase() }}</span>
                                </RouterLink>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </template>
                </SidebarMenu>
            </CollapsibleContent>
        </SidebarGroup>
    </Collapsible>
</template>
