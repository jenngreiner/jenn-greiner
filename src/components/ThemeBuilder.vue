<template>
    <section class="ma-4" aria-labelledby="theme-builder-title">
        <div class="d-flex flex-wrap align-end justify-space-between ga-4 mb-4">
            <div>
                <h2 id="theme-builder-title" class="text-h4">Theme builder</h2>
                <p class="text-body-1 text-medium-emphasis mt-1 intro">
                    Pick one color. The builder derives a light and a dark palette from it, with tinted
                    surfaces, lighter and darker variations, and a readable text color for every color.
                </p>
            </div>
            <div class="d-flex flex-wrap ga-2">
                <v-btn variant="tonal" prepend-icon="mdi-dice-5-outline" @click="randomize">Surprise me</v-btn>
                <v-btn variant="tonal" prepend-icon="mdi-link-variant" @click="copyLink">Copy link</v-btn>
            </div>
        </div>

        <v-row>
            <!-- Controls -->
            <v-col cols="12" md="4" xl="3">
                <v-card border variant="flat" class="pa-4 d-flex flex-column ga-5">
                    <v-text-field v-model="name" label="Theme name" variant="outlined" density="comfortable"
                        hide-details></v-text-field>

                    <div>
                        <div class="text-subtitle-2 mb-2">Primary</div>
                        <v-color-picker v-model="primary" mode="hex" :modes="['hex']" elevation="0" width="100%"
                            :canvas-height="140" show-swatches :swatches="starterSwatches"
                            swatches-max-height="56"></v-color-picker>
                    </div>

                    <v-alert v-if="primaryCheck.weak" type="warning" variant="tonal" density="compact">
                        Primary is {{ primaryCheck.ratio }}:1 on the light background. Outlined buttons, links and
                        focus rings need {{ MIN_UI_CONTRAST }}:1.
                        <div class="mt-2">
                            <v-btn size="small" variant="flat" color="warning" @click="primary = primaryCheck.fixed">
                                Darken to {{ primaryCheck.fixed }}
                            </v-btn>
                        </div>
                    </v-alert>

                    <div>
                        <div class="text-subtitle-2 mb-1">Accent</div>
                        <!-- Chips render as spans by default; make them buttons that announce their state. -->
                        <v-chip-group v-model="accentMode" mandatory column role="group"
                            aria-label="How to pick the accent">
                            <v-chip v-for="option in accentOptions" :key="option.value" :value="option.value"
                                tag="button" type="button" :aria-pressed="accentMode === option.value" filter
                                variant="outlined">
                                {{ option.title }}
                            </v-chip>
                        </v-chip-group>
                        <v-expand-transition>
                            <div v-if="accentMode === 'custom'" class="mt-2">
                                <v-color-picker v-model="customAccent" mode="hex" :modes="['hex']" elevation="0"
                                    width="100%" :canvas-height="100"></v-color-picker>
                            </div>
                        </v-expand-transition>
                    </div>
                </v-card>
            </v-col>

            <!-- Light and dark previews -->
            <v-col cols="12" md="8" xl="9">
                <v-row>
                    <v-col v-for="preview in previews" :key="preview.mode" cols="12" xl="6">
                        <v-theme-provider :theme="preview.themeName" with-background
                            class="preview rounded-xl pa-5 h-100 d-flex flex-column ga-4">
                            <div class="d-flex align-center justify-space-between ga-2 flex-wrap">
                                <h3 class="text-h6">{{ name || 'Untitled' }} · {{ preview.label }}</h3>
                                <v-chip color="success" variant="tonal" size="small" prepend-icon="mdi-check-circle">
                                    {{ preview.passing }} of {{ preview.total }} text pairs pass AA
                                </v-chip>
                            </div>

                            <div class="d-flex flex-wrap ga-2">
                                <v-sheet v-for="color in paletteColors" :key="color" :color="color" border
                                    rounded="lg" class="swatch pa-2 d-flex flex-column justify-space-between">
                                    <div class="text-caption font-weight-bold">{{ color }}</div>
                                    <div class="text-caption">{{ preview.colors[color] }}</div>
                                    <DsContrastBadge :color="color" size="x-small" class="align-self-start" />
                                </v-sheet>
                            </div>

                            <div v-for="row in variationRows" :key="row.name" class="d-flex ramp"
                                :aria-label="`${row.name} variations`" role="img">
                                <v-sheet v-for="color in row.colors" :key="color" :color="color"
                                    class="flex-1-1 d-flex align-center justify-center text-caption"
                                    :title="color">{{ row.short(color) }}</v-sheet>
                            </div>

                            <v-card border variant="flat">
                                <v-card-item title="Hunt Duck" subtitle="VR game">
                                    <template #append>
                                        <v-chip color="accent" variant="flat" size="small">New</v-chip>
                                    </template>
                                </v-card-item>
                                <v-card-text>
                                    A sample card in this theme: surfaces, text, chips and buttons all come from the
                                    palette.
                                </v-card-text>
                                <v-card-actions class="flex-wrap ga-2 px-4 pb-4">
                                    <v-btn color="primary" variant="flat">Play</v-btn>
                                    <v-btn color="accent" variant="flat">Details</v-btn>
                                    <v-btn color="primary" variant="outlined">Share</v-btn>
                                </v-card-actions>
                            </v-card>

                            <v-alert type="info" variant="tonal" density="compact"
                                text="Status colors stay the same in every theme, so they always mean the same thing."></v-alert>

                            <div class="d-flex flex-wrap align-center ga-4">
                                <v-text-field label="Email" variant="outlined" density="compact" hide-details
                                    class="field"></v-text-field>
                                <v-switch :model-value="true" color="primary" inset hide-details
                                    label="Notifications"></v-switch>
                            </div>

                            <div class="d-flex flex-wrap align-center ga-2 text-body-2">
                                Primary on background
                                <v-chip size="x-small" variant="flat" :color="preview.ui.passes ? 'success' : 'error'"
                                    :prepend-icon="preview.ui.passes ? 'mdi-check-circle' : 'mdi-close-circle'">
                                    {{ preview.ui.ratio }}:1 {{ preview.ui.passes ? 'passes' : 'too low' }}
                                </v-chip>
                                <span class="text-medium-emphasis">Buttons, links and focus rings need {{
                                    MIN_UI_CONTRAST }}:1.</span>
                            </div>
                        </v-theme-provider>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>

        <!-- Export -->
        <v-card border variant="flat" class="mt-4">
            <v-card-item title="Use this theme"
                subtitle="Paste it into themeFamilies in vuetify-design-system/theme/tokens.ts. makeTheme() builds the rest, and it shows up in the theme switcher.">
                <template #append>
                    <v-btn :prepend-icon="copied ? 'mdi-check' : 'mdi-content-copy'" variant="tonal"
                        @click="copyCode">
                        {{ copied ? 'Copied' : 'Copy' }}
                    </v-btn>
                </template>
            </v-card-item>
            <pre class="code ma-4 mt-0 pa-4 rounded-lg"><code>{{ code }}</code></pre>
        </v-card>

        <v-snackbar v-model="snackbar" :timeout="2500">{{ snackbarText }}</v-snackbar>
    </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'
