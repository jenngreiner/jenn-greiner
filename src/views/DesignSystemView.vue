<template>
    <p class="text-body-2 text-medium-emphasis ma-4">
        Showing <strong>{{ label }}</strong> in {{ mode }} mode. Change the theme from the app bar;
        the whole site uses it.
    </p>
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
import { useThemePreference } from 'vuetify-design-system'

const { label, mode } = useThemePreference()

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
