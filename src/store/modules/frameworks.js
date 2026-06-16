import api from '@/api/api'

const frameworks = {
  namespaced: true,

  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  mutations: {
    setItems(state, items) {
      state.items = items
    },
    setLoading(state, value) {
      state.loading = value
    },
    setError(state, message) {
      state.error = message
    }
  },

  actions: {
    async cargar({ commit }) {
      commit('setLoading', true)
      commit('setError', null)

      try {
        const response = await api.get('/frameworks')
        commit('setItems', response.data)
      } catch (error) {
        commit('setError', 'Error al cargar los frameworks. Verifica que json-server esté corriendo.')
      } finally {
        commit('setLoading', false)
      }
    }
  }
}

export default frameworks