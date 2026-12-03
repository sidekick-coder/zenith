<script setup lang="ts">
import { cn } from '@sidekick-coder/zenith-kit/client'
import LogoIcon from './LogoIcon.vue'
import config from '#client/facades/config.facade.ts'

const logoFileId = config.get('branding.logoFileId', null)
const props = defineProps({
    class: {
        type: String,
        default: '',
    },
    classIcon: {
        type: String,
        default: '',
    },
})
</script>

<template>
    <img
        v-if="logoFileId"
        :src="`/api/files/${logoFileId}/stream`"
        alt="Logo"
        :class="cn('size-8 rounded-md', props.class)"
    >

    <div
        v-else
        class=""
        :class="cn('flex shrink-0 aspect-square size-8 items-center justify-center rounded-md bg-primary text-sidebar-primary-foreground', props.class)"
    >
        <LogoIcon
            :class="cn('size-5', props.classIcon)"
        />
    </div>
</template>
