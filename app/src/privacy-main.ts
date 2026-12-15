import './assets/styles/fonts.css'
import './assets/styles/main.css'

import { createApp } from 'vue'
import PrivacyApp from './PrivacyApp.vue'
import { initLocale } from './composables/useLocale'
import { initTheme } from './composables/useTheme'

initTheme()
initLocale()

createApp(PrivacyApp).mount('#app')
