// main.js
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import routes from './router'

import './styles/theme.css'
import './styles/layout.css'

export const createApp = ViteSSG(
  App,
  { routes, dirStyle: 'nested' },
  ({ head }) => {
    head.push({
      htmlAttrs: { lang: 'pt-BR' }
    })
  }
)
