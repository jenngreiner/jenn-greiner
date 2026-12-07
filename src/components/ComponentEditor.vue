<template>
    <v-row class="d-flex justify-center ma-4">
        <v-card class=" flex-grow-1">
            <slot name="tabOptions"></slot>
            <v-row class="mt-1 mb-2">
                <v-col :cols="centered ? 12 : 8">
                    <div id="component-container" class="d-flex justify-center align-center pa-2">
                        <slot name="html"></slot>
                    </div>
                </v-col>
                <v-col>
                    <slot name="sidebarOptions"></slot>
                </v-col>
            </v-row>
        </v-card>
    </v-row>
</template>

<script lang="ts" setup>
defineProps({
    centered: {
        type: Boolean,
        default: false
    }
})
</script>