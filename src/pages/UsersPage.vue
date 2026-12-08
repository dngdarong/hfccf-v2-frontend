<script setup>
import { onMounted, reactive, ref } from 'vue'
import AppLayout from '../layouts/AppLayout.vue'
import ApiError from '../shared/components/ApiError.vue'
import { metadataApi, usersApi } from '../shared/services/api'
import { apiError } from '../shared/services/http'
import { useAuthStore } from '../stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Tag from 'primevue/tag'
import { useConfirmAction } from '../shared/composables/useConfirmAction'
import { useNotification } from '../shared/composables/useNotification'

const auth = useAuthStore()
const { ask } = useConfirmAction(); const notify = useNotification()
const rows = ref([]); const meta = ref({ current_page: 1, per_page: 10, total: 0, last_page: 1 }); const departments = ref([]); const roles = ref([]); const loading = ref(false); const error = ref(null); const dialog = ref(false); const editing = ref(null); const saving = ref(false); const formError = ref(null)
const filters = reactive({ search: '', page: 1, per_page: 10 })
const form = reactive({ name: '', email: '', password: '', password_confirmation: '', department_id: '', roles: [] })
let searchTimer
function resetForm() { Object.assign(form, { name: '', email: '', password: '', password_confirmation: '', department_id: auth.user?.department?.id || '', roles: [] }); formError.value = null }
function openCreate() { editing.value = null; resetForm(); dialog.value = true }
async function openEdit(user) { editing.value = user; Object.assign(form, { name: user.name, email: user.email, password: '', password_confirmation: '', department_id: user.department?.id || '', roles: [] }); formError.value = null; dialog.value = true }
async function load() { loading.value = true; error.value = null; try { const result = await usersApi.list(filters); rows.value = result.data || []; meta.value = result.meta || meta.value } catch (e) { error.value = apiError(e) } finally { loading.value = false } }
async function loadMetadata() { try { const [departmentResult, roleResult] = await Promise.all([metadataApi.departments(), metadataApi.roles()]); departments.value = departmentResult.data || []; roles.value = roleResult.data || [] } catch (e) { error.value = apiError(e) } }
function search() { clearTimeout(searchTimer); searchTimer = setTimeout(() => { filters.page = 1; load() }, 350) }
function page(event) { filters.page = event.page + 1; filters.per_page = event.rows; load() }
async function save() {
  const message = editing.value ? (form.roles.length ? 'feedback.confirm.assignRoles' : 'feedback.confirm.updateUser') : 'feedback.confirm.createUser'
  if (!await ask({ message, icon: editing.value ? 'pi pi-save' : 'pi pi-user-plus' })) return
  saving.value = true; formError.value = null
  try {
    if (editing.value) {
      await usersApi.update(editing.value.id, { name: form.name, email: form.email, department_id: Number(form.department_id) || null })
      if (form.roles.length) await usersApi.roles(editing.value.id, form.roles)
      notify.success(form.roles.length ? 'feedback.notifications.rolesUpdated' : 'feedback.notifications.userUpdated')
    } else {
      await usersApi.create({ ...form, department_id: Number(form.department_id) || null, roles: form.roles })
      notify.success('feedback.notifications.userCreated')
    }
    dialog.value = false
    try { await load() } catch { notify.warning('feedback.notifications.refreshFailed') }
  } catch (e) { formError.value = apiError(e); notify.error(e?.response?.status === 403 ? 'errors.forbidden' : e?.response?.status === 422 ? 'errors.validation' : 'errors.server') } finally { saving.value = false }
}
async function changeStatus(user, status) {
  const message = status === 'active' ? 'feedback.confirm.activateUser' : 'feedback.confirm.suspendUser'
  if (!await ask({ message, severity: status === 'active' ? 'primary' : 'danger', icon: status === 'active' ? 'pi pi-check-circle' : 'pi pi-ban' })) return
  try { await usersApi.status(user.id, status); notify[status === 'active' ? 'success' : 'warning'](status === 'active' ? 'feedback.notifications.accountActivated' : 'feedback.notifications.accountSuspended'); try { await load() } catch { notify.warning('feedback.notifications.refreshFailed') } } catch (e) { error.value = apiError(e); notify.error(e?.response?.status === 403 ? 'errors.forbidden' : e?.response?.status === 422 ? 'errors.validation' : 'errors.server') }
}
function toggleRole(role) { const departmentId = role.scope === 'department' ? Number(form.department_id) : null; const index = form.roles.findIndex((item) => item.role_id === role.id && item.department_id === departmentId); if (index >= 0) form.roles.splice(index, 1); else form.roles.push({ role_id: role.id, department_id: departmentId }) }
function selected(role) { const departmentId = role.scope === 'department' ? Number(form.department_id) : null; return form.roles.some((item) => item.role_id === role.id && item.department_id === departmentId) }
onMounted(async () => { await Promise.all([load(), loadMetadata()]) })
</script>
<template><AppLayout><div class="page-heading"><div><p class="eyebrow">{{ $t('nav.users') }}</p><h1>{{ $t('users.title') }}</h1><p class="muted">{{ $t('users.subtitle') }}</p></div><Button v-if="auth.can('users.create', auth.user?.department?.id ?? null)" :label="$t('users.create')" icon="pi pi-plus" @click="openCreate" /></div><ApiError :error="error" /><section class="panel table-panel"><div class="table-toolbar"><InputText v-model="filters.search" :placeholder="$t('users.search')" @input="search" /><span class="result-count">{{ $t('users.resultCount', { count: meta.total }) }}</span></div><div class="table-wrap"><table><thead><tr><th>{{ $t('users.name') }}</th><th>{{ $t('users.email') }}</th><th>{{ $t('users.department') }}</th><th>{{ $t('users.status') }}</th><th>{{ $t('common.actions') }}</th></tr></thead><tbody><tr v-if="loading"><td colspan="5" class="empty-cell">{{ $t('common.loading') }}</td></tr><tr v-else-if="!rows.length"><td colspan="5" class="empty-cell">{{ $t('common.empty') }}</td></tr><tr v-for="user in rows" :key="user.id"><td>{{ user.name }}</td><td>{{ user.email }}</td><td>{{ user.department?.name || $t('common.global') }}</td><td><Tag :value="$t(`users.statuses.${user.status}`)" :severity="user.status === 'active' ? 'success' : 'warn'" /></td><td class="actions"><Button v-if="auth.can('users.update', user.department?.id)" text icon="pi pi-pencil" :aria-label="$t('users.edit')" @click="openEdit(user)" /><Button v-if="auth.can('users.status.update', user.department?.id)" text :icon="user.status === 'active' ? 'pi pi-ban' : 'pi pi-check'" :aria-label="user.status === 'active' ? $t('users.suspend') : $t('users.activate')" @click="changeStatus(user, user.status === 'active' ? 'suspended' : 'active')" /></td></tr></tbody></table></div><div class="pagination"><button type="button" :disabled="meta.current_page <= 1" @click="page({ page: meta.current_page - 2, rows: meta.per_page })">{{ $t('common.previous') }}</button><span>{{ meta.current_page }} / {{ meta.last_page }}</span><button type="button" :disabled="meta.current_page >= meta.last_page" @click="page({ page: meta.current_page, rows: meta.per_page })">{{ $t('common.next') }}</button></div></section><Dialog v-model:visible="dialog" modal :header="$t(editing ? 'users.editTitle' : 'users.createTitle')" :style="{ width: 'min(92vw,  thirtyrem)' }"><form class="form-stack" @submit.prevent="save"><label>{{ $t('users.name') }}</label><InputText v-model="form.name" required /><label>{{ $t('users.email') }}</label><InputText v-model="form.email" type="email" required /><label>{{ $t('users.department') }}</label><select v-model="form.department_id"><option value="">{{ $t('common.global') }}</option><option v-for="department in departments" :key="department.id" :value="department.id">{{ department.name }}</option></select><template v-if="!editing"><label>{{ $t('auth.password') }}</label><Password v-model="form.password" :feedback="true" toggle-mask /><label>{{ $t('auth.confirmPassword') }}</label><Password v-model="form.password_confirmation" :feedback="false" toggle-mask /></template><label>{{ $t('users.roles') }}</label><div class="role-options"><button v-for="role in roles" :key="role.id" type="button" class="role-option" :class="{ selected: selected(role) }" @click="toggleRole(role)">{{ role.name }} <small>({{ role.scope }})</small></button></div><ApiError :error="formError" /><Button type="submit" :label="$t('common.save')" :loading="saving" /></form></Dialog></AppLayout></template>
