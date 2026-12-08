<script setup>
import { reactive, ref } from 'vue'
import AppLayout from '../layouts/AppLayout.vue'
import { useAuthStore } from '../stores/auth'
import Password from 'primevue/password'
import Button from 'primevue/button'
import { useConfirmAction } from '../shared/composables/useConfirmAction'
import { useNotification } from '../shared/composables/useNotification'
const auth = useAuthStore(); const { ask } = useConfirmAction(); const notify = useNotification(); const form = reactive({ current_password: '', password: '', password_confirmation: '' }); const message = ref(''); const error = ref(''); const saving = ref(false)
async function changePassword() {
  message.value = ''; error.value = ''
  if (!form.current_password || !form.password || !form.password_confirmation) { error.value = 'validation.required'; return }
  if (!await ask({ message: 'feedback.confirm.changePassword', icon: 'pi pi-key' })) return
  saving.value = true
  try { await auth.changePassword(form); Object.keys(form).forEach((key) => { form[key] = '' }); message.value = 'profile.passwordChanged'; notify.success('feedback.notifications.passwordChanged') } catch (e) { error.value = e?.response?.status === 422 ? 'errors.validation' : 'errors.server'; notify.error(error.value) } finally { saving.value = false }
}
</script>
<template><AppLayout><div class="page-heading"><div><p class="eyebrow">{{ $t('nav.profile') }}</p><h1>{{ $t('profile.title') }}</h1></div></div><div class="profile-grid"><section class="panel"><h2>{{ $t('profile.account') }}</h2><dl class="details"><dt>{{ $t('users.name') }}</dt><dd>{{ auth.user?.name }}</dd><dt>{{ $t('users.email') }}</dt><dd>{{ auth.user?.email }}</dd><dt>{{ $t('users.department') }}</dt><dd>{{ auth.user?.department?.name || $t('common.global') }}</dd><dt>{{ $t('users.roles') }}</dt><dd><span v-for="role in auth.roles" :key="`${role.id}-${role.department_id}`" class="pill">{{ role.name }}</span></dd></dl></section><section class="panel"><h2>{{ $t('profile.changePassword') }}</h2><div v-if="message" class="alert alert-success">{{ $t(message) }}</div><div v-if="error" class="alert alert-error">{{ $t(error) }}</div><form class="form-stack" @submit.prevent="changePassword"><label>{{ $t('profile.currentPassword') }}</label><Password v-model="form.current_password" :feedback="false" toggle-mask /><label>{{ $t('profile.newPassword') }}</label><Password v-model="form.password" :feedback="true" toggle-mask /><label>{{ $t('profile.confirmPassword') }}</label><Password v-model="form.password_confirmation" :feedback="false" toggle-mask /><Button type="submit" :label="$t('profile.updatePassword')" :loading="saving" /></form></section></div></AppLayout></template>
