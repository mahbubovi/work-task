<script setup>
import { useUserStore } from '@/stores/user'

import { FwbButton } from 'flowbite-vue'

const userStore = useUserStore()
const SidebarItem = [
    {
        title: 'dashboard',
        link: '/Dashboard/AdminDashboard',
    },
    {
        title: 'category',
        link: '/Dashboard/DashboardCategory',
    }
]

</script>

<template>
    <div class="grid grid-cols-12 gap-4">
        <div class="col-span-3 p-4 bg-gray-100 h-screen rounded ig">
            <ul>
                <li v-for="item in SidebarItem" :key= "item.title " class="mb=2-text=sm">
                    <RouterLink
                        active-class="bg-gray-200"
                        :to="item.link"
                        class="block p-2 hover: bg-gray-200 rounded-lg text-center">
                    {{ item.title }}
                    </RouterLink>
                </li>

                <FwbButton class="w=full text=sm" size="sm" color="dark" >
                    Logout
                </FwbButton>
            </ul>
        </div>
        <div class="col-span-9 container mx-auto p-4 bg-gray-100 h-screen rounded-lg">
        <RouterView/>
        </div>
    </div>>
</template>