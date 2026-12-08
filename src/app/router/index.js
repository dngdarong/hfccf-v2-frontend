import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { pinia } from '../pinia'
import { useAuthStore } from '../../stores/auth'

const router = createRouter({
  history: typeof window === 'undefined' ? createMemoryHistory() : createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', name: 'login', component: () => import('../../pages/LoginPage.vue'), meta: { guest: true } },
    { path: '/dashboard', name: 'dashboard', component: () => import('../../pages/DashboardPage.vue'), meta: { auth: true, theme: 'global' } },
    { path: '/users', name: 'users', component: () => import('../../pages/UsersPage.vue'), meta: { auth: true, permission: 'users.read', theme: 'department' } },
    { path: '/profile', name: 'profile', component: () => import('../../pages/ProfilePage.vue'), meta: { auth: true, theme: 'global' } },
    { path: '/403', name: 'forbidden', component: () => import('../../pages/ForbiddenPage.vue'), meta: { theme: 'global' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../../pages/NotFoundPage.vue') },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore(pinia)
  if (!auth.initialized) await auth.initialize()
  if (to.meta.guest && auth.isAuthenticated) return { name: 'dashboard' }
  if (to.meta.auth && !auth.isAuthenticated) return { name: 'login', query: { redirect: to.fullPath } }
  if (to.meta.permission && !auth.can(to.meta.permission, auth.user?.department?.id ?? null)) return { name: 'forbidden' }
})

export default router
