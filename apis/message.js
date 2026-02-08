import { uniFetch } from './uni-fetch'

/** 获取消息列表 */
export const getMessageList = (data) => {
  return uniFetch({
    url: '/driver/messages/page',
    method: 'GET',
    data
  })
}
