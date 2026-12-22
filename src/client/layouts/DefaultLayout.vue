<script setup lang="ts">
import { defineLink } from '@sidekick-coder/zenith-kit/client'
import css from '#client/assets/styles.css?url'

defineOptions({ inheritAttrs: false, })

defineLink({
    id: 'zenith-styles',
    rel: 'stylesheet',
    href: css,
})
</script>

<template>
    <slot />
</template>
