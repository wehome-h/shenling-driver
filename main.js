import { createSSRApp } from 'vue'
import pinia from './stores'
import './utils/utils'
import App from './App'

export function createApp() {
  const app = createSSRApp(App)
  // 使用 pinia
  app.use(pinia)
  return {
    app
  }
}
