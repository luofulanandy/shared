import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import './assets/index.css'
import router from './router'
import * as lucide from 'lucide-vue-next'

export const createApp = ViteSSG(App, {
  base: import.meta.env.BASE_URL,
  routes: router.getRoutes(),
  async transformState({ initialState }) {
    // Register lucide icons with proper type checking
    if (typeof window !== 'undefined') {
      for (const [key, component] of Object.entries(lucide)) {
        if (typeof component === 'function' && key !== 'default') {
          // Register components in the app context
        }
      }
    }
  }
}) 