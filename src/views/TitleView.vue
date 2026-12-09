<template>
    <div class="title-screen d-flex flex-column justify-center pa-6 pa-sm-10">
        <p class="kicker text-primary mb-4">Portfolio · Design systems</p>
        <h1 class="name mb-4">
            <!-- The explicit space keeps the accessible name "Jenn Greiner", not "JennGreiner". -->
            <span class="d-block">Jenn</span>{{ ' ' }}<span class="d-block text-primary">Greiner</span>
        </h1>
        <p class="tagline text-body-1 text-medium-emphasis mb-8">
            Design systems, theming and games. One set of tokens, ready for any interface.
        </p>

        <DsGameMenu ref="menu" v-model:selected="selected" :items="menuItems" class="menu" />

        <DsControlLegend class="mt-8 d-none d-md-flex" />
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { DsControlLegend, DsGameMenu } from 'vuetify-design-system'
import { menuItems, returnTo } from '../menu'

const menu = ref<InstanceType<typeof DsGameMenu>>()
const selected = ref(0)

// Coming back from a page: select and focus the item that opened it.
onMounted(() => {
    const index = menuItems.findIndex(item => item.to === returnTo.value)
    returnTo.value = undefined
    if (index >= 0) menu.value?.focusItem(index)
})
</script>

<style scoped>
.title-screen {
    min-height: 100vh;
    min-height: 100dvh;
    max-width: 640px;
}

.kicker {
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.name {
    font-size: clamp(3.5rem, 12vw, 5.5rem);
    line-height: 0.92;
    font-weight: 900;
    letter-spacing: -0.04em;
}

.tagline {
    max-width: 420px;
}

.menu {
    max-width: 440px;
}
</style>
