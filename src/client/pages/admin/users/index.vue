<script setup lang="ts">
import { toast } from 'vue-sonner'
import type { UserSchema } from '@sidekick-coder/zenith-kit/shared'
import { ZAlert, ZDataTable, ZButton, Icon, ClientOnly } from '@sidekick-coder/zenith-kit/components'
import { fetcher, defineColumns } from '@sidekick-coder/zenith-kit/client'
import UserDialog from '#client/components/UserDialog.vue'
import { useFetchPagination } from '#client/composables/useFetchPagination.ts'

const { items, loading, total, load, reset } = useFetchPagination<UserSchema>('/api/users', { limit: 20, })

const columns = defineColumns<UserSchema>([
    {
        id: 'id',
        label: 'ID',
        field: 'id',
        class: 'w-12',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'username',
        label: $t('Username'),
        field: 'username',
    },
    {
        id: 'email',
        label: 'Email',
        field: 'email',
    },
    {
        id: 'verified_at',
        label: $t('Verified'),
        field: 'verified_at',
    },
    { id: 'actions' }
])

async function destroy(id: number) {
    const [error] = await fetcher.try(`/api/users/${id}`, { method: 'DELETE', })

    if (error) {
        throw error
    }

    await new Promise((resolve) => setTimeout(resolve, 500))

    toast.success($t('Deleted successfully.'))

    await load()
}
</script>
<template>
    <div class="flex">
        <h1 class="text-2xl font-bold mb-4 text-foreground flex-1">
            {{ $t('Users') }}
        </h1>
        <div class="flex items-center gap-2">
            <ZButton
                variant="outline"
                size="icon"
                :disabled="loading"
                @click="load"
            >
                <Icon
                    name="RotateCcw"
                    :class="{ 'animate-spin': loading }"
                />
            </ZButton>

            <client-only>
                <UserDialog @submit="reset" />
            </client-only>
        </div>
    </div>

    <ZDataTable
        v-model:rows="items"
        v-model:total="total"
        v-model:loading="loading"
        :columns="columns"
    >
        <template #row-verified_at="{ row }">
            <div class="text-sm text-muted-foreground">
                {{ row.verified_at ? $dt(row.verified_at) : $t('Not Verified') }}
            </div>
        </template>

        <template #row-actions="{ row }">
            <div class="flex items-center gap-2 justify-end">
                <ZButton
                    variant="ghost"
                    :to="`/admin/users/${row.id}`"
                    size="sm"
                >
                    <Icon name="edit" />
                </ZButton>

                <ZAlert :handler="() => destroy(row.id)">
                    <ZButton
                        variant="ghost"
                        size="sm"
                    >
                        <Icon name="trash" />
                    </ZButton>
                </ZAlert>
            </div>
        </template>
    </ZDataTable>
</template>
