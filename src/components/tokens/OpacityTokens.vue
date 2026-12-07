<template>
    <TokenSection id="opacity" title="Emphasis, states and opacity">
        <template #intro>
            Text is dimmed with opacity rather than extra grey colors, so it always matches the theme.
            Hover, focus and pressed states lay a thin layer of the content color over the component.
            These values change between light and dark themes; you're seeing {{ isDark ? 'dark' : 'light' }}.
        </template>
        <template #source>
            Vuetify's theme variables (<code>--v-*-opacity</code>) for the current theme. Not overridden.
        </template>

        <h3 class="text-h6 mb-3">Text emphasis</h3>
        <div class="d-flex flex-column ga-2">
            <div v-for="e in emphasis" :key="e.cls" class="d-flex flex-wrap align-center ga-4">
                <code class="name">{{ e.cls }}</code>
                <span class="text-body-2 value">{{ vars[e.variable] }}</span>
                <span :class="e.cls" class="text-body-1">{{ e.example }}</span>
            </div>
        </div>

        <h3 class="text-h6 mt-8 mb-3">Interaction states</h3>
        <div class="d-flex flex-wrap ga-4">
            <div v-for="s in states" :key="s" class="d-flex flex-column ga-2 tile-wrap">
                <v-sheet border rounded="lg" class="tile position-relative overflow-hidden">
                    <div class="overlay" :style="{ opacity: vars[`${s}-opacity`] }"></div>
                </v-sheet>
                <code>{{ s }}</code>
                <span class="text-caption text-medium-emphasis">{{ vars[`${s}-opacity`] }} · <code>opacity-{{ s
                    }}</code></span>
            </div>
        </div>

        <h3 class="text-h6 mt-8 mb-3">Opacity utilities</h3>
        <div class="d-flex flex-wrap ga-3">
            <div v-for="o in opacities" :key="o" class="d-flex flex-column align-center ga-1">
                <div :class="`opacity-${o}`" class="dot bg-primary rounded-lg"></div>
                <code class="text-caption">opacity-{{ o }}</code>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import TokenSection from './TokenSection.vue'

const theme = useTheme()
const vars = computed(() => theme.current.value.variables as Record<string, string | number>)
const isDark = computed(() => theme.current.value.dark)

const emphasis = [
    { cls: 'text-high-emphasis', variable: 'high-emphasis-opacity', example: 'Headings and body text' },
    { cls: 'text-medium-emphasis', variable: 'medium-emphasis-opacity', example: 'Secondary text, hints and captions' },
    { cls: 'text-disabled', variable: 'disabled-opacity', example: 'Disabled controls and placeholders' },
]
const states = ['idle', 'hover', 'focus', 'selected', 'activated', 'pressed', 'dragged']
const opacities = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
</script>

<style scoped>
.name {
    width: 200px;
}

.value {
    width: 40px;
}

.tile-wrap {
    width: 120px;
}

.tile {
    height: 64px;
}

/* The same overlay Vuetify draws on buttons and list items: content color at the state's opacity. */
.overlay {
    position: absolute;
    inset: 0;
    background: currentColor;
}

.dot {
    width: 56px;
    height: 40px;
}
</style>
