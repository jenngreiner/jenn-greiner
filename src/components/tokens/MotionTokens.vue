<template>
    <TokenSection id="motion" title="Motion">
        <template #intro>
            Short, eased transitions that never block you. Press Play to compare the easing curves at the
            same duration. If your system asks for reduced motion, the demo jumps straight to the end.
        </template>
        <template #source>
            Motion tokens: <code>easing.standard</code>, <code>decelerated</code> and
            <code>accelerated</code> set Vuetify's <code>$*-easing</code> settings, and
            <code>motion.duration.default</code> (300ms) and <code>move</code> (500ms) set its transition
            durations. Same values as Vuetify's defaults. The component timings are measured from rendered
            components.
        </template>

        <h3 class="text-h6 mb-3">Easing</h3>
        <div class="d-flex flex-column ga-3">
            <div v-for="e in easings" :key="e.name" class="d-flex flex-wrap align-center ga-4">
                <div class="label">
                    <div><code>{{ e.name }}</code></div>
                    <div class="text-caption text-medium-emphasis">{{ e.use }}</div>
                </div>
                <div class="track bg-surface-light rounded-pill flex-grow-1">
                    <div class="dot bg-primary rounded-circle" :class="{ moved }"
                        :style="{ transitionTimingFunction: e.curve }"></div>
                </div>
                <code class="text-caption curve">{{ e.curve }}</code>
            </div>
        </div>
        <v-btn class="mt-4" :prepend-icon="moved ? 'mdi-restore' : 'mdi-play'" variant="tonal" @click="moved = !moved">
            {{ moved ? 'Reset' : 'Play' }}
        </v-btn>

        <h3 class="text-h6 mt-8 mb-3">Component timing</h3>
        <div ref="root" class="d-flex flex-column ga-2">
            <div v-for="c in components" :key="c.name" class="d-flex flex-wrap align-center ga-4">
                <code class="label">{{ c.name }}</code>
                <span class="text-body-2">{{ values[c.name] ?? '…' }}</span>
            </div>
            <!-- Hidden samples to measure. -->
            <div class="samples" aria-hidden="true">
                <v-btn data-token="v-btn" tabindex="-1">Sample</v-btn>
                <v-card data-token="v-card" link href="#motion" tabindex="-1">Sample</v-card>
                <v-btn data-token="hover overlay" data-part=".v-btn__overlay" tabindex="-1">Sample</v-btn>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMeasuredStyles } from '../../composables/useMeasuredStyles'
import TokenSection from './TokenSection.vue'

const moved = ref(false)

const easings = [
    { name: 'standard', curve: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'Things moving on screen' },
    { name: 'decelerated', curve: 'cubic-bezier(0, 0, 0.2, 1)', use: 'Things arriving' },
    { name: 'accelerated', curve: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Things leaving' },
]

const components = [{ name: 'v-btn' }, { name: 'v-card' }, { name: 'hover overlay' }]

// Show the first transition (duration and easing) each component declares.
// data-part measures a child instead, like the overlay that fades in on hover.
const { root, values } = useMeasuredStyles((rootStyle, el) => {
    const part = el.dataset.part ? el.querySelector<HTMLElement>(el.dataset.part) : null
    const style = part ? getComputedStyle(part) : rootStyle
    const duration = style.transitionDuration.split(',')[0]!.trim()
    const easing = style.transitionTimingFunction.split(/,(?![^(]*\))/)[0]!.trim()
    const props = style.transitionProperty.split(',').map(p => p.trim()).join(', ')
    return `${duration} ${easing} · ${props}`
})
</script>

<style scoped>
.label {
    width: 160px;
}

.curve {
    width: 200px;
}

.track {
    position: relative;
    height: 24px;
    min-width: 160px;
}

.dot {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    transition: left 1s;
}

.dot.moved {
    left: calc(100% - 22px);
}

.samples {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
    .dot {
        transition: none;
    }
}
</style>
