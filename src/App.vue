<template>
  <v-app>
    <!-- Pages get a slim header with a way back to the menu; the title screen has none. -->
    <v-app-bar v-if="!route.meta.title" density="comfortable">
      <v-btn to="/" prepend-icon="mdi-chevron-left" variant="tonal" class="ml-3" @click="returnTo = route.path">
        Menu
        <kbd class="ml-2 d-none d-md-inline">Esc</kbd>
      </v-btn>
      <v-app-bar-title class="text-body-1 text-medium-emphasis">{{ route.meta.label }}</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <RouterView></RouterView>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { returnTo } from './menu'

const route = useRoute()
const router = useRouter()

// Esc goes back to the menu from any page, unless it's closing something or typing.
function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || event.defaultPrevented || route.meta.title) return
  const target = event.target
  if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) return
  if (document.querySelector('.v-overlay--active')) return
  returnTo.value = route.path
  router.push('/')
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

// After moving to another page, put focus on its heading so screen readers start there.
// (Going back to the menu focuses the menu item instead; see TitleView.)
watch(() => route.path, async (_to, from) => {
  if (!from || route.meta.title || route.hash) return
  await nextTick()
  document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
})
</script>

<style scoped>
kbd {
  padding: 0 6px;
  border: 1px solid currentColor;
  border-radius: 6px;
  font: inherit;
  font-size: 0.75rem;
  opacity: 0.8;
}
</style>

<style>
/* Page headings get focus after navigation so screen readers start there; they
   aren't controls, so they don't need a focus ring. */
main h1[tabindex='-1']:focus {
  outline: none;
}
</style>
