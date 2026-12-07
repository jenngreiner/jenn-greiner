<template>
    <TokenSection id="shape" title="Shape and borders">
        <template #intro>
            Corner radius comes from one root value, and each step is a multiple of it. Some components set
            their own. Borders use the theme's border color at 12% opacity.
        </template>
        <template #source>
            <code>$border-radius-root: 8px</code> and <code>$card-border-radius: 16px</code> in
            <code>styles/settings.scss</code>; pill buttons from the <code>VBtn</code> default in
            <code>plugins/options.ts</code>; border widths and opacities are Vuetify's.
        </template>

        <div ref="root">
            <h3 class="text-h6 mb-3">Radius scale</h3>
            <div class="d-flex flex-wrap ga-4">
                <div v-for="r in radii" :key="r.cls" class="d-flex flex-column ga-2 tile-wrap">
                    <div :data-token="r.cls" :class="r.cls" class="tile bg-primary"></div>
                    <code>{{ r.cls }}</code>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf(r.cls) }}{{ r.note ? ` · ${r.note}` : '' }}</span>
                </div>
            </div>

            <h3 class="text-h6 mt-8 mb-3">Component radii</h3>
            <div class="d-flex flex-wrap align-start ga-4">
                <div class="d-flex flex-column ga-2 comp">
                    <v-card data-token="card" border variant="flat" class="pa-4" min-height="72">v-card</v-card>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf('card') }} · <code>$card-border-radius</code></span>
                </div>
                <div class="d-flex flex-column ga-2 comp">
                    <div><v-btn data-token="btn" color="primary">v-btn</v-btn></div>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf('btn') }} · VBtn default <code>rounded: 'pill'</code></span>
                </div>
                <div class="d-flex flex-column ga-2 comp">
                    <v-text-field label="v-text-field" variant="outlined" density="compact" hide-details
                        @vue:mounted="tagField"></v-text-field>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf('field') }} · root radius</span>
                </div>
                <div class="d-flex flex-column ga-2 comp">
                    <div><v-chip data-token="chip" color="primary">v-chip</v-chip></div>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf('chip') }} · Vuetify default</span>
                </div>
                <div class="d-flex flex-column ga-2 comp">
                    <v-alert data-token="alert" type="info" variant="tonal" density="compact" text="v-alert"></v-alert>
                    <span class="text-caption text-medium-emphasis">{{ radiusOf('alert') }} · root radius</span>
                </div>
            </div>

            <h3 class="text-h6 mt-8 mb-3">Border width</h3>
            <div class="d-flex flex-wrap ga-4">
                <div v-for="b in borderWidths" :key="b" class="d-flex flex-column ga-2 tile-wrap">
                    <div :data-token="b" :class="[b, 'border-opacity-100']" class="tile rounded-lg"></div>
                    <code>{{ b }}</code>
                    <span class="text-caption text-medium-emphasis">{{ values[b]?.width ?? '' }}</span>
                </div>
            </div>

            <h3 class="text-h6 mt-8 mb-3">Border style</h3>
            <div class="d-flex flex-wrap ga-4">
                <div v-for="s in borderStyles" :key="s" class="d-flex flex-column ga-2 tile-wrap">
                    <div :class="['border-md', 'border-opacity-100', s]" class="tile rounded-lg"></div>
                    <code>{{ s }}</code>
                </div>
            </div>

            <h3 class="text-h6 mt-8 mb-3">Border opacity</h3>
            <div class="d-flex flex-wrap ga-4">
                <div v-for="o in borderOpacities" :key="o.cls" class="d-flex flex-column ga-2 tile-wrap">
                    <div :class="['border-md', o.cls]" class="tile rounded-lg"></div>
                    <code>{{ o.cls }}</code>
                    <span class="text-caption text-medium-emphasis">{{ o.value }}</span>
                </div>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import type { VNode } from 'vue'
import TokenSection from './TokenSection.vue'
import { useMeasuredStyles } from '../../composables/useMeasuredStyles'

const radii = [
    { cls: 'rounded-0' },
    { cls: 'rounded-sm', note: '½ × root' },
    { cls: 'rounded', note: 'root' },
    { cls: 'rounded-lg', note: '2 × root' },
    { cls: 'rounded-xl', note: '6 × root' },
    { cls: 'rounded-pill' },
    { cls: 'rounded-circle' },
    { cls: 'rounded-shaped', note: 'two corners' },
]
const borderWidths = ['border-0', 'border-thin', 'border-sm', 'border-md', 'border-lg', 'border-xl']
const borderStyles = ['border-solid', 'border-dashed', 'border-dotted', 'border-double']
const borderOpacities = [
    { cls: 'border-opacity-0', value: '0' },
    { cls: 'border-opacity', value: '0.12 (default)' },
    { cls: 'border-opacity-25', value: '0.25' },
    { cls: 'border-opacity-50', value: '0.5' },
    { cls: 'border-opacity-75', value: '0.75' },
    { cls: 'border-opacity-100', value: '1' },
]

const { root, values } = useMeasuredStyles(style => ({
    radius: [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius],
    width: style.borderTopWidth,
}))

// The outlined field draws its corners on the inner .v-field, so measure that.
function tagField(vnode: VNode) {
    const field = (vnode.el as HTMLElement | null)?.querySelector<HTMLElement>('.v-field')
    if (field) field.dataset.token = 'field'
}

function radiusOf(key: string): string {
    const r = values.value[key]?.radius
    if (!r) return ''
    const big = (v: string) => (parseFloat(v) >= 9999 ? '9999px (pill)' : v)
    return r.every(v => v === r[0]) ? big(r[0]!) : r.map(big).join(' ')
}
</script>

<style scoped>
.tile-wrap {
    width: 128px;
}

/* Keep class names like rounded-circle on one line. */
.tile-wrap > code {
    white-space: nowrap;
    align-self: flex-start;
}

.tile {
    width: 128px;
    height: 72px;
}

.comp {
    min-width: 180px;
}
</style>
