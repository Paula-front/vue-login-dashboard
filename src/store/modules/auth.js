import api from '@/api/api'

const auth = {
  namespaced: true,

  state: () => ({
    auth: false,
    username: '',
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => state.auth
  },

  mutations: {
    doLogin(state, username) {
      state.auth = true
      state.username = username
      state.error = null
    },
    doLogout(state) {
      state.auth = false
      state.username = ''
      state.error = null
      state.loading = false
    },
    setLoading(state, value) {
      state.loading = value
    },
    setError(state, message) {
      state.error = message
    }
  },

  actions: {
    // Toda asincronía va en actions, NUNCA en mutations
    async doLogin({ commit }, { username, password }) {
      commit('setLoading', true)
      commit('setError', null)

      try {
        // Validación mínima (sin API real de auth)
        // Simula un delay de red
        await new Promise((resolve) => setTimeout(resolve, 800))

        if (!username || !password) {
          throw new Error('Usuario y contraseña son requeridos.')
        }

        if (password.length < 4) {
          throw new Error('La contraseña debe tener al menos 4 caracteres.')
        }

        // Credenciales válidas simuladas
        if (username === 'admin' && password === '1234') {
          commit('doLogin', username)
        } else {
          throw new Error('Credenciales incorrectas. Intenta con admin / 1234')
        }

      } catch (error) {
        commit('setError', error.message)
      } finally {
        commit('setLoading', false)
      }
    },

    doLogout({ commit }) {
      commit('doLogout')
    }
  }
}

export default auth