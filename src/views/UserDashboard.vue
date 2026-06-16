<template>
  <div class="dashboard">

    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-content">
        <h1>📊 Dashboard</h1>
        <div class="user-info">
          <span class="greeting">👋 Hola, <strong>{{ username }}</strong></span>
          <button class="btn-logout" @click="handleLogout">
            🚪 Salir
          </button>
        </div>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="dashboard-main">
      <div class="section-title">
        <h2>🛠️ Frameworks Disponibles</h2>
        <button class="btn-reload" @click="cargarFrameworks">🔄 Recargar</button>
      </div>

      <!-- Estado de carga -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Cargando frameworks...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="error-state">
        ⚠️ {{ error }}
      </div>

      <!-- Lista de items desde el store -->
      <div v-else-if="items.length > 0" class="frameworks-grid">
        <div
          v-for="fw in items"
          :key="fw.id"
          class="framework-card"
        >
          <div class="card-id">#{{ fw.id }}</div>
          <h3>{{ fw.nombre }}</h3>
          <span class="badge">{{ fw.version }}</span>
          <p class="lang">{{ fw.lenguaje }}</p>
        </div>
      </div>

      <!-- Sin datos -->
      <div v-else class="empty-state">
        No hay frameworks disponibles.
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

// Datos del store (nada de Axios directo aquí)
const username = computed(() => store.state.auth.username)
const items = computed(() => store.state.frameworks.items)
const loading = computed(() => store.state.frameworks.loading)
const error = computed(() => store.state.frameworks.error)

function cargarFrameworks() {
  store.dispatch('frameworks/cargar')
}

function handleLogout() {
  store.dispatch('auth/doLogout')
  router.push({ name: 'Login' })
}

// Al montar el componente, cargar los datos
onMounted(() => {
  cargarFrameworks()
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f0f2f5;
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0 24px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.15);
}

.header-content {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.header-content h1 {
  font-size: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.greeting {
  font-size: 15px;
}

.btn-logout {
  padding: 8px 18px;
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-logout:hover {
  background: rgba(255,255,255,0.35);
}

.dashboard-main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.section-title h2 {
  font-size: 20px;
  color: #444;
}

.btn-reload {
  padding: 8px 16px;
  background: white;
  border: 2px solid #667eea;
  color: #667eea;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-reload:hover {
  background: #667eea;
  color: white;
}

.loading-state {
  text-align: center;
  padding: 60px;
  color: #888;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-state {
  background: #fff5f5;
  border: 1px solid #fc8181;
  color: #c53030;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

.frameworks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.framework-card {
  background: white;
  border-radius: 12px;
  padding: 24px 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  text-align: center;
}

.framework-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}

.card-id {
  font-size: 12px;
  color: #bbb;
  margin-bottom: 8px;
}

.framework-card h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.badge {
  display: inline-block;
  background: #ebf4ff;
  color: #3182ce;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 10px;
}

.lang {
  color: #888;
  font-size: 13px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: #aaa;
  font-size: 16px;
}
</style>