import {
    accentStrategies,
    contrastRatio,
    deriveThemeFamily,
    fitPrimaryContrast,
    hslToHex,
    makeTheme,
    MIN_TEXT_CONTRAST,
    MIN_UI_CONTRAST,
    themeFamilies,
    themeFamilyCode,
    type AccentStrategy,
    type ThemeMode,
} from 'vuetify-design-system'

type AccentMode = AccentStrategy | 'custom'

const route = useRoute()
const router = useRouter()
const theme = useTheme()

const isHex = (v: unknown): v is string => typeof v === 'string' && /^#?[0-9a-f]{6}$/i.test(v)
const asHex = (v: string) => (v.startsWith('#') ? v : `#${v}`).toUpperCase()
const queryString = (key: string) => {
    const v = route.query[key]
    return typeof v === 'string' ? v : undefined
}

// Start from the link's query string if there is one, so shared links reopen the same theme.
const name = ref(queryString('name') ?? 'Ocean')
const primary = ref(isHex(queryString('primary')) ? asHex(queryString('primary')!) : '#1F6F8B')
const customAccent = ref(isHex(queryString('accent')) ? asHex(queryString('accent')!) : '#DC8061')
const accentOptions: { value: AccentMode; title: string }[] = [
    ...accentStrategies.map(s => ({ value: s.value, title: s.title })),
    { value: 'custom', title: 'Custom' },
]
const startMode = queryString('accentMode') as AccentMode | undefined
const accentMode = ref<AccentMode>(
    startMode && accentOptions.some(o => o.value === startMode)
        ? startMode
        : isHex(queryString('accent')) ? 'custom' : 'complementary')

// The color picker can hand back 8-digit hex with alpha; keep it to 6.
const primaryHex = computed(() => primary.value.slice(0, 7).toUpperCase())
const accentHex = computed(() => customAccent.value.slice(0, 7).toUpperCase())

const family = computed(() => deriveThemeFamily(name.value.trim() || 'Untitled', {
    primary: primaryHex.value,
    ...(accentMode.value === 'custom'
        ? { accent: accentHex.value }
        : { accentStrategy: accentMode.value }),
}))

// The existing families' primaries, as a starting point in the color picker.
// v-color-picker treats each inner array as a column, so one color per column = one row.
const starterSwatches = Object.values(themeFamilies).map(f => [f.light.primary])

