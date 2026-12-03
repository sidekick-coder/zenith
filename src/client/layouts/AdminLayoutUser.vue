<script setup lang="ts">
import { computed } from 'vue'
import { auth, cn } from '@sidekick-coder/zenith-kit/client'
import {
    Avatar,
    AvatarFallback,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    Icon,
} from '@sidekick-coder/zenith-kit/components'

interface Link {
    label: string
    to: string
    icon?: string
}

defineProps({
    links: {
        type: Array as () => Link[],
        default: () => [],
    },
})

const userName = computed(() => auth.user?.name || $t('User'))
const userEmail = computed(() => auth.user?.email || '')
const userInitials = computed(() => auth.user?.initials || 'U')

async function handleLogout() {
    return auth.logout({ redirect: '/' })
}
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger>
            <div class="p-1 hover:bg-accent rounded-lg">
                <Avatar
                    :class="cn(
                        'size-8 rounded-lg',
                    )"
                >
                    <AvatarFallback class="rounded-lg">
                        {{ userInitials }}
                    </AvatarFallback>
                </Avatar>
            </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
            class="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side="bottom"
            align="end"
            :side-offset="4"
        >
            <DropdownMenuLabel class="p-0 font-normal">
                <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar class="h-8 w-8 rounded-lg">
                        <AvatarFallback class="rounded-lg">
                            {{ userInitials }}
                        </AvatarFallback>
                    </Avatar>
                    <div class="grid flex-1 text-left text-sm leading-tight">
                        <span class="truncate font-medium">{{ userName }}</span>
                        <span class="truncate text-xs">{{ userEmail }}</span>
                    </div>
                </div>
            </DropdownMenuLabel>

            <DropdownMenuGroup
                v-for="link in links"
                :key="link.to"
            >
                <DropdownMenuItem as-child>
                    <RouterLink :to="link.to">
                        <Icon
                            v-if="link.icon"
                            :name="link.icon"
                        />
                        {{ $t(link.label) }}
                    </RouterLink>
                </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
                v-if="auth.user"
                class="cursor-pointer"
                @click="handleLogout"
            >
                <Icon
                    name="LogOut"
                    class="rotate-180"
                />
                {{ $t('Logout') }}
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
