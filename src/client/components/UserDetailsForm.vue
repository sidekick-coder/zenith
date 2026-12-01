<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useForm } from 'vee-validate'
import * as v from 'valibot'
import { toTypedSchema } from '@vee-validate/valibot'
import { toast } from 'vue-sonner'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, TextField, FormTextField, ZButton, ZAlert } from '@sidekick-coder/zenith-kit/components'
import { fetcher } from '@sidekick-coder/zenith-kit/client'
import type { UserSchema } from '@sidekick-coder/zenith-kit/shared'

const loading = ref(false)
const saving = ref(false)

const model = defineModel<UserSchema>({
    type: Object,
    required: true,
})

const schema = v.object({
    name: v.pipe(v.string(), v.minLength(2, $t('Name is required'))),
    username: v.pipe(v.string(), v.minLength(2, $t('Username is required'))),
    email: v.pipe(v.string(), v.email($t('Invalid email'))),
})

const { handleSubmit, setValues } = useForm({
    name: 'details',
    validationSchema: toTypedSchema(schema),
})

async function load() {
    loading.value = true

    setValues(model.value)

    setTimeout(() => {
        loading.value = false
    }, 800)
}


const onSubmit = handleSubmit(async (data) => {
    saving.value = true

    const [error] = await fetcher.try(`/api/users/${model.value.id}`, {
        method: 'PATCH',
        data,
    })

    if (error) {
        toast.error($t('Failed to update.'))
        saving.value = false
        return
    }

    model.value.name = data.name
    model.value.username = data.username

    await new Promise((resolve) => setTimeout(resolve, 500))

    saving.value = false

    toast.success($t('Updated successfully.'))
})


async function resend() {
    const [error] = await fetcher.try('/api/auth/resend-verify-email', {
        method: 'POST',
        data: { user_id: model.value.id, }
    })

    if (error) {
        return
    }

    await new Promise((resolve) => setTimeout(resolve, 500))

    toast.success($t('Email verification sent successfully.'))
}

async function verify() {
    const [error, response] = await fetcher.try('/api/auth/verify-user', {
        method: 'POST',
        data: { user_id: model.value.id, }
    })

    if (error) {
        return
    }


    await new Promise((resolve) => setTimeout(resolve, 500))

    toast.success($t('User verified successfully.'))

    model.value.verified_at = response.verified_at
}

async function unverify() {
    const [error, response] = await fetcher.try('/api/auth/unverify-user', {
        method: 'POST',
        data: { user_id: model.value.id, }
    })

    if (error) {
        return
    }


    await new Promise((resolve) => setTimeout(resolve, 500))

    toast.success($t('User unverified successfully.'))

    model.value.verified_at = response.verified_at
}

onMounted(load)
</script>

<template>
    <form @submit.prevent="onSubmit">
        <Card>
            <CardHeader>
                <CardTitle>{{ $t('Details') }}</CardTitle>
                <CardDescription>
                    {{ $t('Edit user details such as name, username, and email.') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="space-y-6">
                <FormTextField
                    name="name"
                    :label="$t('Name')"
                />
                <FormTextField
                    name="username"
                    :label="$t('Username')"
                />
                <FormTextField
                    name="email"
                    :label="$t('Email')"
                    disabled
                />

                <TextField
                    :label="$t('Verified At')"
                    :model-value="model.verified_at ? $dt(model.verified_at) : $t('Not Verified')"
                    readonly
                >
                    <template #append>
                        <div class="ml-4 flex items-center space-x-2">
                            <z-button
                                v-if="!model.verified_at"
                                variant="outline"
                                :handler="resend"
                            >
                                {{ $t('Resend email') }}
                            </z-button>

                            <z-button
                                v-if="!model.verified_at"
                                :handler="verify"
                            >
                                {{ $t('Verify') }}
                            </z-button>

                            <z-alert
                                v-if="model.verified_at"
                                :handler="unverify"
                            >
                                <z-button variant="destructive">
                                    {{ $t('Unverify') }}
                                </z-button>
                            </z-alert>
                        </div>
                    </template>
                </TextField>
            </CardContent>
            <CardFooter class="flex justify-end">
                <ZButton
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Update') }}
                </ZButton>
            </CardFooter>
        </Card>
    </form>
</template>
