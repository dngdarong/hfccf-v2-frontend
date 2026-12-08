<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import LanguageSwitcher from '../shared/components/LanguageSwitcher.vue'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import LoginBrandPanel from '../core/auth/components/LoginBrandPanel.vue'
const auth = useAuthStore(); const router = useRouter(); const route = useRoute(); const form = reactive({ email: '', password: '' }); const errorKey = ref('')
async function submit() { errorKey.value = ''; if (!form.email || !form.password) { errorKey.value = 'validation.required'; return } try { await auth.login(form); const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/dashboard'; router.replace(redirect) } catch (error) { errorKey.value = error?.response?.status === 429 ? 'errors.rateLimited' : error?.response?.status === 422 ? 'errors.validation' : 'errors.invalidCredentials' } }
</script>
<template><main class="auth-page"><div class="login-layout"><LoginBrandPanel /><section class="login-card" aria-labelledby="login-title"><div class="login-top"><div><h1 id="login-title">{{ $t('auth.loginTitle') }}</h1></div><LanguageSwitcher /></div><p class="muted">{{ $t('auth.loginSubtitle') }}</p><div v-if="auth.error || errorKey" class="alert alert-error">{{ $t(errorKey || 'errors.server') }}</div><form class="form-stack" @submit.prevent="submit"><label for="email">{{ $t('auth.email') }}</label><InputText id="email" v-model.trim="form.email" type="email" autocomplete="username" :placeholder="$t('auth.emailPlaceholder')" /><label for="password">{{ $t('auth.password') }}</label><Password input-id="password" v-model="form.password" :feedback="false" toggle-mask autocomplete="current-password" /><div v-if="errorKey === 'validation.required'" class="field-error">{{ $t(errorKey) }}</div><Button type="submit" :label="$t('auth.login')" :loading="auth.loading" class="full-button" /></form></section></div></main></template>
