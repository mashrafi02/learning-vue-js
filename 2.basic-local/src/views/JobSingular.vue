<script setup>
  import { reactive, onMounted } from 'vue';
  import axios from 'axios';
  import PulseLoader from 'vue-spinner/src/PulseLoader.vue'
  import { RouterLink, useRoute } from 'vue-router';

  const route = useRoute();
  const jobId = route.params.id;
  
  const state = reactive({
    job : {},
    isLoading: true
  })

  onMounted( async () => {
    try{
        const response = await axios.get(`/api/jobs/${jobId}`);
        state.job = response.data;
    }catch(err){
        console.error(err)
    }finally{
        state.isLoading = false
    }
})

</script>

<template>
  <div v-if="!state.isLoading" class="min-h-screen bg-green-50 p-8 flex justify-center pt-30">
    <div class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <!-- Main Job Details -->
      <div class="md:col-span-2 space-y-6">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-sm text-gray-500">{{ state.job.jobType }}</div>
          <h1 class="text-2xl font-bold mt-1">{{ state.job.title }}</h1>
          <div class="text-red-600 mt-1">{{ state.job.address }}</div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md space-y-4">
          <div>
            <h2 class="text-green-700 font-bold">Job Description</h2>
            <p class="text-gray-700 mt-1">
              {{ state.job.description }}
            </p>
          </div>

          <div>
            <h2 class="text-green-700 font-bold">Salary</h2>
            <p class="text-gray-700 mt-1">{{ state.job.salary }}</p>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h2 class="font-bold mb-2">Company Info</h2>
          <p class="font-bold">{{ state.job.company.name }}</p>
          <p class="text-gray-700 text-sm mt-1">
            {{ state.job.company.description }}
          </p>
          <div class="mt-3">
            <p class="font-semibold">Contact Email:</p>
            <p class="bg-green-100 px-2 py-1 rounded">{{ state.job.company.email }}</p>
          </div>
          <div class="mt-2">
            <p class="font-semibold">Contact Phone:</p>
            <p class="bg-green-100 px-2 py-1 rounded">{{ state.job.company.phone }}</p>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md space-y-2">
          <h2 class="font-bold mb-2">Manage Job</h2>
          <RouterLink :to="`/edit-job/${ state.job.id }`"
                class="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 font-bold mr-2">Edit Job</RouterLink>
          <RouterLink :to="`/delete-job/${ state.job.id }`"
                class="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold">Delete Job</RouterLink>
        </div>
      </div>
    </div>
  </div>
  <div v-if="state.isLoading" class="text-center text-gray-500 py-6">
    <PulseLoader />
  </div>
</template>
