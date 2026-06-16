import { createStore } from 'vuex'
import auth from './modules/auth'
import frameworks from './modules/frameworks'

const store = createStore({
  strict: import.meta.env.DEV,
  modules: {
    auth,
    frameworks
  }
})

export default store