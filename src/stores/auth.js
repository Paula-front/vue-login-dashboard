import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    auth: false,
    username: '',
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => state.auth
  },

  actions: {
    async doLogin(username, password) {
      this.loading = true
      this.error = null

      try {
        await new Promise((resolve) => setTimeout(resolve, 800))

        if (!username || !password) {
          throw new Error('Usuario y contraseña son requeridos.')
        }
        if (password.length < 4) {
          throw new Error('La contraseña debe tener al menos 4 caracteres.')
        }
        if (username === 'admin' && password === '1234') {
          this.auth = true
          this.username = username
        } else {
          throw new Error('Credenciales incorrectas. Usa admin / 1234')
        }
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    doLogout() {
      this.auth = false
      this.username = ''
      this.error = null
      this.loading = false
    }
  }
})