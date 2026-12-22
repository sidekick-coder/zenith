<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { ZBtn as Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@sidekick-coder/zenith-kit/components'
import { toast, waitForServer } from '@sidekick-coder/zenith-kit/client'
import { sleep } from '@sidekick-coder/zenith-kit/shared'
import Icon from '#client/components/Icon.vue'
import Dialog from '#client/components/ui/dialog/Dialog.vue'
import DialogContent from '#client/components/ui/dialog/DialogContent.vue'
import DialogDescription from '#client/components/ui/dialog/DialogDescription.vue'
import DialogHeader from '#client/components/ui/dialog/DialogHeader.vue'
import DialogTitle from '#client/components/ui/dialog/DialogTitle.vue'
import DialogTrigger from '#client/components/ui/dialog/DialogTrigger.vue'
import Input from '#client/components/ui/input/Input.vue'
import Switch from '#client/components/ui/switch/Switch.vue'
import { $fetch } from '#client/utils/fetcher.ts'

interface MarketplaceItem {
    id: string
    repository: string
    branches?: {
        name: string
        main?: boolean
    }[]
    name?: string
    description?: string
    repository_name?: string
    error?: string
}

const items = ref<MarketplaceItem[]>([])
const loading = ref(false)
const installing = ref(false)
const selected = reactive<Record<string, boolean>>({
    'https://github.com/sidekick-coder/zenith-plugin-admin.git': true,
    'https://github.com/sidekick-coder/zenith-plugin-design.git': true,
})
const dialogOpen = ref(false)
const search = ref('')
const dialogPage = ref(1)
const pageSize = 5

const selectedItems = computed(() => items.value.filter(item => selected[item.repository]))
const filteredItems = computed(() => {
    const query = search.value.trim().toLowerCase()

    if (!query) {
        return items.value
    }

    return items.value.filter(item => [
        item.name,
        item.description,
        item.repository_name,
        item.repository,
    ].some(value => value?.toLowerCase().includes(query)))
})
const dialogPageCount = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize)))
const dialogVisibleItems = computed(() => {
    const start = (dialogPage.value - 1) * pageSize

    return filteredItems.value.slice(start, start + pageSize)
})

watch(search, () => {
    dialogPage.value = 1
})

watch(() => filteredItems.value.length, () => {
    dialogPage.value = Math.min(dialogPage.value, dialogPageCount.value)
})

function pluginName(item: MarketplaceItem) {
    return item.name || item.repository_name || item.repository
}

async function load() {
    loading.value = true

    const [error, response] = await $fetch.try('/api/plugins/marketplace')

    loading.value = false

    if (error) {
        return
    }

    items.value = response

    for (const item of items.value) {
        selected[item.repository] = false
    }

    selected['https://github.com/sidekick-coder/zenith-plugin-admin.git'] = true
    selected['https://github.com/sidekick-coder/zenith-plugin-design.git'] = true
}

onMounted(load)

async function install() {
    installing.value = true

    const [error] = await $fetch.try('/api/setup/plugins', {
        method: 'POST',
        data: selectedItems.value
    })

    if (error) {
        installing.value = false
        return
    }

    waitForServer()
}
</script>

<template>
    <div class="min-h-dvh w-dvw flex items-center justify-center p-4">
        <Card class="w-full max-w-2xl">
            <Dialog v-model:open="dialogOpen">
                <CardHeader class="flex flex-row items-start justify-between gap-4">
                    <div>
                        <CardTitle>{{ $t('Plugins') }}</CardTitle>
                        <p class="text-sm text-muted-foreground">
                            {{ $t('Select the plugins you want to install.') }}
                        </p>
                    </div>
                    <DialogTrigger as-child>
                        <Button variant="outline">
                            <Icon
                                name="Plus"
                                class="size-4"
                            />
                            {{ $t('Add') }}
                        </Button>
                    </DialogTrigger>
                </CardHeader>

                <CardContent class="flex flex-col gap-3">
                    <div
                        v-if="loading"
                        class="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"
                    >
                        <Icon
                            name="Loader2"
                            class="size-4 animate-spin"
                        />
                        {{ $t('Loading plugins...') }}
                    </div>

                    <div
                        v-else-if="!selectedItems.length"
                        class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
                    >
                        {{ $t('No plugins selected.') }}
                    </div>

                    <template v-else>
                        <div class="max-h-96 space-y-3 overflow-y-auto pr-2">
                            <div
                                v-for="item in selectedItems"
                                :key="item.repository"
                                class="flex items-center justify-between gap-4 rounded-lg border p-4"
                            >
                                <div class="min-w-0 space-y-1">
                                    <div class="font-medium">
                                        {{ pluginName(item) }}
                                    </div>
                                    <div class="truncate text-xs text-muted-foreground">
                                        {{ item.repository_name || item.repository }}
                                    </div>
                                    <div
                                        v-if="item.description"
                                        class="text-sm text-muted-foreground"
                                    >
                                        {{ item.description }}
                                    </div>
                                </div>

                                <Switch
                                    v-model="selected[item.repository]"
                                    :aria-label="$t('Install :0', [pluginName(item)])"
                                />
                            </div>
                        </div>
                    </template>
                </CardContent>

                <DialogContent class="max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{{ $t('Add plugins') }}</DialogTitle>
                        <DialogDescription>
                            {{ $t('Search and select plugins to install.') }}
                        </DialogDescription>
                    </DialogHeader>

                    <Input
                        v-model="search"
                        :placeholder="$t('Search plugins...')"
                        type="search"
                    />

                    <div class="flex flex-col gap-2">
                        <div
                            v-if="!filteredItems.length"
                            class="py-6 text-center text-sm text-muted-foreground"
                        >
                            {{ $t('No plugins found.') }}
                        </div>
                        <div
                            v-for="item in dialogVisibleItems"
                            :key="item.repository"
                            class="flex items-center justify-between gap-4 rounded-lg border p-3"
                        >
                            <div class="min-w-0">
                                <div class="font-medium break-all max-w-sm">
                                    {{ pluginName(item) }}
                                </div>
                                <div class="truncate text-xs text-muted-foreground break-all max-w-sm">
                                    {{ item.repository_name || item.repository }}
                                </div>
                                <div
                                    v-if="item.error"
                                    class="text-xs text-destructive"
                                >
                                    {{ item.error }}
                                </div>
                            </div>
                            <Switch
                                v-model="selected[item.repository]"
                                :aria-label="$t('Install :0', [pluginName(item)])"
                                :disabled="Boolean(item.error)"
                            />
                        </div>

                        <div
                            v-if="filteredItems.length > pageSize"
                            class="flex items-center justify-between pt-2"
                        >
                            <Button
                                variant="outline"
                                :disabled="dialogPage === 1"
                                @click="dialogPage--"
                            >
                                {{ $t('Previous') }}
                            </Button>
                            <span class="text-sm text-muted-foreground">
                                {{ $t('Page :0 of :1', [dialogPage, dialogPageCount]) }}
                            </span>
                            <Button
                                variant="outline"
                                :disabled="dialogPage === dialogPageCount"
                                @click="dialogPage++"
                            >
                                {{ $t('Next') }}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <CardFooter class="justify-between gap-3">
                <Button
                    variant="outline"
                    to="/setup"
                >
                    {{ $t('Back') }}
                </Button>
                <Button
                    :loading="installing"
                    @click="install"
                >
                    {{ $t('Continue') }}
                </Button>
            </CardFooter>
        </Card>
    </div>
</template>
