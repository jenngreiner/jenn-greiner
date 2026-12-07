<template>
    <TokenSection id="theme-variables" title="Theme variables">
        <template #intro>
            The non-color settings each theme carries. Vuetify turns every one into a CSS variable on the
            page, so plain CSS can use them too. Values shown are for the {{ isDark ? 'dark' : 'light' }}
            theme you're viewing.
        </template>
        <template #source>
            Vuetify's default theme variables, read live from <code>theme.current.variables</code>. Not
            overridden.
        </template>

        <v-table density="compact" class="border rounded-lg">
            <thead>
                <tr>
                    <th scope="col">Variable</th>
                    <th scope="col">Value</th>
                    <th scope="col" class="d-none d-sm-table-cell">CSS variable</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="[name, value] in rows" :key="name">
                    <td><code>{{ name }}</code></td>
                    <td>
                        <span class="d-flex align-center ga-2">
                            <span v-if="isColor(value)" class="chip border rounded" :style="{ background: value }"></span>
                            <code>{{ value }}</code>
                        </span>
                    </td>
                    <td class="d-none d-sm-table-cell"><code>--v-{{ name }}</code></td>
                </tr>
            </tbody>
        </v-table>
    </TokenSection>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import TokenSection from './TokenSection.vue'

const theme = useTheme()
const isDark = computed(() => theme.current.value.dark)
const rows = computed(() => Object.entries(theme.current.value.variables).map(([k, v]) => [k, String(v)] as const))

const isColor = (value: string) => value.startsWith('#')
</script>

<style scoped>
.chip {
    display: inline-block;
    width: 16px;
    height: 16px;
}
</style>
