<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import { EllipsisVertical } from 'lucide-vue-next'
import { ZBtn, ZAlert, ZIcon } from '@sidekick-coder/zenith-kit/components'
import { fetcher } from '@sidekick-coder/zenith-kit/client'
import {
    Input,
    PageTitle,
    PageSubtitle,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuGroup,
    DropdownMenuItem,
} from '@sidekick-coder/zenith-kit/components'
import { orderBy } from 'lodash-es'
import { $fetch } from '#client/utils/fetcher.ts'
import DataTable, { defineColumns } from '#client/components/DataTable.vue'
import Button from '#client/components/Button.vue'
import Badge from '#client/components/ui/badge/Badge.vue'

interface Migration {
    name: string
    source: string
    filename: string
    status: 'executed' | 'pending' | 'skipped'
    executedAt: string | null
}

interface MigratePayload {
    limit?: number
    name?: string | string[]
    source?: string | null
}

const migrations = ref<Migration[]>([])
const loading = ref(false)
const source = ref('')
const operation = ref<string | null>(null)

const alertProps = ref({
    open: false,
    title: '',
    description: '',
    handler: () => { },
})

const columns = defineColumns<Migration>([
    {
        field: 'name',
        label: $t('Name'),
    },
    {
        field: 'source',
        label: $t('Source'),
    },
    {
        id: 'status',
        label: $t('Status'),
    },
    {
        id: 'executedAt',
        label: $t('Executed At'),
        field: row => row.executedAt ? $dt(row.executedAt) : $t('N/A'),
        width: 200,
    },
    {
        id: 'actions',
        label: '',
        width: 150,
    },
])

async function load() {
    loading.value = true

    const query = source.value ? `?source=${encodeURIComponent(source.value)}` : ''
    const [error, data] = await $fetch.try(`/api/migrations${query}`)

    if (error) {
        toast.error($t('Failed to load migrations'))
        return
    }

    const items = Array.isArray(data) ? (data as Migration[]) : []

    // put pending on top then sort by executedAt desc
    items.sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1
        if (a.status !== 'pending' && b.status === 'pending') return 1

        const aDate = a.executedAt ? new Date(a.executedAt).getTime() : 0
        const bDate = b.executedAt ? new Date(b.executedAt).getTime() : 0

        if (aDate !== bDate) {
            return bDate - aDate
        }

        return b.name.localeCompare(a.name)
    })


    migrations.value = items

    await new Promise(resolve => setTimeout(resolve, 500))

    loading.value = false
}


async function migrate(data?: MigratePayload) {
    const [error] = await fetcher.try('/api/migrations/migrate', {
        method: 'POST',
        data
    })

    if (error) return

    await new Promise(resolve => setTimeout(resolve, 500))

    toast.success($t('Migration applied successfully'))

    load()
}

async function rollback(data?: MigratePayload) {
    const [error] = await $fetch.try('/api/migrations/rollback', {
        method: 'POST',
        data
    })

    if (error) return

    await new Promise(resolve => setTimeout(resolve, 500))

    toast.success($t('Migrations rolled back successfully'))

    load()
}

async function fresh(data?: MigratePayload) {
    const [error] = await $fetch.try('/api/migrations/fresh', {
        method: 'POST',
        data
    })

    if (error) return

    await new Promise(resolve => setTimeout(resolve, 500))

    toast.success($t('Migrations refreshed successfully'))

    load()
}

