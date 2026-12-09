<template>
    <TokenSection id="architecture" title="Token architecture">
        <template #intro>
            Every value the design system sets comes from {{ total }} design tokens in three layers. Components only
            point at meanings, meanings only point at raw values, and a theme only changes which raw value
            each meaning points at. A new brand or dark mode never touches a component.
        </template>
        <template #source>
            W3C Design Tokens (DTCG) JSON in <code>tokens/</code>, resolved by <code>theme/resolve.ts</code>.
            The layer rules are checked by tests. Because the source is plain data, it can feed any platform:
            here <code>npm run tokens</code> generates style settings, component defaults and
            <code>--ds-*</code> CSS variables from it.
        </template>

        <!-- Diagram: the three layers, in the order values flow. -->
        <ol class="layers" aria-label="Token layers">
            <li v-for="(layer, i) in layers" :key="layer.id" class="layer-wrap">
                <v-card border flat class="layer h-100" :class="{ 'layer--themed': layer.id === 'semantic' }">
                    <v-card-item>
                        <template #prepend>
                            <v-icon :icon="layer.icon" color="primary"></v-icon>
                        </template>
                        <v-card-title>{{ layer.title }}</v-card-title>
                        <v-card-subtitle>{{ counts[layer.id] }} tokens</v-card-subtitle>
                    </v-card-item>
                    <v-card-text>
                        <p>{{ layer.text }}</p>
                        <ul class="examples mt-3">
                            <li v-for="path in layer.examples" :key="path">
                                <button type="button" class="example" @click="trace(path)">
                                    <code>{{ path }}</code>
                                </button>
                            </li>
                        </ul>
                        <p class="text-caption text-medium-emphasis mt-3 d-flex ga-1">
                            <v-icon icon="mdi-shield-check-outline" size="small"></v-icon>
                            {{ layer.rule }}
                        </p>
                    </v-card-text>
                </v-card>
                <v-icon v-if="i < layers.length - 1" icon="mdi-arrow-right" class="arrow" aria-hidden="true"></v-icon>
            </li>
        </ol>

        <!-- Tracer -->
        <h3 id="tracer" class="text-h6 mt-8 mb-1 anchor">Trace a token</h3>
        <p class="text-body-2 text-medium-emphasis mb-4 intro">
            Pick a token to follow it down to its value and see where it ends up in the platform output. Then switch the
            theme: only the link from meaning to raw value changes.
        </p>

        <div class="d-flex flex-wrap ga-4 align-start">
            <v-autocomplete v-model="selected" :items="pickerItems" label="Token" density="comfortable"
                variant="outlined" hide-details class="picker" auto-select-first>
                <template #item="{ props: itemProps, item }">
                    <v-list-item v-bind="itemProps" :subtitle="item.raw.layer"></v-list-item>
                </template>
            </v-autocomplete>
            <v-select v-model="family" :items="families" label="Theme" density="comfortable" variant="outlined"
                hide-details class="theme-select"></v-select>
            <v-btn-toggle v-model="mode" mandatory variant="outlined" divided density="comfortable"
                aria-label="Mode">
                <v-btn value="light" prepend-icon="mdi-white-balance-sunny">Light</v-btn>
                <v-btn value="dark" prepend-icon="mdi-weather-night">Dark</v-btn>
            </v-btn-toggle>
        </div>

        <div class="d-flex flex-wrap ga-2 mt-3" aria-label="Try these">
            <v-chip v-for="path in quickPicks" :key="path" size="small" variant="outlined"
                :color="path === selected ? 'primary' : undefined" @click="trace(path)">
                {{ path }}
            </v-chip>
        </div>

        <v-alert v-if="lastSwitch" class="mt-4" type="info" variant="tonal" density="compact"
            icon="mdi-swap-horizontal">
            {{ lastSwitch.from }} → {{ lastSwitch.to }} rewired <strong>{{ lastSwitch.semantic }}</strong>
            semantic {{ lastSwitch.semantic === 1 ? 'token' : 'tokens' }}. Component tokens changed:
            <strong>0</strong>. Primitives changed: <strong>0</strong>.
        </v-alert>

        <ol class="chain mt-4" aria-label="Token chain">
            <li v-for="(step, i) in chain" :key="step.path" class="step"
                :class="{ 'step--rewired': rewired.has(step.path) }">
                <div class="step-layer">
                    <v-icon :icon="layerById[step.layer].icon" size="small"></v-icon>
                    <span class="text-caption">{{ layerById[step.layer].title }}</span>
                </div>
                <v-card border flat class="step-card pa-3">
                    <div class="d-flex flex-wrap align-center ga-2">
                        <code class="text-body-1">{{ step.path }}</code>
                        <v-chip v-if="rewired.has(step.path)" size="x-small" color="primary" variant="flat">
                            Rewired by the theme switch
                        </v-chip>
                    </div>
                    <div class="text-body-2 mt-1 d-flex align-center ga-2">
                        <template v-if="i < chain.length - 1">
                            <v-icon icon="mdi-arrow-down" size="x-small"></v-icon>
                            points at <code>{{ chain[i + 1]!.path }}</code>
                            <span v-if="rewired.get(step.path)" class="text-medium-emphasis">
                                (was <code>{{ rewired.get(step.path) }}</code>)
                            </span>
                        </template>
                        <template v-else>
                            <span v-if="isColor(step.value)" class="swatch border" :style="{ background: String(step.value) }"></span>
                            <strong>{{ format(step.value) }}</strong>
                        </template>
                    </div>
                    <div v-if="step.description" class="text-caption text-medium-emphasis mt-1">
                        {{ step.description }}
                    </div>
                </v-card>
            </li>
        </ol>

        <p class="sr-only" aria-live="polite">{{ summary }}</p>

        <div class="d-flex flex-wrap ga-4 mt-4">
            <v-card border flat class="info-card" title="Lands in">
                <v-card-text>
                    <ul class="plain">
                        <li v-for="o in outputs" :key="o.label" class="mb-2">
                            <code>{{ o.code }}</code>
                            <div class="text-caption text-medium-emphasis">{{ o.label }}</div>
                        </li>
                    </ul>
                </v-card-text>
            </v-card>
            <v-card border flat class="info-card" title="Used by">
                <v-card-text>
                    <p v-if="selectedLayer === 'component'" class="text-body-2">
                        Component tokens are the end of the line: components read them directly.
                    </p>
                    <template v-else>
                        <p class="text-body-2 mb-2">{{ usageText }}</p>
                        <div class="d-flex flex-wrap ga-2">
                            <v-chip v-for="path in usage.components" :key="path" size="small" variant="tonal"
                                prepend-icon="mdi-puzzle-outline" @click="trace(path)">{{ path }}</v-chip>
                        </div>
                    </template>
                </v-card-text>
            </v-card>
        </div>

        <!-- Every token, by layer -->
        <h3 class="text-h6 mt-8 mb-3">Every token, by layer</h3>
        <div class="d-flex flex-wrap align-center ga-4 mb-3">
            <v-btn-toggle v-model="tableLayer" mandatory variant="outlined" divided density="comfortable"
                aria-label="Layer" class="layer-toggle">
                <v-btn v-for="layer in layers" :key="layer.id" :value="layer.id">
                    {{ layer.title }} ({{ counts[layer.id] }})
                </v-btn>
            </v-btn-toggle>
            <v-text-field v-model="search" label="Filter" prepend-inner-icon="mdi-magnify" density="compact"
                variant="outlined" hide-details clearable class="filter"></v-text-field>
        </div>
        <v-data-table :headers="headers" :items="tableRows" :search="search ?? ''" density="compact"
            :items-per-page="10" class="border rounded-lg">
            <template #[`item.path`]="{ item }">
                <button type="button" class="example text-left" :aria-label="`Trace ${item.path}`"
                    @click="trace(item.path, true)">
                    <code>{{ item.path }}</code>
                </button>
            </template>
            <template #[`item.written`]="{ item }">
                <code>{{ item.written }}</code>
            </template>
            <template #[`item.resolved`]="{ item }">
                <span class="d-inline-flex align-center ga-2">
                    <span v-if="isColor(item.resolved)" class="swatch border" :style="{ background: item.resolved }"></span>
                    {{ item.resolved }}
                </span>
            </template>
            <template #[`item.cssVar`]="{ item }">
                <code class="text-caption">{{ item.cssVar }}</code>
            </template>
        </v-data-table>
    </TokenSection>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import {
    referenceOf,
    semanticChanges,
    themeFamilies,
    tokenCatalog,
    tokenCssVar,
    tokenLayerCounts,
    tokenOutput,
    tokenUsage,
    traceToken,
    useThemePreference,
    type ThemeMode,
    type TokenLayer,
} from 'vuetify-design-system'
import tokensCss from 'vuetify-design-system/styles/tokens.css?raw'
import TokenSection from './TokenSection.vue'

