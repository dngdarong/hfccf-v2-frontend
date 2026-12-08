<script setup>
import { ref } from 'vue'
import AppLayout from '../layouts/AppLayout.vue'
import { getApiHealth } from '../shared/services/api'
import DashboardBanner from '../core/dashboard/components/DashboardBanner.vue'
const health = ref('not_checked')
async function checkHealth() { health.value = 'checking'; try { await getApiHealth(); health.value = 'ok' } catch { health.value = 'unavailable' } }
</script>
<template><AppLayout><div class="page-heading"><div><h1>{{ $t('dashboard.title') }}</h1><p class="muted">{{ $t('dashboard.subtitle') }}</p></div></div><DashboardBanner /><div class="dashboard-grid"><section class="stat-card"><span class="stat-icon pi pi-user" /><div><strong>{{ $t('dashboard.account') }}</strong><span>{{ $t('dashboard.accountDescription') }}</span></div></section><section class="stat-card"><span class="stat-icon pi pi-shield" /><div><strong>{{ $t('dashboard.authorization') }}</strong><span>{{ $t('dashboard.authorizationDescription') }}</span></div></section><section class="stat-card"><span class="stat-icon pi pi-server" /><div><strong>{{ $t('dashboard.health') }}</strong><span>{{ $t(`health.${health}`) }}</span></div><button class="text-button" type="button" @click="checkHealth">{{ $t('health.check') }}</button></section></div></AppLayout></template>