function showAlert(title: string, description: string, handler: () => void) {
    alertProps.value = {
        open: true,
        title,
        description,
        handler,
    }
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex items-center justify-between gap-4">
        <div>
            <PageTitle>
                {{ $t('Migrations') }}
            </PageTitle>
            <PageSubtitle>
                {{ $t('View and manage all database migrations') }}
            </PageSubtitle>
        </div>

        <z-alert
            v-model:open="alertProps.open"
            :title="alertProps.title"
            :description="alertProps.description"
            :handler="alertProps.handler"
        />

        <div class="flex items-center gap-2">
            <Input
                v-model="source"
                :placeholder="$t('Filter by source')"
                class="w-48"
                @keyup.enter="load"
            />

            <z-btn
                variant="outline"
                size="icon"
                :disabled="!!operation"
                @click="load"
            >
                <z-icon
                    name="RefreshCw"
                    class="size-4"
                    :class="{ 'animate-spin': loading }"
                />
            </z-btn>

            <z-alert
                :loading="operation === 'up'"
                :disabled="!!operation"
                :title="$t('Apply migration')"
                :description="$t('This will apply the next pending migration to the database')"
                :handler="() => migrate({ limit: 1 })"
            >
                <z-btn
                    variant="destructive"
                    size="sm"
                >
                    {{ $t('up') }}
                </z-btn>
            </z-alert>

            <z-alert
                :loading="operation === 'up'"
                :disabled="!!operation"
                :title="$t('Rollback')"
                :description="$t('rollback one migration step down. This can potentially lead to data loss')"
                :handler="() => rollback({ limit: 1 })"
            >
                <z-btn
                    variant="destructive"
                    size="sm"
                >
                    {{ $t('down') }}
                </z-btn>
            </z-alert>

            <DropdownMenu>
                <DropdownMenuTrigger as-child>
                    <Button
                        variant="outline"
                        size="icon"
                    >
                        <EllipsisVertical class="size-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    align="end"
                    class="w-48"
                >
                    <DropdownMenuGroup>
                        <DropdownMenuItem @click="showAlert($t('Migrate all'), $t('This will run all pending migrations.'), () => migrate())">
                            {{ $t('Migrate all') }}
                        </DropdownMenuItem>

                        <DropdownMenuItem @click="showAlert($t('Fresh'), $t('This will drop all tables and recreate them. This can potentially lead to data loss'), () => fresh())">
                            {{ $t('Fresh all') }}
                        </DropdownMenuItem>

                        <DropdownMenuItem @click="showAlert($t('Rollback'), $t('This will drop all tables. This can potentially lead to data loss'), () => rollback())">
                            {{ $t('Rollback all') }}
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </div>

    <DataTable
        :rows="migrations"
        :columns="columns"
        :loading="loading"
        hide-pagination
    >
        <template #row-status="{ row }">
            <Badge v-if="row.status === 'executed'">
                {{ row.status }}
            </Badge>
            <Badge
                v-else-if="row.status === 'skipped'"
                variant="outline"
            >
                {{ row.status }}
            </Badge>
            <Badge
                v-else
                variant="secondary"
            >
                {{ row.status }}
            </Badge>
        </template>

        <template #row-actions="{ row }">
            <div class="flex justify-end">
                <z-alert
                    v-if="row.status === 'pending'"
                    :title="$t('Apply migration')"
                    :description="$t('This will apply this migration to the database')"
                    :handler="() => migrate({
                        name: row.name,
                        source: row.source,
                        limit: 1
                    })"
                >
                    <z-btn
                        size="icon"
                        variant="ghost"
                    >
                        <z-icon
                            name="ArrowUp"
                            class="size-4"
                        />
                    </z-btn>
                </z-alert>

                <template v-if="row.status === 'executed' || row.status === 'skipped'">
                    <z-alert
                        size="icon"
                        variant="ghost"
                        :title="$t('Refresh')"
                        :description="$t('This will rollback and re-apply this migration. This can potentially lead to data loss')"
                        :handler="() => fresh({
                            name: row.name, source: row.source,
                            limit: 1
                        })"
                    >
                        <z-btn
                            variant="ghost"
                            size="icon"
                        >
                            <z-icon
                                name="RefreshCw"
                                class="size-4"
                            />
                        </z-btn>
                    </z-alert>

                    <z-alert
                        size="icon"
                        variant="ghost"
                        :title="$t('Rollback migration')"
                        :description="$t('This will rollback this migration. This can potentially lead to data loss')"
                        :handler="() => rollback({
                            name: row.name,
                            source: row.source,
                            limit: 1
                        })"
                    >
                        <z-btn
                            variant="ghost"
                            size="icon"
                        >
                            <z-icon
                                name="ArrowDown"
                                class="size-4"
                            />
                        </z-btn>
                    </z-alert>
                </template>
            </div>
        </template>
    </DataTable>
</template>
