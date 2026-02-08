import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'
import { createPersistedState } from 'pinia-plugin-persistedstate'

// 创建 pinia 实例
const pinia = createPinia()

// 使用持久化插件
// pinia.use(persist)

// 自定义持久化 兼容 WEB 端和小程序端
pinia.use(
  createPersistedState({
    key: (id) => `__presisted__${id}`,
    storage: {
      getItem: (key) => {
        // 定义如何取数据
        return uni.getStorageSync(key)
      },
      setItem: (key, value) => {
        // 定义如何存数据
        uni.setStorageSync(key, value)
      }
    }
  })
)

export default pinia

// 统一导出所有的 store
export * from './modules/user'
// export * from './modules/counter'
