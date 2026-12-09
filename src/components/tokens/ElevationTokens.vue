<template>
    <TokenSection id="elevation" title="Elevation">
        <template #intro>
            Shadows from 0 to 24 for things that sit above the page. The design system keeps most surfaces
            flat (the app bar is <code>elevation: 0</code>) and uses borders and tinted surfaces instead,
            saving shadows for menus, dialogs and snackbars.
        </template>
        <template #source>
            The framework's <code>elevation-*</code> classes and <code>elevation</code> prop. The system names
            four levels as semantic tokens: <code>elevation.flat</code> (0), <code>raised</code> (2),
            <code>overlay</code> (8) and <code>modal</code> (24); the app bar uses
            <code>elevation.flat</code> through <code>appBar.elevation</code>.
        </template>

        <div class="grid">
            <v-sheet v-for="level in levels" :key="level" :elevation="level" rounded="lg"
                class="tile d-flex flex-column align-center justify-center">
                <span class="text-h6">{{ level }}</span>
                <code class="text-caption">elevation-{{ level }}</code>
            </v-sheet>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import TokenSection from './TokenSection.vue'

const levels = Array.from({ length: 25 }, (_, i) => i)
</script>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 20px;
    padding: 8px 8px 24px;
}

.tile {
    height: 88px;
}
</style>