type Family = keyof typeof themeFamilies

const { family, mode, families } = useThemePreference()

const layers: { id: TokenLayer; title: string; icon: string; text: string; rule: string; examples: string[] }[] = [
    {
        id: 'primitive',
        title: 'Primitives',
        icon: 'mdi-cube-outline',
        text: 'Raw values, named by what they are: color scales from 50 to 950, the 4px spacing steps, radius steps, durations.',
        rule: 'Only literal values.',
        examples: ['radius.lg', 'space.4', 'color.base.green.800'],
    },
    {
        id: 'semantic',
        title: 'Semantic',
        icon: 'mdi-tag-outline',
        text: 'What a value means: the brand color, a container’s corners, the gap inside a control. Each theme is one set of these.',
        rule: 'Only points at primitives. Themes change only this layer.',
        examples: ['radius.container', 'space.inset.md', 'color.primary'],
    },
    {
        id: 'component',
        title: 'Components',
        icon: 'mdi-puzzle-outline',
        text: 'Decisions for one component, made in terms of meaning: cards use container corners, buttons are pill-shaped.',
        rule: 'Only points at semantic tokens.',
        examples: ['card.radius', 'button.shape', 'appBar.background'],
    },
]
const layerById = Object.fromEntries(layers.map(l => [l.id, l])) as Record<TokenLayer, (typeof layers)[number]>

