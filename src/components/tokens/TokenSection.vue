<template>
    <section :id="id" class="token-section ma-4" :aria-labelledby="`${id}-title`">
        <h2 :id="`${id}-title`" class="text-h4">{{ title }}</h2>
        <p class="text-body-1 text-medium-emphasis mt-1 intro">
            <slot name="intro"></slot>
        </p>
        <p v-if="$slots.source" class="text-body-2 text-medium-emphasis mt-1 d-flex align-start ga-1">
            <v-icon icon="mdi-source-branch" size="small" class="mt-1"></v-icon>
            <span><slot name="source"></slot></span>
        </p>
        <div class="mt-4">
            <slot></slot>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ id: string; title: string }>()
</script>

<style scoped>
.token-section {
    /* Land below the fixed app bar when jumped to from the contents. */
    scroll-margin-top: 80px;
}

.intro {
    max-width: 720px;
}

:deep(code) {
    font-size: 0.875em;
    padding: 1px 5px;
    border-radius: 4px;
    background: rgb(var(--v-theme-surface-light));
    color: rgb(var(--v-theme-on-surface-light));
}
</style>
