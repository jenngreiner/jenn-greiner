<template>
  <v-app>
    <!-- Top App Bar -->
    <v-app-bar>
      <template #prepend>
        <v-app-bar-nav-icon aria-label="Toggle navigation" @click="drawer = !drawer"></v-app-bar-nav-icon>
      </template>

      <v-app-bar-title>
        <RouterLink to="/" class="app-title">Jenn Greiner</RouterLink>
      </v-app-bar-title>

      <!-- Page links in the app bar on wide screens; below lg they live in the drawer only. -->
      <nav class="d-none d-lg-flex align-center ga-1" aria-label="Pages">
        <v-btn v-for="item in navItems" :key="item.target" :to="item.target" :prepend-icon="item.icon"
          variant="text">
          {{ item.title }}
        </v-btn>
      </nav>

      <v-divider class="mx-3 d-none d-lg-flex" vertical></v-divider>

      <!-- On phones the family dropdown moves into the drawer to leave room for the title. -->
      <DsThemeSwitcher class="mr-3" :show-family="!xs" />
    </v-app-bar>

    <!-- Left Navigation Drawer: pinned open on desktop, slides over the page on small screens. -->
    <v-navigation-drawer v-model="drawer" :permanent="mdAndUp" :temporary="!mdAndUp" width="220">
      <v-list nav density="compact">
        <v-list-item v-for="item in navItems" :key="item.target" :to="item.target" :title="item.title"
          :prepend-icon="item.icon"></v-list-item>
      </v-list>

      <template v-if="xs" #append>
        <div class="pa-3">
          <DsThemeSwitcher :show-mode="false" family-width="100%" />
        </div>
      </template>
    </v-navigation-drawer>

    <!-- Main Page Content -->
    <v-main>
      <RouterView></RouterView>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'

const { mdAndUp, xs } = useDisplay()

// Open by default on desktop, closed on small screens.
const drawer = ref(mdAndUp.value)
watch(mdAndUp, wide => { drawer.value = wide })

// On small screens the drawer covers the page, so close it after picking a page.
const route = useRoute()
watch(() => route.path, () => {
  if (!mdAndUp.value) drawer.value = false
})

const navItems = [
  { title: 'Design System', icon: 'mdi-hammer-screwdriver', target: '/system' },
  { title: 'Playground', icon: 'mdi-palette', target: '/playground' },
  { title: 'Projects', icon: 'mdi-application-brackets', target: '/projects' },
  { title: 'Contact', icon: 'mdi-phone', target: '/contact' },
]
</script>

<style scoped>
.app-title {
  color: inherit;
  text-decoration: none;
}
</style>
