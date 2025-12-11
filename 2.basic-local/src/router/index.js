import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import JobsView from '@/views/JobsView.vue'
import JobSingular from '@/views/JobSingular.vue'
import AddJobView from '@/views/AddJobView.vue'

const routes = [
  { path: '/', name:'home', component: HomeView },
  { path: '/jobs', name:'jobs', component: JobsView },
  { path: '/jobs/:id', name:'jobs-singular', component: JobSingular },
  { path: '/add-job', name:'add-job', component: AddJobView },
  { path: '/:catchAll(.*)', name:'not-found-page' },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
