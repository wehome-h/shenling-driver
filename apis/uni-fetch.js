import { createUniFetch } from 'uni-app-fetch'
import { useUserStore } from '@/stores'

const tabBarPagePaths = [
  'pages/task/index',
  'pages/message/index',
  'pages/my/index'
]

export const uniFetch = createUniFetch({
  baseURL: 'https://slwl-api.itheima.net',
  intercept: {
    // 请求拦截器
    request(options) {
      const userStore = useUserStore()
      if (userStore.token) {
        const defaultHeader = {
          Authorization: userStore.token
        }
        options.header = {
          ...defaultHeader,
          ...options.header
        }
      }

      return options
    },
    // 响应拦截器
    response(result) {
      // 判断状态码是不是 401 如果是表示用户未登录或登录已过期
      if (result.statusCode === 401) {
        // 记录当前页面的路径，跳转到登录页面登录成功后再回到当前页面
        const pages = getCurrentPages()
        const { route } = pages.pop()

        const tabBarPage = tabBarPagePaths.find((tabUrl) =>
          tabUrl.startsWith(route)
        )
        const redirectType = tabBarPage ? 'switchTab' : 'redirectTo'

        uni.redirectTo({
          url: `/pages/login/index?redirectType=${redirectType}&redirectURL=/${route}`
        })
        return Promise.reject(new Error('登录已过期，请重新登录'))
      } else if (result.data.code !== 200) {
        uni.utils.toast(result.data.msg || '请求数据失败', 'error')
        return Promise.reject(new Error(result.data.msg || '请求数据失败'))
      }
      return result.data
    }
  }
})
