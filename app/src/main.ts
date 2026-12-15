import './assets/styles/fonts.css'
import './assets/styles/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { initLocale } from './composables/useLocale'
import { initTheme } from './composables/useTheme'

initTheme()
initLocale()

createApp(App).mount('#app')
