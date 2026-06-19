<template>
    <UContainer class="p-5">
        <div class="flex items-center justify-between">
            <h1 class="text-2xl">List all user</h1>
            <div class="flex gap-3 items-center">
                <UInput v-model="searchGlobal" placeholder="Search blobal..." icon="i-lucide-search" class="w-64" />
                <UButton @click="openCreate" label="Create User" color="neutral" variant="subtle" />
                <USlideover :title="selectUser ? 'Edit User' : 'Create User'" v-model:open="slideOpen">
                    <template #body>
                        <createUser :user="selectUser" :loading="selectUser ? isUpdating : isCreating" @submit="handleSubmit" />
                    </template>
                </USlideover>
            </div>
        </div>
        <hr class="my-3">
        <div v-if="isError">Internal Server Error</div>
        <UTable
        ref="table"
        :data="data?.data ?? []"
        :columns="columns"
        :loading="isLoading"
        v-model:global-filter="searchGlobal"
        />
    </UContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import axios from 'axios'
import { createColumns } from '../columns/user'
import type { User, UserPayload } from '../types/user'
import createUser from '../components/createUser.vue'
import { useToast } from '@nuxt/ui/runtime/composables/useToast.js'

const slideOpen = ref(false)
const selectUser = ref<User | null>(null)
const queryClient = useQueryClient()
const toast = useToast()
const searchGlobal = ref('')
const BASE_URL = import.meta.env.VITE_API_URL

const openCreate = () => {
    selectUser.value = null
    slideOpen.value = true
}

const handleEdit = (user: User) => {
    selectUser.value = user
    slideOpen.value = true
}

const handleSubmit = (data: UserPayload) => {
    if (selectUser.value) {
        updateUser({ id: selectUser.value.id, ...data })
    } else {
        createUsers(data)
    }
    slideOpen.value = false
}

const { mutate: createUsers, isPending: isCreating } = useMutation({
    mutationFn: (user: UserPayload) => axios.post( BASE_URL + `/api/createUser`,
        {
            username: user.username,
            email: user.email,
            location: user.location
        }
    ),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['user'] })
        toast.add({ title: 'Create', description: 'User created successfully', color: 'success' })
    },
})

const { mutate: updateUser, isPending: isUpdating } = useMutation({
    mutationFn: (user: User) => axios.put( BASE_URL + `/api/updateUser/${user.id}`,
        {
            username: user.username,
            email: user.email,
            location: user.location
        }
    ),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['user'] })
        toast.add({ title: 'Update', description: 'User updated successfully', color: 'success' })
    },
})

const { mutate: deleteUser } = useMutation({
    mutationFn: (id: number) => axios.delete( BASE_URL + `/api/deleteUser/${id}`),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['user'] })
        toast.add({ title: 'Delete', description: 'User deleted successfully', color: 'success' })
    },
})

const handleDelete = (user: User) => {
    if (confirm(`Are you sure you want to delete "${user.username}"?`)) {
        deleteUser(user.id)
    }
}

const columns = createColumns({ onEdit: handleEdit, onDelete: handleDelete })

const fetchUser = async () => {
    const res = await axios.get( BASE_URL  + `/api/getAlluser` )
    return res.data
}

const { data, isLoading, isError } = useQuery({ queryKey: ['user'], queryFn: fetchUser })
</script>