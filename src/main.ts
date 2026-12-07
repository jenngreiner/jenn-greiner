import { createApp } from 'vue'
import 'vuetify/styles' // ✅ required for utility classes & resets
import 'vuetify-design-system/styles/fonts.css'
import './app.scss'
import App from './App.vue'
import { createDesignSystem } from "vuetify-design-system"
import '@mdi/font/css/materialdesignicons.css'
import router from './routes/router'

createApp(App).use(createDesignSystem()).use(router).mount('#app')
