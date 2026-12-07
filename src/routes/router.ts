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
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // vue-router scrolls with window.scrollTo, which ignores scroll-margin, so clear the app bar here.
      return { el: to.hash, top: 80, behavior: reduced ? 'auto' : 'smooth' }
    }
    return { top: 0 }
  },
})

export default router