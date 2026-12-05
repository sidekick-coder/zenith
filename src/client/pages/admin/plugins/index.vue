<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, fetcher, waitForServer } from '@sidekick-coder/zenith-kit/client'
import type { PluginEntity } from '@sidekick-coder/zenith-kit/shared'
import { ZBtn, ZIcon, ZDataTable, Switch, PageTitle, PageSubtitle } from '@sidekick-coder/zenith-kit/components'

const items = ref<any[]>([])
const loading = ref(false)
const states = ref<Record<string, boolean>>({})
const columns = defineColumns<PluginEntity>([
    {
        id: 'enabled',
        label: $t('Enabled'),
        field: 'enabled',
        class: 'w-22',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'version',
        label: $t('Version'),
        class: 'w-20',
    },
    { id: 'actions' }
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/plugins')

    if (error) {
        loading.value = false
        return
    }

    items.value = response.items

    items.value.sort((a, b) => {
        return Number(b.enabled) - Number(a.enabled)
    })

    states.value = Object.fromEntries(
        items.value.map(item => [item.id, item.enabled])
    )

    setTimeout(() => {
        loading.value = false
    }, 500)
}

onMounted(load)

const hasPendingChanges = computed(() => items.value.some(item => {
    return states.value[item.id] !== item.enabled
}))

function setPluginEnabled(id: string, enabled: boolean) {
    states.value[id] = enabled
}

async function apply() {
    const [error] = await fetcher.try('/api/plugins/state', {
        method: 'POST',
        data: items.value.map(item => ({
            id: item.id,
            enable: states.value[item.id],
        })) as any,
    })

    if (error) return

    waitForServer({ redirectTo: window.location.href, })
}
</script>
<template>
    <div class="mb-6 flex items-center justify-between">
        <div>
            <PageTitle>
                {{ $t('Plugins') }}
            </PageTitle>
            <PageSubtitle>
                {{ $t('View the plugins installed on your system.') }}
            </PageSubtitle>
        </div>
        <div class="flex gap-x-2">
            <ZBtn
                variant="outline"
                size="icon"
                @click="load"
            >
                <ZIcon
                    name="RotateCcw"
                    :class="{ 'animate-spin': loading }"
                />
            </ZBtn>
            <ZBtn
                :disabled="!hasPendingChanges"
                :handler="apply"
            >
                {{ $t('Apply') }}
            </ZBtn>
            <ZBtn
                to="/admin/plugins/install"
            >
                {{ $t('Install') }}
            </ZBtn>
        </div>
    </div>

    <ZDataTable
        v-model:loading="loading"
        :rows="items"
        :columns="columns"
    >
        <template #row-enabled="{ row }">
            <Switch
                :model-value="states[row.id]"
                @update:model-value="setPluginEnabled(row.id, $event)"
            />
        </template>

        <template #row-name="{ row }">
            <div class="flex items-center gap-4">
                <div class="bg-primary text-primary-foreground flex items-center justify-center size-10 rounded">
                    <ZIcon
                        :name="row.icon || 'Puzzle'"
                        class="size-5 inline-block"
                    />
                </div>
                <div>
                    <div class="font-medium">
                        {{ row.name }}
                    </div>
                    <div>
                        {{ row.description }}
                    </div>
                </div>
            </div>
        </template>
        <template #row-version="{ row }">
            <router-link
                :to="`/admin/plugins/${row.id}?tab=versions`"
                class="text-primary hover:underline"
            >
                {{ row.version.slice(0, 4) }}
            </router-link>
        </template>

        <template #row-actions="{ row }">
            <div class="flex justify-end gap-2">
                <ZBtn
                    :to="`/admin/plugins/${row.id}`"
                    variant="ghost"
                    size="icon"
                >
                    <ZIcon name="Edit" />
                </ZBtn>
            </div>
        </template>
    </ZDataTable>
</template>
