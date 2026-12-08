import { csrfCookie, http } from './http'

export async function getApiHealth() {
  const response = await http.get('/health')
  return response.data
}

export const authApi = {
  async login(payload) { await csrfCookie(); return (await http.post('/auth/login', payload)).data },
  async logout() { return (await http.post('/auth/logout')).data },
  async me() { return (await http.get('/auth/me')).data },
  async changePassword(payload) { return (await http.patch('/auth/password', payload)).data },
}

export const metadataApi = {
  async departments() { return (await http.get('/departments')).data },
  async roles() { return (await http.get('/roles')).data },
  async permissions() { return (await http.get('/permissions')).data },
}

export const usersApi = {
  async list(params) { return (await http.get('/users', { params })).data },
  async show(id) { return (await http.get(`/users/${id}`)).data },
  async create(payload) { return (await http.post('/users', payload)).data },
  async update(id, payload) { return (await http.patch(`/users/${id}`, payload)).data },
  async status(id, status) { return (await http.patch(`/users/${id}/status`, { status })).data },
  async roles(id, roles) { return (await http.put(`/users/${id}/roles`, { roles })).data },
}
