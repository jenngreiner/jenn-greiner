<template>
    <div class="ma-4">
        <h1 class="text-h3" tabindex="-1">Credits</h1>
        <p class="text-body-1 text-medium-emphasis mt-2 mb-6">Who made this, and how to reach me.</p>

        <div class="d-flex flex-wrap ga-4">
            <v-card border flat class="card" title="Made by Jenn Greiner"
                text="Designed and built on my own design system: layered tokens, themes and components."></v-card>

            <v-card border flat class="card" title="Find me">
                <v-list density="compact" nav>
                    <v-list-item prepend-icon="mdi-github" title="GitHub" subtitle="github.com/jenngreiner"
                        href="https://github.com/jenngreiner" target="_blank" rel="noopener"></v-list-item>
                    <v-list-item prepend-icon="mdi-npm" title="Design system library" subtitle="on npm"
                        href="https://www.npmjs.com/package/vuetify-design-system" target="_blank"
                        rel="noopener"></v-list-item>
                </v-list>
            </v-card>
        </div>
    </div>
</template>

<style scoped>
.card {
    flex: 1 1 300px;
    max-width: 480px;
}
</style>
