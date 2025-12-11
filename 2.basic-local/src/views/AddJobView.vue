<script setup>
import { reactive } from "vue";

const job = reactive({
  title: "",
  description:
    "",
  jobType: "Full Time",
  salary: "",
  address: "",
  company: {
    name: "",
    description:
      "",
    email: "",
    phone: "",
  },
});

const handleSubmit = () => {
  console.log("SUBMITTED:", job);
};
</script>

<template>
  <div class="min-h-screen bg-green-50 py-20 px-4 flex justify-center">
    <div class="bg-white shadow-lg rounded-xl p-8 w-full max-w-3xl border border-gray-300">

      <h2 class="text-2xl font-bold mb-6 text-green-600">Add Job</h2>

      <form @submit.prevent="handleSubmit" class="space-y-6">

        <!-- Job Title -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Job Title</label>
          <input
            v-model="job.title"
            type="text"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Job Description -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Description</label>
          <textarea
            v-model="job.description"
            rows="3"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          ></textarea>
        </div>

        <!-- Job Type -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Job Type</label>
          <select
            v-model="job.jobType"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-green-500 focus:outline-none"
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Contract</option>
            <option>Remote</option>
          </select>
        </div>

        <!-- Salary -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Salary</label>
          <input
            v-model="job.salary"
            type="text"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Address -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Address</label>
          <input
            v-model="job.address"
            type="text"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Company Section -->
        <h3 class="text-xl font-bold mt-6 text-green-600">Company Details</h3>

        <!-- Company Name -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Company Name</label>
          <input
            v-model="job.company.name"
            type="text"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Company Description -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Company Description</label>
          <textarea
            v-model="job.company.description"
            rows="3"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          ></textarea>
        </div>

        <!-- Company Email -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Company Email</label>
          <input
            v-model="job.company.email"
            type="email"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Company Phone -->
        <div>
          <label class="block font-semibold text-gray-700 mb-1">Company Phone</label>
          <input
            v-model="job.company.phone"
            type="text"
            class="w-full border border-gray-500 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
          />
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition"
        >
          Add the Job
        </button>

      </form>
    </div>
  </div>
</template>
