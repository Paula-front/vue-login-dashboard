import { defineStore } from 'pinia'
import api from '@/api/api'

export const useFrameworksStore = defineStore('frameworks', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),

  actions: {
    async cargar() {
      this.loading = true
      this.error = null

      try {
        const response = await api.get('/frameworks')
        this.items = response.data
      } catch (error) {
        this.error = 'Error al cargar. Verifica que json-server esté corriendo en el puerto 3002.'
      } finally {
        this.loading = false
      }
    }
  }
})