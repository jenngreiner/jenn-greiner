import { createMemoryHistory, createRouter } from 'vue-router'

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
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router