<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import LanguageSwitcher from '../shared/components/LanguageSwitcher.vue'
import AppLogo from '../shared/components/AppLogo.vue'
import { useConfirmAction } from '../shared/composables/useConfirmAction'
import { useNotification } from '../shared/composables/useNotification'
import { useDepartmentTheme } from '../shared/composables/useDepartmentTheme'
const auth = useAuthStore(); const router = useRouter(); const route = useRoute(); const mobileOpen = ref(false)
const { ask } = useConfirmAction(); const notify = useNotification()
const authorizedDepartmentCode = computed(() => auth.user?.department?.code || null)
const workspaceDepartmentCode = computed(() => route.meta.theme === 'global' ? 'GLOBAL' : route.meta.theme === 'department' ? route.meta.departmentCode || null : null)
const { theme, cssVars } = useDepartmentTheme(workspaceDepartmentCode, authorizedDepartmentCode)
const links = computed(() => [{ to: '/dashboard', label: 'nav.dashboard' }, ...(auth.can('users.read', auth.user?.department?.id ?? null) ? [{ to: '/users', label: 'nav.users' }] : []), { to: '/profile', label: 'nav.profile' }])
const initials = computed(() => auth.user?.name?.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || '?')
async function logout() {
  if (!await ask({ message: 'feedback.confirm.logout', icon: 'pi pi-sign-out' })) return
  try { await auth.logout(); notify.success('feedback.notifications.loggedOut'); await router.push('/login') } catch { notify.error('errors.server') }
}
</script>
<template><div class="app-shell" :data-department="theme.code" :style="cssVars"><aside class="sidebar" :class="{ open: mobileOpen }"><AppLogo compact /><div class="sidebar-profile"><span class="avatar">{{ initials }}</span><div><strong>{{ auth.user?.name }}</strong><small>{{ auth.user?.department?.name || $t('common.global') }}</small></div></div><nav aria-label="Primary navigation"><RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="mobileOpen = false"><i :class="link.to === '/users' ? 'pi pi-users' : link.to === '/profile' ? 'pi pi-user' : 'pi pi-home'" />{{ $t(link.label) }}</RouterLink></nav></aside><div v-if="mobileOpen" class="mobile-backdrop" @click="mobileOpen = false" /><section class="app-content"><header class="topbar"><button class="icon-button mobile-menu" type="button" :aria-label="$t('nav.menu')" @click="mobileOpen = !mobileOpen"><i class="pi pi-bars" /></button><div class="breadcrumbs">{{ $t(route.meta.title || 'app.name') }}</div><div class="topbar-actions"><LanguageSwitcher /><div class="user-chip"><span class="avatar">{{ initials }}</span><span class="user-name">{{ auth.user?.name }}</span></div><button class="text-button" type="button" @click="logout"><i class="pi pi-sign-out" /> {{ $t('auth.logout') }}</button></div></header><main class="page-container"><slot /></main></section></div></template>
