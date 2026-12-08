import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

const authApi = {
  me: vi.fn(), login: vi.fn(), logout: vi.fn(), changePassword: vi.fn(),
}
vi.mock('../shared/services/api', () => ({ authApi, metadataApi: {}, usersApi: {} }))

const { useAuthStore } = await import('../stores/auth')

describe('frontend authentication and scoped authorization', () => {
  beforeEach(() => { setActivePinia(createPinia()); vi.clearAllMocks() })

  it('preserves global and department permission scope', async () => {
    authApi.me.mockResolvedValue({ data: { id: 1, department: { id: 4 }, authorization: { permissions: [{ key: 'users.read', scope: 'department', department_id: 4 }, { key: 'roles.read', scope: 'global', department_id: null }], roles: [] } } })
    const auth = useAuthStore(); await auth.initialize()
    expect(auth.can('users.read', 4)).toBe(true)
    expect(auth.can('users.read', 5)).toBe(false)
    expect(auth.can('roles.read', 999)).toBe(true)
    expect(auth.can('unknown.permission', 4)).toBe(false)
  })

  it('sets the session from the login response and clears it on logout', async () => {
    authApi.login.mockResolvedValue({ data: { id: 7, name: 'Synthetic User', authorization: { permissions: [], roles: [] } } })
    authApi.logout.mockResolvedValue({ data: null })
    const auth = useAuthStore(); await auth.login({ email: 'synthetic@example.test', password: 'Synthetic-Password-2026!' })
    expect(auth.isAuthenticated).toBe(true)
    await auth.logout()
    expect(auth.isAuthenticated).toBe(false)
  })

  it('clears authentication when current-session lookup returns 401', async () => {
    authApi.me.mockRejectedValue({ response: { status: 401 } })
    const auth = useAuthStore(); await auth.initialize()
    expect(auth.initialized).toBe(true)
    expect(auth.isAuthenticated).toBe(false)
    expect(auth.error).toBe(null)
  })
})
