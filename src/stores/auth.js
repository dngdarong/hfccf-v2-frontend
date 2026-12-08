import { defineStore } from 'pinia'
import { apiError } from '../shared/services/http'
import { authApi } from '../shared/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null, initialized: false, loading: false, error: null }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    roles: (state) => state.user?.authorization?.roles || [],
    permissions: (state) => state.user?.authorization?.permissions || [],
    can: (state) => (key, departmentId = null) => (state.user?.authorization?.permissions || []).some((permission) => {
      if (permission.key !== key) return false
      if (permission.scope === 'global') return true
      return departmentId !== null && Number(permission.department_id) === Number(departmentId)
    }),
  },
  actions: {
    async initialize() {
      if (this.initialized) return
      this.loading = true
      try { await this.fetchMe() } catch (error) { if (error?.response?.status === 401) { this.user = null; this.error = null } else { this.error = apiError(error) } } finally { this.initialized = true; this.loading = false }
    },
    async fetchMe() {
      try { this.user = (await authApi.me()).data; this.error = null; return this.user } catch (error) { if (error?.response?.status === 401) this.user = null; throw error }
    },
    async login(credentials) {
      this.loading = true; this.error = null
      try { this.user = (await authApi.login(credentials)).data; return this.user } catch (error) { this.error = apiError(error); throw error } finally { this.loading = false }
    },
    async logout() { try { await authApi.logout() } finally { this.clear() } },
    async changePassword(payload) { await authApi.changePassword(payload); await this.fetchMe() },
    clear() { this.user = null; this.error = null; this.initialized = true },
  },
})
