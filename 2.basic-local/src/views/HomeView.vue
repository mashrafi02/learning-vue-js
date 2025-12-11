<script setup>
    import BrowseJobs from '@/components/vue-job-components/BrowseJobs.vue';
    import HeroSection from '@/components/vue-job-components/HeroSection.vue';
    import HomeCards from '@/components/vue-job-components/HomeCards.vue';
</script>

<template>
    <HeroSection />
    <HomeCards />
    <BrowseJobs :limit="3" :showButton="true"/>
</template>