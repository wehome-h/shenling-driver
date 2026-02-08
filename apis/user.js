import { uniFetch } from './uni-fetch'

/** 账号密码登录 */
export const loginByAccount = (data) => {
  return uniFetch({
    url: '/driver/login/account',
    method: 'POST',
    data
  })
}

/** 获取用户信息 */
export const getUserProfile = () => {
  return uniFetch({
    url: '/driver/users',
    method: 'GET'
  })
}
