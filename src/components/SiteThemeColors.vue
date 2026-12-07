<template>
    <section class="ma-4" aria-labelledby="site-theme-title">
        <h2 id="site-theme-title" class="text-h4">Current site theme</h2>
        <p class="text-body-1 text-medium-emphasis mt-1">
            Showing <strong>{{ label }}</strong> in {{ mode }} mode. Change the theme from the app bar;
            the whole site uses it.
        </p>

        <div class="d-flex flex-wrap align-center ga-3 mt-4">
            <v-btn color="primary">Primary</v-btn>
            <v-card color="primary" max-width="320" title="Card"
                text="A v-card in the primary color, using the 16px card radius."></v-card>
        </div>

        <p class="text-body-2 mt-4">
            Text contrast: <strong>{{ contrast.passing }} of {{ contrast.total }}</strong> color pairs pass
            WCAG AA (lowest {{ contrast.lowest.toFixed(2) }}:1).
        </p>

        <div v-for="group in swatchGroups" :key="group.title" class="mt-4">
            <h3 class="text-subtitle-2 mb-1">{{ group.title }}</h3>
            <div class="d-flex flex-wrap ga-2">
                <v-sheet v-for="name in group.colors" :key="name" :color="name" rounded="lg"
                    class="swatch d-flex flex-column justify-space-between pa-2 text-caption" border>
                    {{ name }}
                    <DsContrastBadge :color="name" class="align-self-start" />
                </v-sheet>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import { contrastRatio, MIN_TEXT_CONTRAST, useThemePreference } from 'vuetify-design-system'

const { label, mode } = useThemePreference()
const theme = useTheme()

const swatchGroups = [
    {
        title: 'Primary',
        colors: ['primary-lighten-2', 'primary-lighten-1', 'primary', 'primary-darken-1', 'primary-darken-2'],
    },
    {
        title: 'Accent',
        colors: ['accent-lighten-2', 'accent-lighten-1', 'accent', 'accent-darken-1', 'accent-darken-2'],
    },
    {
        title: 'Surfaces',
        colors: ['background', 'surface', 'surface-light', 'surface-variant'],
    },
    {
        title: 'Status',
        colors: ['info', 'success', 'warning', 'error'],
    },
]

// Contrast of every swatch against its on-* text color in the current theme.
const contrast = computed(() => {
    const colors = theme.current.value.colors as Record<string, string>
    const ratios = swatchGroups
        .flatMap(g => g.colors)
        .map(name => contrastRatio(colors[name]!, colors[`on-${name}`]!))
    return {
        total: ratios.length,
        passing: ratios.filter(r => r >= MIN_TEXT_CONTRAST).length,
        lowest: Math.min(...ratios),
    }
})
</script>

<style scoped>
.swatch {
    width: 132px;
    min-height: 80px;
    gap: 6px;
}
</style>
