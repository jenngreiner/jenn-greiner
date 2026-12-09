<template>
    <TokenSection id="icons" title="Icons">
        <template #intro>
            Material Design Icons, loaded as a font so any of its thousands of icons work by name
            (<code>icon="mdi-palette"</code>). Icon size follows the named size scale below.
        </template>
        <template #source>
            <code>@mdi/font</code>, the open-source Material Design Icons set. Sizes are the framework's
            defaults, measured here.
        </template>

        <div ref="root" class="d-flex flex-wrap align-end ga-6">
            <div v-for="size in sizes" :key="size" class="d-flex flex-column align-center ga-2">
                <v-icon icon="mdi-palette-outline" :size="size" :data-token="size"></v-icon>
                <code class="text-caption">{{ size }}</code>
                <span class="text-caption text-medium-emphasis">{{ values[size] ?? '…' }}</span>
            </div>
        </div>
    </TokenSection>
</template>

<script setup lang="ts">
import { useMeasuredStyles } from '../../composables/useMeasuredStyles'
import TokenSection from './TokenSection.vue'

const sizes = ['x-small', 'small', 'default', 'large', 'x-large']
const { root, values } = useMeasuredStyles(style => style.fontSize)
</script>
