<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>🔐 Iniciar Sesión</h1>
        <p>Ingresa tus credenciales para continuar</p>
      </div>

      <!-- Formulario local, no en el store -->
      <div class="login-form">

        <!-- Mensaje de error desde el store -->
        <div v-if="error" class="error-message">
          ⚠️ {{ error }}
        </div>

        <div class="form-group">
          <label for="username">Usuario</label>
          <input
            id="username"
            v-model="localUsername"
            type="text"
            placeholder="Ej: admin"
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="localPassword"
            type="password"
            placeholder="Ej: 1234"
            :disabled="loading"
            @keyup.enter="handleLogin"
          />
        </div>

        <button
          class="btn-login"
          @click="handleLogin"
          :disabled="loading"
        >
          <span v-if="loading">⏳ Verificando...</span>
          <span v-else>Ingresar</span>
        </button>

        <p class="hint">💡 Pista: usa <strong>admin</strong> / <strong>1234</strong></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

// Estado local del formulario (no en el store)
const localUsername = ref('')
const localPassword = ref('')

// Estado del módulo auth desde el store
const loading = computed(() => store.state.auth.loading)
const error = computed(() => store.state.auth.error)

async function handleLogin() {
  // Solo dispatch, sin Axios directo aquí
  await store.dispatch('auth/doLogin', {
    username: localUsername.value,
    password: localPassword.value
  })

  // Si el login fue exitoso, navegar al Dashboard
  if (store.getters['auth/isAuthenticated']) {
    router.push({ name: 'Dashboard' })
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-header h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 8px;
}

.login-header p {
  color: #888;
  font-size: 14px;
}

.error-message {
  background: #fff5f5;
  border: 1px solid #fc8181;
  color: #c53030;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
  color: #555;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.2s;
  outline: none;
}

.form-group input:focus {
  border-color: #667eea;
}

.form-group input:disabled {
  background: #f7fafc;
  cursor: not-allowed;
}

.btn-login {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-login:hover:not(:disabled) {
  opacity: 0.9;
}

.btn-login:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.hint {
  text-align: center;
  margin-top: 16px;
  font-size: 13px;
  color: #aaa;
}
</style>