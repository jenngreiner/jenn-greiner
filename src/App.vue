<template>
  <v-app>
    <!-- Top App Bar -->
    <v-app-bar app>
      <template v-slot:prepend>
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      </template>

      <RouterLink to="/">
        <v-app-bar-title>Jenn Greiner</v-app-bar-title>
      </RouterLink>

      <v-spacer></v-spacer>

      <RouterLink v-for="(item, i) in navItems" :to="item.target">
        <div class="d-flex align-center mx-3 ga-1">
          <v-icon :icon="item.icon"></v-icon>
          <div>{{ item.title }}</div>
        </div>
      </RouterLink>

      <v-divider class="mx-3" vertical></v-divider>

      <DsThemeSwitcher class="mr-3" />
    </v-app-bar>

    <!-- Left Navigation Drawer -->
    <v-navigation-drawer v-model="drawer" app permanent width="220">
      <v-list nav density="compact">
        <RouterLink v-for="(item, i) in navItems" :to="item.target"></RouterLink>
        <v-list-item v-for="(item, i) in navItems" :key="i" :title="item.title" :prepend-icon="item.icon">
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Page Content -->
    <v-main>
      <RouterView></RouterView>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

const drawer = ref(true)

const navItems = [
  { title: 'Design System', icon: 'mdi-hammer-screwdriver', target: '/system' },
  { title: 'Playground', icon: 'mdi-palette', target: '/playground' },
  { title: 'Projects', icon: 'mdi-application-brackets', target: '/projects' },
  { title: 'Contact', icon: 'mdi-phone', target: '/contact' },
]
</script>

<style scoped>
.content {
  padding: 1rem;
}

section {
  margin-bottom: 3rem;
}
</style>
