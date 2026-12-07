import { createApp } from 'vue'
import 'vuetify/styles'
import 'vuetify-design-system/styles/fonts.css'
import App from './App.vue'
import { createDesignSystem } from "vuetify-design-system"
import '@mdi/font/css/materialdesignicons.css'
import router from './routes/router'

createApp(App).use(createDesignSystem()).use(router).mount('#app')
