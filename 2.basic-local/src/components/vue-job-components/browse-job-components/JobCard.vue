<script setup>
    import { defineProps, computed, ref } from 'vue';
    import { RouterLink } from 'vue-router';

    const props = defineProps({
        job : Object
    })

    const showFullDescription = ref(false);

    const toggleFullDescription = () => {
        showFullDescription.value = !showFullDescription.value
    }

    const truncatedDescription = computed(() => {
        let desc = props.job.description;

        if(!showFullDescription.value) {
            desc = desc.substring(0,70) + '...'
        }

        return desc
    })
    
</script>

<template>
    <div class="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
    
        <!-- Job Type -->
        <p class="text-sm text-gray-600 font-medium mb-1">
        {{ job.jobType }}
        </p>

        <!-- Title -->
        <h2 class="text-xl font-bold text-gray-900 mb-3">
        {{ job.title }}
        </h2>

        <!-- Description -->
        <p class="text-gray-700 leading-relaxed mb-4">
            <div>
                {{ truncatedDescription }}
            </div>
            <button @click="toggleFullDescription" class="text-green-500 hover:text-green-600 mb-4 cursor-pointer">
                {{ showFullDescription ? 'Less' : 'More' }}
            </button>
        </p>

        <!-- Salary -->
        <p class="text-green-600 font-semibold mb-4">
        {{ job.salary }}
        </p>

        <div class="flex items-center justify-between">
            <!-- Address -->
            <p class="text-gray-600 font-medium">
                {{ job.address }}
            </p>

            <!-- Read More Button -->
            <RouterLink :to="`/jobs/${job.id}`"
                class="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
            >
                Read More
            </RouterLink>
        </div>
    </div>
</template>