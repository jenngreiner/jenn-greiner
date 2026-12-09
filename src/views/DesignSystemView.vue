<template>
    <header class="ma-4">
        <h1 class="text-h3" tabindex="-1">Field Guide</h1>
        <p class="text-body-1 text-medium-emphasis mt-2 intro">
            Every piece this site is built from: how the design tokens are layered, the values the design
            system sets, and the framework defaults it keeps. Values are read from the live theme and measured
            from rendered components, so they always match what you see.
        </p>
        <nav aria-label="On this page" class="d-flex flex-wrap ga-2 mt-4">
            <v-chip v-for="s in sections" :key="s.id" :to="{ hash: `#${s.id}` }" variant="tonal" size="small"
                :prepend-icon="s.icon">{{ s.title }}</v-chip>
        </nav>
    </header>

    <ArchitectureSection />
    <v-divider class="mx-4 my-8"></v-divider>
    <div id="colors" class="anchor">
        <SiteThemeColors />
    </div>
    <ColorTokenTable class="mt-8" />
    <v-divider class="mx-4 my-8"></v-divider>
    <TypographyTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <SpacingTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <ShapeTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <ElevationTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <OpacityTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <BreakpointTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <IconTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <MotionTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <ThemeVariableTokens />
    <v-divider class="mx-4 my-8"></v-divider>
    <SourceTokens />

    <v-divider class="mx-4 my-8"></v-divider>

    <h2 id="components" class="text-h4 ma-4 mb-0 anchor">Components</h2>

    <!-- ALERTS -->
    <ComponentEditor>
        <template #html>
            <v-alert :type="alertType" :title="alertTitle"
                :text="alertDescription"></v-alert>
        </template>
        <template #sidebarOptions>
            <v-radio-group v-model="alertType">
                <v-radio v-for="item in alertTypeOptions" :key="item" :value="item"
                    :label="item"></v-radio>
            </v-radio-group>
        </template>
    </ComponentEditor>

    <!-- Buttons -->
    <ComponentEditor>
        <template #html>
            <v-btn :color="buttonColor">Button</v-btn>
        </template>
        <template #sidebarOptions>
            <v-radio-group v-model="buttonColor">
                <v-radio v-for="item in buttonColorOptions" :key="item" :value="item.toLowerCase()"
                    :label="item"></v-radio>
            </v-radio-group>
        </template>
    </ComponentEditor>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import ComponentEditor from '../components/ComponentEditor.vue';
import ArchitectureSection from '../components/tokens/ArchitectureSection.vue';
import SiteThemeColors from '../components/SiteThemeColors.vue';
import BreakpointTokens from '../components/tokens/BreakpointTokens.vue';
import ColorTokenTable from '../components/tokens/ColorTokenTable.vue';
import ElevationTokens from '../components/tokens/ElevationTokens.vue';
import IconTokens from '../components/tokens/IconTokens.vue';
import MotionTokens from '../components/tokens/MotionTokens.vue';
import OpacityTokens from '../components/tokens/OpacityTokens.vue';
import ShapeTokens from '../components/tokens/ShapeTokens.vue';
import SourceTokens from '../components/tokens/SourceTokens.vue';
import SpacingTokens from '../components/tokens/SpacingTokens.vue';
import ThemeVariableTokens from '../components/tokens/ThemeVariableTokens.vue';
import TypographyTokens from '../components/tokens/TypographyTokens.vue';

// Contents for the chips at the top of the page.
const sections = [
    { id: 'architecture', title: 'Architecture', icon: 'mdi-family-tree' },
    { id: 'colors', title: 'Colors', icon: 'mdi-palette-outline' },
    { id: 'typography', title: 'Typography', icon: 'mdi-format-font' },
    { id: 'spacing', title: 'Spacing', icon: 'mdi-arrow-expand-horizontal' },
    { id: 'shape', title: 'Shape', icon: 'mdi-shape-outline' },
    { id: 'elevation', title: 'Elevation', icon: 'mdi-layers-outline' },
    { id: 'opacity', title: 'States', icon: 'mdi-circle-opacity' },
    { id: 'breakpoints', title: 'Breakpoints', icon: 'mdi-monitor-cellphone' },
    { id: 'icons', title: 'Icons', icon: 'mdi-emoticon-outline' },
    { id: 'motion', title: 'Motion', icon: 'mdi-motion-play-outline' },
    { id: 'theme-variables', title: 'Variables', icon: 'mdi-variable' },
    { id: 'sources', title: 'Overrides', icon: 'mdi-source-branch' },
    { id: 'components', title: 'Components', icon: 'mdi-puzzle-outline' },
]

// ALERTS
type AlertType = 'info' | 'warning' | 'success' | 'error'

const alertType = ref<AlertType>('info');
const alertDescription = ref("Info alerts are used to bring important messages, such as instructions or definitions, to the user's attention.")
const alertTypeOptions: AlertType[] = ['info', 'warning', 'success', 'error']
const alertTitle = computed(() => `${alertType.value[0]!.toUpperCase()}${alertType.value.slice(1)} alert title`)

watch(alertType, (newType) => {
    switch (newType) {
        case 'info':
            alertDescription.value = "Info alerts are used to bring important messages, such as instructions or definitions, to the user's attention."
            break;
        case 'warning':
            alertDescription.value = "Warning alerts are used to inform the user of possible dangerous or time-sensitive issues."
            break;
        case 'success':
            alertDescription.value = "Success alerts are used to display validation information to the user."
            break;
        case 'error':
            alertDescription.value = "Error alerts are used to inform the user of unsuccessful or unsupported behavior in the application."
            break;
        default:
            break;
    }
})

// BUTTONS
const buttonColor = ref('primary');
const buttonColorOptions = ['primary', 'accent', 'dark', 'light']

</script>

<style scoped>
.intro {
    max-width: 720px;
}

.anchor {
    scroll-margin-top: 80px;
}
</style>
