<template>
    <div class="ma-4">
        <h1 class="text-h3" tabindex="-1">Options</h1>
        <p class="text-body-1 text-medium-emphasis mt-2 mb-6">
            Change the look of the whole site. Your choice is remembered.
        </p>
        <DsThemeSwitcher family-width="260" />
    </div>
</template>

<script setup lang="ts">
import { DsThemeSwitcher } from 'vuetify-design-system'
</script>
