import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore(
  'counter',
  () => {
    const count = ref(0)
    const name = ref('wehome')

    const increment = () => {
      count.value++
      name.value = 'wehome-h'
    }

    const decrement = () => {
      count.value--
    }

    return { count, name, increment, decrement }
  },
  {
    // persist: true, 存储当前仓库所有数据
    persist: {
      // 自定义存储
      // omit: ['name'] // 不存储当前仓库中哪些数据
      pick: ['count'] // 存储当前仓库中哪些数据
    }
  }
)

/**
 * 在 vue 文件中使用:
 * import { useCounterStore } from '@/stores'
 * const useCounter = useCounterStore()
 * 1. 方式1:
 *  {{ useCounter.count }}
 *  useCounter.increment / useCounter.decrement
 * 2. 方式2:
 *  const { count } = storeToRefs(useCounter)
 *  const { increment, decrement } = useCounter
 *  {{ count }}
 *  increment / decrement
 */
