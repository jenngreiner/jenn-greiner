<template>
    <TokenSection id="breakpoints" title="Breakpoints">
        <template #intro>
            The widths where layouts change. Your window is {{ width }}px wide, which is
            <strong>{{ name }}</strong>. Resize it to watch the highlight move.
        </template>
        <template #source>
            Vuetify's display thresholds, used by <code>useDisplay()</code>, grid props like
            <code>md="6"</code> and classes like <code>d-md-flex</code>. Not overridden.
        </template>

        <div class="d-flex flex-column ga-2">
            <v-sheet v-for="bp in breakpoints" :key="bp.name" border rounded="lg"
                :color="bp.name === name ? 'primary' : undefined"
                class="d-flex flex-wrap align-center ga-4 pa-3" :aria-current="bp.name === name ? 'true' : undefined">
                <code class="name">{{ bp.name }}</code>
                <span class="range">{{ bp.range }}</span>
                <span class="text-body-2" :class="{ 'text-medium-emphasis': bp.name !== name }">{{ bp.use }}</span>
            </v-sheet>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import TokenSection from './TokenSection.vue'

const { thresholds, name, width } = useDisplay()

const uses: Record<string, string> = {
    xs: 'Phones. Navigation lives in the drawer, including the theme menu.',
    sm: 'Large phones and small tablets.',
    md: 'Tablets and small laptops. The drawer stays open beside the page.',
    lg: 'Laptops. Navigation links appear in the app bar.',
    xl: 'Desktops.',
    xxl: 'Large and ultra-wide displays.',
}

const breakpoints = computed(() => {
    const entries = Object.entries(thresholds.value).sort((a, b) => a[1] - b[1])
    return entries.map(([bp, min], i) => {
        const next = entries[i + 1]
        return {
            name: bp,
            range: next ? `${min}–${next[1] - 1}px` : `${min}px and up`,
            use: uses[bp] ?? '',
        }
    })
})
</script>

<style scoped>
.name {
    width: 40px;
}

.range {
    width: 140px;
    font-variant-numeric: tabular-nums;
}
</style>
