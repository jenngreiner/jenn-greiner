import { createRouter, createWebHistory } from 'vue-router'

import CreditsView from '../views/CreditsView.vue'
import DesignSystemView from '../views/DesignSystemView.vue'
import OptionsView from '../views/OptionsView.vue'
import PlaygroundView from '../views/PlaygroundView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import TitleView from '../views/TitleView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    /** The title screen: no page header. */
    title?: boolean
    /** Shown in the page header and the browser tab. */
    label?: string
  }
}

const routes = [
  { path: '/', component: TitleView, meta: { title: true } },
  { path: '/projects', component: ProjectsView, meta: { label: 'Projects' } },
  { path: '/field-guide', component: DesignSystemView, meta: { label: 'Field Guide' } },
  { path: '/lab', component: PlaygroundView, meta: { label: 'Lab' } },
  { path: '/options', component: OptionsView, meta: { label: 'Options' } },
  { path: '/credits', component: CreditsView, meta: { label: 'Credits' } },
  // Old URLs, so earlier links still work.
  { path: '/system', redirect: '/field-guide' },
  { path: '/playground', redirect: '/lab' },
  { path: '/contact', redirect: '/credits' },
  // Unknown URLs go to the title screen.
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

router.afterEach(to => {
  document.title = to.meta.label ? `${to.meta.label} · Jenn Greiner` : 'Jenn Greiner'
})

export default router
