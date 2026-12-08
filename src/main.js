import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'
import { primeVueOptions } from './app/plugins/primevue'
import 'primeicons/primeicons.css'
import './style.css'
import App from './App.vue'
import router from './app/router'
import i18n from './app/plugins/i18n'
import { pinia } from './app/pinia'

createApp(App).use(pinia).use(PrimeVue, primeVueOptions).use(ConfirmationService).use(ToastService).use(router).use(i18n).mount('#app')
