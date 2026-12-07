import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ContactView from '../views/ContactView.vue'
import DesignSystemView from '../views/DesignSystemView.vue'
import PlaygroundView from '../views/PlaygroundView.vue'
import ProjectsView from '../views/ProjectsView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/system', component: DesignSystemView },
  { path: '/playground', component: PlaygroundView },
  { path: '/projects', component: ProjectsView },
  { path: '/contact', component: ContactView },
  // Unknown URLs go to the home page.
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router