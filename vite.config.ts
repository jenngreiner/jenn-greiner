import { defineConfig, searchForWorkspaceRoot } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    // vuetify-design-system is linked from ../ and has its own node_modules;
    // make it use this app's single copy of vue and vuetify.
    dedupe: ['vue', 'vuetify'],
  },
  plugins: [
    vue(),
    vuetify({
      autoImport: true,
      // Compile Vuetify's styles with the design system's font, corner
      // radius and button settings.
      styles: { configFile: 'node_modules/vuetify-design-system/styles/settings.scss' },
    }),
  ],
  server: {
    port: 3000, // Change this to your desired port number
    fs: {
      // Let the dev server serve static files (e.g. font files) from the
      // linked ../vuetify-design-system checkout, not just this app.
      allow: [searchForWorkspaceRoot(process.cwd()), '../vuetify-design-system'],
    },
  },
})

