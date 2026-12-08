<template>
    <TokenSection id="spacing" title="Spacing">
        <template #intro>
            One 4px step, used for margin, padding and gaps. The number in a class is the number of steps:
            <code>ma-4</code>, <code>pa-4</code> and <code>ga-4</code> are all 16px. Negative margins add
            <code>n</code> (<code>mt-n4</code>), and <code>ma-auto</code> centers.
        </template>
        <template #source>
            Token <code>space.1</code> (4px) sets Vuetify's <code>$spacer</code>; steps 0–16 are
            <code>space.0</code>–<code>space.16</code>, and the semantic <code>space.inset.*</code> and
            <code>space.stack.*</code> tokens pick from them. Same 4px as Vuetify's default, now set by the
            system. <a href="#architecture">Trace it</a>.
        </template>

        <div ref="root" class="d-flex flex-column ga-1">
            <div v-for="step in steps" :key="step" class="d-flex align-center ga-4 step">
                <code class="label">{{ step }}</code>
                <span class="text-body-2 px">{{ values[step] ?? '' }}</span>
                <!-- The sample's own padding is what gets measured; the bar shows it to scale. -->
                <div :data-token="step" :class="`pl-${step}`" class="bar-track">
                    <div class="bar bg-primary" :style="{ width: values[step] ?? '0px' }"></div>
                </div>
                <span class="text-caption text-medium-emphasis d-none d-sm-inline">
                    ma-{{ step }} · pa-{{ step }} · ga-{{ step }}
                </span>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import TokenSection from './TokenSection.vue'
import { useMeasuredStyles } from '../../composables/useMeasuredStyles'

const steps = Array.from({ length: 17 }, (_, i) => i)
const { root, values } = useMeasuredStyles(style => style.paddingLeft)
</script>

<style scoped>
.step {
    min-height: 28px;
}

.label {
    width: 32px;
    text-align: center;
}

.px {
    width: 48px;
}

/* Padding sets the measured value; the bar inside paints it. */
.bar-track {
    position: relative;
    width: 72px;
    height: 16px;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
}

.bar {
    position: absolute;
    left: 0;
    top: 0;
    height: 16px;
    border-radius: 3px;
}
</style>
