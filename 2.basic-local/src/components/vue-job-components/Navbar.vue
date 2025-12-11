<script setup>
    import logo from "@/assets/vue.svg"
    import { RouterLink, useRoute } from "vue-router";

    const isActivePath = (routePath) => {
        const route = useRoute();
        return route.path === routePath
    }

</script>


<template>
    <nav class="bg-teal-200 shadow-md fixed w-full z-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">

            <!-- Logo -->
                <div class="flex items-center cursor-pointer">
                    <RouterLink to="/"><img :src="logo" alt="logo-ong"></RouterLink>
                </div>

                <!-- Desktop Menu -->
                <div class="hidden md:flex items-center space-x-6">
                    <RouterLink to="/" 
                                :class="`${isActivePath('/') ? 'text-red-500' : 'text-gray-600'} font-bold`">
                                    Home
                    </RouterLink>
                    <RouterLink to="/jobs" 
                                :class="`${isActivePath('/jobs') ? 'text-red-500' : 'text-gray-600'} font-bold`">
                                    Jobs
                    </RouterLink>
                    <RouterLink to="/add-job" class="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 font-bold ease-linear duration-100">
                    Add Job
                    </RouterLink>
                </div>
            </div>
        </div>
    </nav>
</template>