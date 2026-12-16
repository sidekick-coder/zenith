<script setup lang="ts">
import { ref, watch } from 'vue'
import {  validator } from '@sidekick-coder/zenith-kit/shared'
import { fetcher, toast, useForm } from '@sidekick-coder/zenith-kit/client'
import {
    Button,
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    FormTextField,
    CardContent
} from '@sidekick-coder/zenith-kit/components'

import { useRouter } from 'vue-router'
import FormSelect from '#client/components/FormSelect.vue'

const router = useRouter()

const isLoading = ref(false)
const isTestLoading = ref(false)

const types = [
    {
        value: 'sqlite',
        label: $t('SQLite')
    },
    {
        value: 'mysql',
        label: $t('MySQL')
    },
    {
        value: 'postgresql',
        label: $t('PostgreSQL')
    },
]

const schema = validator.create(v => v.object({
    type: v.picklist(types.map(t => t.value), $t('Database Type')),
    options: v.any()
}))

const { handleSubmit, values, setFieldValue } = useForm(schema)


const onTestConnection = handleSubmit(async (data) => {
    isTestLoading.value = true

    const [error, response] = await fetcher.try('/api/setup/database/test', {
        method: 'POST',
        data,
    })

    isTestLoading.value = false

    if (error) {
        return
    }

    toast.success(response.message || $t('Database connection test successful'))
})

const onSubmit = handleSubmit(async (data) => {
    isLoading.value = true

    const [error] = await fetcher.try('/api/setup/database', {
        method: 'POST',
        data
    })

    if (error) {
        isLoading.value = false
        return
    }

    toast.success('Database setup completed successfully!')

    await new Promise(resolve => setTimeout(resolve, 800))

    router.push('/setup/plugins')
})

function loadDefaults() {
    if (values.type === 'sqlite') {
        setFieldValue('options.database', '${{ data_path }}/zenith.db')
    }

    if (values.type === 'mysql') {
        setFieldValue('options.host', 'localhost')
        setFieldValue('options.port', 3306)
        setFieldValue('options.database', '')
        setFieldValue('options.user', '')
        setFieldValue('options.password', '')
    }

    if (values.type === 'postgresql') {
        setFieldValue('options.host', 'localhost')
        setFieldValue('options.port', 5432)
        setFieldValue('options.database', '')
        setFieldValue('options.user', '')
        setFieldValue('options.password', '')
    }
}

watch(() => values.type, loadDefaults, { immediate: true })
</script>

<template>
    <form
        class="h-dvh w-dvw flex items-center justify-center"
        @submit.prevent="onSubmit"
    >
        <Card class="w-full max-w-md">
            <CardHeader>
                <CardTitle>
                    {{ $t('Database') }}
                </CardTitle>
                <CardDescription>
                    {{ $t('Configure your database settings below.') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="flex flex-col gap-6">
                <FormSelect
                    name="type"
                    :label="$t('Database Type')"
                    :options="types"
                    label-key="label"
                    value-key="value"
                />

                <template v-if="values.type === 'sqlite'">
                    <FormTextField
                        name="options.database"
                        type="text"
                        :label="$t('SQLite Database Path')"
                        placeholder="/path/to/database.sqlite"
                        autocomplete="off"
                    />
                </template>

                <template v-if="values.type === 'mysql'">
                    <FormTextField
                        name="options.host"
                        type="text"
                        :label="$t('Host')"
                        placeholder="localhost"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.port"
                        type="number"
                        :label="$t('Port')"
                        placeholder="3306"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.database"
                        type="text"
                        :label="$t('Database Name')"
                        placeholder="my_database"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.user"
                        type="text"
                        :label="$t('User')"
                        placeholder="root"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.password"
                        type="password"
                        :label="$t('Password')"
                        placeholder="••••••••"
                        autocomplete="off"
                    />
                </template>

                <template v-if="values.type === 'postgresql'">
                    <FormTextField
                        name="options.host"
                        type="text"
                        :label="$t('Host')"
                        placeholder="localhost"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.port"
                        type="number"
                        :label="$t('Port')"
                        placeholder="5432"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.database"
                        type="text"
                        :label="$t('Database Name')"
                        placeholder="my_database"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.user"
                        type="text"
                        :label="$t('User')"
                        placeholder="postgres"
                        autocomplete="off"
                    />
                    <FormTextField
                        name="options.password"
                        type="password"
                        :label="$t('Password')"
                        placeholder="••••••••"
                        autocomplete="off"
                    />
                </template>
            </CardContent>
            <CardFooter class="flex gap-3 mt-4">
                <Button
                    type="button"
                    variant="outline"
                    class="flex-1"
                    :disabled="isLoading || isTestLoading"
                    :loading="isTestLoading"
                    @click="onTestConnection"
                >
                    {{ $t('Test Connection') }}
                </Button>
                <Button
                    type="submit"
                    class="flex-1"
                    :disabled="isLoading || isTestLoading"
                    :loading="isLoading"
                    :tabindex="4"
                >
                    {{ $t('Submit') }}
                </Button>
            </CardFooter>
        </Card>
    </form>
</template>
