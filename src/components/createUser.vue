<template>
    <UForm class="space-y-4" @submit="onSubmit">
        <UFormField label="Username" name="username" size="xl">
            <UInput v-model="username" size="xl" placeholder="hor" class="w-full" />
        </UFormField>
        <UFormField label="Email" name="email" size="xl">
            <UInput v-model="email" size="xl" placeholder="hor@gmail.com" class="w-full" />
        </UFormField>
        <UFormField label="Location" name="location" size="xl">
            <UInput v-model="location" size="xl" placeholder="sensok" class="w-full" />
        </UFormField>

        <UButton type="submit" :disabled="props.loading" :loading="props.loading" :label="isEdit ? 'Update' : 'Save'" color="primary" block />
    </UForm>
</template>

<script setup lang="ts">
import { ref, watchEffect, computed } from 'vue'
import type { User , UserPayload } from '../types/user'

const props = defineProps<{
    user: User | null
    loading: boolean 
}>()

const emit = defineEmits<{
    submit: [data: UserPayload]
}>()

const username = ref('')
const email    = ref('')
const location = ref('')

const isEdit = computed(() => !!props.user)

watchEffect(() => {
    username.value = props.user?.username ?? ''
    email.value    = props.user?.email    ?? ''
    location.value = props.user?.location ?? ''
})

const onSubmit = () => {
    emit('submit', {
        username: username.value,
        email:    email.value,
        location: location.value
    })
}
</script>