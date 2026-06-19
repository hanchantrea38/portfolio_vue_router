import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/components/HomePage.vue'
import NotFound from '@/components/NotFound.vue'
import AboutPage from '@/components/AboutPage.vue'
import ProjectPage from '@/components/ProjectPage.vue'
import ProjectPageDetail from '@/components/ProjectPageDetail.vue'

const routes = [
  {
    name: 'HomePage',
    path: '/',
    component: HomePage,
  },
  {
    name: 'AboutPage',
    path: '/about',
    component: AboutPage,
  },
  {
    name: 'ProjectPage',
    path: '/projects',
    component: ProjectPage,
  },
  {
    name: 'ProjectPageDetail',
    path: '/projects/:id',
    component: ProjectPageDetail,
  },
  {
    name: 'NotFound',
    path: '/:pathMatch(.*)*',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
