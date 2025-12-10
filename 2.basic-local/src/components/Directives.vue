

<script setup>
    import {ref} from 'vue';
    const active = ref("active");
    const href = ref('https://vuejs.org/');

    function toggleLearning() {
        active.value = active.value === "active" ? "pending" : "active"
    }

    const tasks = ref(['task-1', 'task-2', 'task-3']);

    const newTask = ref('');

    function addTask () {
        if (newTask.value.trim() === '') return;
        tasks.value.push(newTask.value);
        newTask.value = ""
    }
</script>

<template>
    <div class='h-screen bg-slate-200 flex flex-col justify-center items-center'>
        <p v-if="active === 'active'" class="text-xl font-semibold capitalize">
            user is actively learning <span class="text-emerald-500">Vue js</span>
        </p>
        <p v-else-if="active === 'pending'" class="text-xl font-semibold capitalize">
            user is paused on learnign <span class="text-emerald-500">Vue js</span>
        </p>
        <p v-else class="text-xl font-semibold capitalize">
            user is not learning <span class="text-emerald-500">Vue js</span>
        </p>

        <!-- v-bind: -->

        <a :href class="text-lg font-normal capitalize mt-10">
            See official <span class="text-emerald-500 underline cursor-pointer">Vue</span> Doc
        </a>

        <!-- v-on:  -->

        <!-- <button v-on:click="toggleLearning" class="px-6 py-3 rounded-md bg-emerald-500 text-white font-semibold text-lg capitalize mt-10 cursor-pointer hover:bg-emerald-600 ease-linear duration-150">
            toggle learning
        </button> -->
        <button @click="toggleLearning" class="px-6 py-3 rounded-md bg-emerald-500 text-white font-semibold text-lg capitalize mt-10 cursor-pointer hover:bg-emerald-600 ease-linear duration-150">
            toggle learning
        </button>

        <h3 class="text-2xl text-orange-500 capitalize font-extrabold mt-10 mb-5">
            today's tasks
        </h3>

        <!-- v-for  -->

        <ul class="mb-10">
            <li v-for="task in tasks" :key="task">{{task}}</li>
        </ul>


        <!-- v-model  -->

        <form @submit.prevent="addTask">
            <label for="add-task">
                Add task
            </label>
            <input id="add-task" class="mx-2 border border-slate-300 focus:outline-none rounded-md px-4 py-2 bg-emerald-50" v-model="newTask"/>
            <button type="submit" class="px-4 py-2 rounded-sm bg-emerald-400 text-white font-semibold text-base cursor-pointer">Add</button>
        </form>
    </div>
</template>
