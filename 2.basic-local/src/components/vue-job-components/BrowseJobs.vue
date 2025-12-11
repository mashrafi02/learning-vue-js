<script setup>
    // import jobData from '@/jobs.json'
    import JobCard from '@/components/vue-job-components/browse-job-components/JobCard.vue';
    import { defineProps, ref, onMounted, reactive } from 'vue';
    import { RouterLink } from 'vue-router';
    import axios from 'axios';
    import PulseLoader from 'vue-spinner/src/PulseLoader.vue'

    defineProps({
        limit: Number,
        showButton : {
            type: Boolean,
            default: false
        }
    })

    // const jobs = ref(jobData);
    // const jobs = ref([])
    const state = reactive({
        jobs: [],
        isLoading : true
    })

    onMounted( async () => {
        try{
            const response = await axios.get('/api/jobs');
            state.jobs = response.data;
        }catch(err){
            console.error(err)
        }finally{
            state.isLoading = false
        }
    })
</script>

<template>
    <section class="py-4 w-full bg-indigo-50">
        <div class="max-w-7xl mx-auto">
            <h2 class="text-emerald-500 text-3xl font-bold text-center mb-6">Browse Jobs</h2>

            <!-- show loader  -->
             <div v-if="state.isLoading" class="text-center text-gray-500 py-6">
                <PulseLoader />
             </div>

            <!-- show jobs  -->
            <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <JobCard v-for="(job, index) in state.jobs.slice(0, limit || state.jobs.length)" :key="index" :job/>
            </div>
            <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
                <RouterLink to="/jobs" class="block bg-black text-white text-center py-4 px-6 rounded-lg hover:bg-gray-700">View All Jobs</RouterLink>
            </section>
        </div>
    </section>
</template>