// Register the two generated themes with Vuetify so v-theme-provider can use them.
// Runtime themes need a full definition, so lay ours over the site's base theme.
const themeNames: Record<ThemeMode, string> = { light: 'dsBuilderLight', dark: 'dsBuilderDark' }
const generated = computed(() => ({
    light: makeTheme(family.value.light, 'light'),
    dark: makeTheme(family.value.dark, 'dark'),
}))
watchEffect(() => {
    for (const mode of ['light', 'dark'] as const) {
        const base = theme.themes.value[mode]!
        theme.themes.value[themeNames[mode]] = {
            ...base,
            dark: mode === 'dark',
            // makeTheme() fills in every color it lists, so none of these are undefined.
            colors: { ...base.colors, ...(generated.value[mode].colors as Record<string, string>) },
        }
    }
})
onBeforeUnmount(() => {
    delete theme.themes.value[themeNames.light]
    delete theme.themes.value[themeNames.dark]
})

const paletteColors = ['primary', 'accent', 'light', 'dark', 'background', 'surface']
const ramp = (c: string) => [`${c}-lighten-2`, `${c}-lighten-1`, c, `${c}-darken-1`, `${c}-darken-2`]
const shortName = (c: string) => c.replace(/^(primary|accent)-?/, '').replace('lighten-', 'L').replace('darken-', 'D') || c
const variationRows = ['primary', 'accent'].map(c => ({ name: c, colors: ramp(c), short: shortName }))

const previews = computed(() => (['light', 'dark'] as const).map(mode => {
    const colors = generated.value[mode].colors as Record<string, string>
    const ratios = Object.keys(colors)
        .filter(k => !k.startsWith('on-') && colors[`on-${k}`])
        .map(k => contrastRatio(colors[k]!, colors[`on-${k}`]!))
    return {
        mode,
        label: mode === 'light' ? 'Light' : 'Dark',
        themeName: themeNames[mode],
        colors,
        total: ratios.length,
        passing: ratios.filter(r => r >= MIN_TEXT_CONTRAST).length,
        ui: uiContrast(family.value[mode].primary, family.value[mode].background),
    }
}))

// Primary is also used for non-text UI on the background, which needs 3:1.
// Shown rounded down, so 2.98 doesn't read as a passing 3.0.
function uiContrast(color: string, background: string) {
    const ratio = contrastRatio(color, background)
    return { passes: ratio >= MIN_UI_CONTRAST, ratio: (Math.floor(ratio * 10) / 10).toFixed(1) }
}

// The light primary is the picked color itself, so that's the one that can fall short.
const primaryCheck = computed(() => {
    const { passes, ratio } = uiContrast(family.value.light.primary, family.value.light.background)
    return { weak: !passes, ratio, fixed: fitPrimaryContrast(family.value.light.primary) }
})

const code = computed(() => themeFamilyCode(family.value))

function randomize() {
    const hue = Math.random() * 360
    // Any hue, mid saturation and lightness; then make sure it works for UI on the background.
    primary.value = fitPrimaryContrast(hslToHex([hue, 45 + Math.random() * 30, 32 + Math.random() * 16]))
}

// Keep the URL in step (debounced), so the page can be shared or refreshed.
let urlTimer: ReturnType<typeof setTimeout> | undefined
watch([name, primaryHex, accentHex, accentMode], () => {
    clearTimeout(urlTimer)
    urlTimer = setTimeout(() => {
        router.replace({
            query: {
                name: name.value || undefined,
                primary: primaryHex.value.slice(1),
                accentMode: accentMode.value,
                accent: accentMode.value === 'custom' ? accentHex.value.slice(1) : undefined,
            },
        })
    }, 300)
})
onBeforeUnmount(() => clearTimeout(urlTimer))

const snackbar = ref(false)
const snackbarText = ref('')
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(copiedTimer))

async function copy(text: string, message: string) {
    try {
        await navigator.clipboard.writeText(text)
        snackbarText.value = message
        return true
    } catch {
        snackbarText.value = 'Couldn’t copy. Select the text and copy it instead.'
        return false
    } finally {
        snackbar.value = true
    }
}

async function copyCode() {
    if (await copy(code.value, 'Theme code copied')) {
        copied.value = true
        clearTimeout(copiedTimer)
        copiedTimer = setTimeout(() => { copied.value = false }, 2000)
    }
}

function copyLink() {
    copy(window.location.href, 'Link copied. It opens this exact theme.')
}
</script>

<style scoped>
.intro {
    max-width: 680px;
}

.preview {
    border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.swatch {
    width: 112px;
    min-height: 92px;
    gap: 4px;
}

.ramp {
    height: 36px;
    border-radius: 10px;
    overflow: hidden;
}

.field {
    min-width: 200px;
}

.code {
    background: rgb(var(--v-theme-surface-light));
    color: rgb(var(--v-theme-on-surface-light));
    font-size: 13px;
    line-height: 1.5;
    overflow-x: auto;
}
</style>
