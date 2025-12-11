<script setup>
    import { defineProps } from 'vue';
    import { RouterLink } from 'vue-router';

    defineProps({
        title : {
            type: String,
            default: 'Become a vue dev'
        },
        subTitle : {
            type : String,
            default: "find the vue job that fits your skills and needs"
        }
    })
</script>

<template>
    <section class="bg-teal-200 py-28">
        <div class="max-w-4xl mx-auto text-center px-6">
            <!-- Title -->
            <h1 class="text-5xl font-bold text-gray-700 mb-4 capitalize">
                {{ title }}
            </h1>

            <!-- Subtitle -->
            <p class="text-xl text-emerald-900 mb-8 capitalize">
                {{ subTitle }}
            </p>

            <!-- CTA Button -->
            <RouterLink
                to="/jobs"
                class="inline-block px-8 py-3 bg-emerald-500 text-white text-lg font-bold rounded-md hover:bg-emerald-600 ease-linear duration-100">
                Browse Jobs
            </RouterLink>
        </div>
    </section>
</template>