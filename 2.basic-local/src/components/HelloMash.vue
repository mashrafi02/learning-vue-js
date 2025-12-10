<script setup>
  import { ref } from 'vue';
  const name = ref('Mashrafi')
  const href = ref('https://vuejs.org/')  
</script>

<template>
  <div class="h-screen bg-slate-300 flex flex-col justify-center items-center">
      <h1 class="text-3xl font-bold">Hello, {{name}}</h1>
      <p class="text-lg text-slate-500">I'm about to learn 
        <a v-bind:href="href" class="underline text-emerald-500 cursor-pointer">Vue js</a></p>
  </div>
</template>


<!-- v-bind is a one of vue directives. shorthand(:) -->
<!-- v-on is a one of vue directives. shorthand(@) -->


<!-- so you could also write the anchor tag like this as well with shorthand style
<a :href="href" class="underline text-emerald-500 cursor-pointer">Vue js</a> -->


<!-- not only that if your attribute and the ref has the same name, then you can also write like this
<a :href class="underline text-emerald-500 cursor-pointer">Vue js</a> -->