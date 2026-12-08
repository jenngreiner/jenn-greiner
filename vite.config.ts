import { defineConfig, searchForWorkspaceRoot } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    // When vuetify-design-system is installed from a local ../ checkout it has
    // its own node_modules; make it use this app's single copy of vue and vuetify.
    dedupe: ['vue', 'vuetify'],
  },
  optimizeDeps: {
    // The design system ships .vue and .ts source; let the Vue plugin compile it
    // instead of pre-bundling it, so a new version (or a local checkout) is
    // picked up without a stale cache.
    exclude: ['vuetify-design-system'],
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
      // Let the dev server serve static files (e.g. font files) from a local
      // ../vuetify-design-system checkout too, when working on both at once.
      allow: [searchForWorkspaceRoot(process.cwd()), '../vuetify-design-system'],
    },
  },
})

