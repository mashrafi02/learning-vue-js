

<script setup>
    import { ref, onMounted } from 'vue';
    const todos = ref([]);

    //here onMounted is the most commonly used life cycle methods in vue
    onMounted(async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos')
        const data = await response.json();
        todos.value = data.slice(0,11).map(todo => todo.title);
    })
</script>


<template>
    <h1 class="text-xl font-bold capitalize text-orange-500 mb-10 p-4">hello json</h1>
    <ul class="p-5 text-sm font-semibold text-gray-700">
        <li v-for="value in todos" :key="value">{{ value }}</li>
    </ul>
</template>