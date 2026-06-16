import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'

import AppLogin from '@/views/AppLogin.vue'
import UserDashboard from '@/views/UserDashboard.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: AppLogin
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: UserDashboard,
    meta: { requiresAuth: true }   // ← Ruta privada
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard global: se ejecuta ANTES de cada navegación
router.beforeEach((to, from, next) => {
  const requiereAuth = to.meta.requiresAuth
  const estaAutenticado = store.getters['auth/isAuthenticated']

  if (requiereAuth && !estaAutenticado) {
    // Redirige a login si la ruta es privada y no hay sesión
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router