<template>
    <TokenSection id="sources" title="What the design system changes">
        <template #intro>
            Everything above is Vuetify unless it's listed here. These are the only places the design
            system steps in, so it stays easy to upgrade.
        </template>

        <div class="d-flex flex-wrap ga-4">
            <v-card border flat class="card" title="SASS settings" subtitle="styles/settings.scss">
                <v-card-text>
                    <p class="mb-3">Compiled into Vuetify's component styles. Shared by every theme.</p>
                    <div v-for="s in sassSettings" :key="s.name" class="mb-2">
                        <code>${{ s.name }}</code>
                        <div class="text-body-2 text-medium-emphasis">{{ s.value }}</div>
                    </div>
                </v-card-text>
            </v-card>

            <v-card border flat class="card" title="Component defaults" subtitle="plugins/options.ts">
                <v-card-text>
                    <p class="mb-3">Props every instance gets unless it sets its own.</p>
                    <div v-for="[component, props] in defaults" :key="component" class="mb-2">
                        <code>{{ component }}</code>
                        <div v-for="(value, prop) in props" :key="prop" class="text-body-2 text-medium-emphasis">
                            {{ prop }}: {{ JSON.stringify(value) }}
                        </div>
                    </div>
                </v-card-text>
            </v-card>

            <v-card border flat class="card" title="Theme rules" subtitle="theme/makeTheme.ts">
                <v-card-text>
                    <p class="mb-3">How each theme is generated from a few seed colors.</p>
                    <ul class="rules text-body-2">
                        <li>{{ familyCount * 2 }} themes: {{ familyCount }} families, each in light and dark.</li>
                        <li>Every color gets an <code>on-*</code> text color of at least {{ MIN_TEXT_CONTRAST }}:1
                            (WCAG AA).</li>
                        <li>Surfaces are tinted from the theme's own neutrals.</li>
                        <li><code>{{ DEFAULT_VARIATION_COLORS.join(', ') }}</code> get two lighter and two darker
                            variations.</li>
                        <li>The theme builder also checks primary against the background for 3:1 (WCAG UI
                            contrast).</li>
                    </ul>
                </v-card-text>
            </v-card>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import {
    DEFAULT_VARIATION_COLORS,
    designSystemOptions,
    MIN_TEXT_CONTRAST,
    themeFamilies,
} from 'vuetify-design-system'
import settingsScss from 'vuetify-design-system/styles/settings.scss?raw'
import TokenSection from './TokenSection.vue'

// Pull "$name: value" pairs out of the settings file so this list can't drift from it.
const sassSettings = [...settingsScss.matchAll(/^\s*\$([\w-]+):\s*(.+?),?\s*$/gm)].map(m => ({
    name: m[1]!,
    value: m[2]!.replace(/,$/, ''),
}))

const defaults = Object.entries(designSystemOptions.defaults ?? {}) as [string, Record<string, unknown>][]

const familyCount = Object.keys(themeFamilies).length
</script>

<style scoped>
.card {
    flex: 1 1 280px;
}

.rules {
    padding-left: 1.25rem;
}

.rules li + li {
    margin-top: 6px;
}
</style>
