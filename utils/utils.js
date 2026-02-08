export const utils = {
  /**
   * 显示提示框
   * @param {string} title 提示内容
   * @param {string} icon 图标类型
   */
  toast(title = '提示', icon = 'none') {
    uni.showToast({
      title,
      icon,
      mask: true
    })
  }
}

uni.utils = utils
