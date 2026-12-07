<template>
    <TokenSection id="typography" title="Typography">
        <template #intro>
            One typeface across the site, with Vuetify's type scale on top. Every number below is read from
            the rendered text.
        </template>
        <template #source>
            Font: <code>$body-font-family</code> in <code>styles/settings.scss</code> (self-hosted Figtree from
            <code>styles/fonts.css</code>). Scale: Vuetify's <code>$typography</code> map, used through
            <code>text-*</code> classes.
        </template>

        <div ref="root">
            <div class="d-flex flex-wrap ga-3 mb-6">
                <v-card v-for="fact in baseFacts" :key="fact.label" border variant="flat" class="pa-4 fact">
                    <div class="text-overline text-medium-emphasis">{{ fact.label }}</div>
                    <div class="text-body-1 font-weight-medium">{{ fact.value }}</div>
                </v-card>
                <span data-token="body" class="d-none"></span>
            </div>

            <div class="d-flex flex-column">
                <div v-for="type in typeScale" :key="type" class="type-row d-flex flex-wrap align-center ga-4 py-3">
                    <div class="meta">
                        <div><code>text-{{ type }}</code></div>
                        <div class="text-caption text-medium-emphasis mt-1">{{ describe(type) }}</div>
                    </div>
                    <div :data-token="type" :class="`text-${type}`" class="sample">{{ sampleText }}</div>
                </div>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TokenSection from './TokenSection.vue'
import { pxAndRem, useMeasuredStyles } from '../../composables/useMeasuredStyles'

const typeScale = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'subtitle-1', 'subtitle-2', 'body-1', 'body-2', 'button', 'caption', 'overline',
]
const sampleText = 'Design systems, theming and games'

const { root, values } = useMeasuredStyles(style => ({
    family: style.fontFamily,
    size: style.fontSize,
    weight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    transform: style.textTransform,
}))

const unitless = (lineHeight: string, size: string) => {
    const l = parseFloat(lineHeight)
    const s = parseFloat(size)
    return Number.isNaN(l) || Number.isNaN(s) ? lineHeight : `${+(l / s).toFixed(3)} (${+l.toFixed(1)}px)`
}

function describe(type: string): string {
    const v = values.value[type]
    if (!v) return ''
    const parts = [
        pxAndRem(v.size),
        `weight ${v.weight}`,
        `line ${unitless(v.lineHeight, v.size)}`,
        `tracking ${v.letterSpacing === 'normal' ? 'normal' : v.letterSpacing}`,
    ]
    if (v.transform !== 'none') parts.push(v.transform)
    return parts.join(' · ')
}

const baseFacts = computed(() => {
    const body = values.value.body
    const rootSize = typeof document !== 'undefined'
        ? getComputedStyle(document.documentElement).fontSize : ''
    return [
        { label: 'Font family', value: body?.family.split(',')[0]?.replace(/["']/g, '') ?? '' },
        { label: 'Fallbacks', value: body?.family.split(',').slice(1).map(f => f.trim().replace(/["']/g, '')).join(', ') ?? '' },
        { label: 'Root size', value: rootSize },
        { label: 'Body line height', value: body ? unitless(body.lineHeight, body.size) : '' },
    ]
})
</script>

<style scoped>
.fact {
    min-width: 180px;
    flex: 1 1 180px;
}

.type-row {
    border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.meta {
    flex: 0 0 300px;
}

.sample {
    flex: 1 1 320px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