const quickPicks = ['card.radius', 'button.shape', 'appBar.background', 'gameMenu.item.selectedBackground', 'motion.duration.default', 'color.primary']

const counts = computed(() => tokenLayerCounts(family.value, mode.value))
const total = computed(() => counts.value.primitive + counts.value.semantic + counts.value.component)
const catalog = computed(() => tokenCatalog(family.value, mode.value))

const selected = ref('card.radius')
const pickerItems = computed(() => catalog.value.map(t => ({ title: t.path, value: t.path, layer: layerById[t.layer].title })))

const chain = computed(() => traceToken(selected.value, family.value, mode.value))
const selectedLayer = computed(() => chain.value[0]!.layer)
const usage = computed(() => tokenUsage(selected.value, family.value, mode.value))

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`
const usageText = computed(() => {
    const { components, direct } = usage.value
    if (!components.length) return 'No component token uses it yet.'
    const via = direct.length ? `, through ${plural(direct.length, 'direct reference')}` : ''
    return `${plural(components.length, 'component token')} ${components.length === 1 ? 'depends' : 'depend'} on it${via}. Change it and every one of them follows.`
})

const summary = computed(() =>
    `${chain.value.map(t => t.path).join(', points at ')}, which is ${format(chain.value[chain.value.length - 1]!.value)}.`,
)

// Where the chain ends up: style settings, component defaults, the radius scale and the CSS variable.
const outputs = computed(() => {
    const out: { code: string; label: string }[] = []
    for (const step of chain.value) {
        const o = tokenOutput(step)
        if (o.sass) out.push({ code: `$${o.sass}`, label: `Style setting, from ${step.path} (styles/settings.scss)` })
        if (o.default) out.push({ code: `${o.default.component} ${o.default.prop}`, label: `Component default, from ${step.path} (plugins/defaults.ts)` })
        if (o.rounded) out.push({ code: o.rounded === 'default' ? 'rounded' : `rounded-${o.rounded}`, label: `Step of the radius scale, from ${step.path}` })
    }
    const line = cssLines.get(tokenCssVar(chain.value[0]!.path))
    if (line) out.push({ code: line, label: 'CSS variable (styles/tokens.css)' })
    return out
})

// "--ds-name: value;" lines from the generated file, so what's shown is exactly what ships.
const cssLines = new Map(
    [...tokensCss.matchAll(/^\s*(--ds-[\w-]+):\s*(.+);$/gm)].map(m => [m[1]!, `${m[1]}: ${m[2]}`]),
)

// What the last theme switch changed, for the selected chain and overall.
const rewired = shallowRef(new Map<string, string>())
const lastSwitch = ref<{ from: string; to: string; semantic: number }>()

watch([family, mode], ([toFamily, toMode], [fromFamily, fromMode]) => {
    const from: [Family, ThemeMode] = [fromFamily as Family, fromMode as ThemeMode]
    const to: [Family, ThemeMode] = [toFamily as Family, toMode as ThemeMode]
    const changes = semanticChanges(from, to)
    rewired.value = new Map(changes.filter(c => chain.value.some(t => t.path === c.path)).map(c => [c.path, c.from]))
    lastSwitch.value = { from: themeLabel(from), to: themeLabel(to), semantic: changes.length }
})

watch(selected, () => {
    rewired.value = new Map()
})

const themeLabel = ([f, m]: [Family, ThemeMode]) => `${themeFamilies[f].label} ${m}`

async function trace(path: string, scroll = false) {
    selected.value = path
    if (scroll) {
        await nextTick()
        document.getElementById('tracer')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

// Table of every token in one layer.
const tableLayer = ref<TokenLayer>('component')
const search = ref<string | null>('')
const headers = [
    { title: 'Token', key: 'path' },
    { title: 'Points at', key: 'written' },
    { title: 'Value', key: 'resolved' },
    { title: 'CSS variable', key: 'cssVar', sortable: false },
]
const tableRows = computed(() =>
    catalog.value
        .filter(t => t.layer === tableLayer.value)
        .map(t => ({
            path: t.path,
            written: referenceOf(t.value) ?? format(t.value),
            resolved: format(t.resolved),
            cssVar: tokenCssVar(t.path),
        })),
)

function format(value: unknown): string {
    if (Array.isArray(value)) {
        return value.every(v => typeof v === 'number') ? `cubic-bezier(${value.join(', ')})` : value.join(', ')
    }
    return String(value)
}

const isColor = (value: unknown) => typeof value === 'string' && /^#[0-9a-f]{3,8}$/i.test(value)
</script>

<style scoped>
.intro {
    max-width: 720px;
}

.anchor {
    scroll-margin-top: 80px;
}

.layers {
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
}

@media (min-width: 960px) {
    .layers {
        grid-template-columns: repeat(3, 1fr);
        gap: 40px;
    }
}

.layer-wrap {
    position: relative;
}

.layer--themed {
    border-color: rgb(var(--v-theme-primary)) !important;
    border-width: 2px !important;
}

.arrow {
    display: none;
}

@media (min-width: 960px) {
    .arrow {
        display: block;
        position: absolute;
        right: -32px;
        top: 50%;
        transform: translateY(-50%);
    }
}

.examples,
.plain {
    list-style: none;
    padding: 0;
}

.examples li + li {
    margin-top: 4px;
}

.example {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
}

.example:hover code,
.example:focus-visible code {
    text-decoration: underline;
}

.example:focus-visible {
    outline: 2px solid rgb(var(--v-theme-primary));
    outline-offset: 2px;
    border-radius: 4px;
}

.picker {
    flex: 1 1 280px;
    max-width: 420px;
}

.theme-select {
    flex: 0 1 200px;
}

.filter {
    flex: 0 1 280px;
}

/* Scrolls sideways on phones instead of getting cut off. */
.layer-toggle {
    max-width: 100%;
    overflow-x: auto;
}

.chain {
    list-style: none;
    padding: 0;
    max-width: 720px;
}

.step {
    display: grid;
    grid-template-columns: 112px 1fr;
    gap: 12px;
    align-items: center;
}

.step + .step {
    margin-top: 8px;
}

.step-layer {
    display: flex;
    align-items: center;
    gap: 6px;
}

.step-card {
    transition: border-color var(--ds-motion-duration-default) var(--ds-motion-easing-move),
        box-shadow var(--ds-motion-duration-default) var(--ds-motion-easing-move);
}

.step--rewired .step-card {
    border-color: rgb(var(--v-theme-primary)) !important;
    box-shadow: 0 0 0 1px rgb(var(--v-theme-primary));
}

.swatch {
    display: inline-block;
    width: 18px;
    height: 18px;
    border-radius: 4px;
    flex: none;
}

.info-card {
    flex: 1 1 300px;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}

@media (max-width: 600px) {
    .step {
        grid-template-columns: 1fr;
        gap: 4px;
    }
}
</style>
