<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useForm } from 'vee-validate'
import * as v from 'valibot'
import { toTypedSchema } from '@vee-validate/valibot'
import { toast } from 'vue-sonner'

import { tryCatch } from '@sidekick-coder/zenith-kit/shared/utils/tryCatch'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, TextField, FormTextField, ZButton, ZAlert } from '@sidekick-coder/zenith-kit/components'
import { fetcher } from '@sidekick-coder/zenith-kit/client'
import { $fetch } from '#client/utils/fetcher.ts'
import Button from '#client/components/Button.vue'
import type User from '#shared/entities/user.entity.ts'

const loading = ref(false)
const saving = ref(false)

const model = defineModel<User>({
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


const onSubmit = handleSubmit(async (form) => {
    saving.value = true

    const [error] = await tryCatch(() => $fetch(`/api/users/${model.value.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
    }))

    if (error) {
        toast.error($t('Failed to update.'))
        saving.value = false
        return
    }

    model.value = {
        ...model.value,
        ...form
    }

    setTimeout(() => {
        saving.value = false
        toast.success($t('Updated successfully.'))
    }, 800)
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
                <Button
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Update') }}
                </Button>
            </CardFooter>
        </Card>
    </form>
</template>
