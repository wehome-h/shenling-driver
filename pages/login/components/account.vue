<script setup>
  import { reactive, ref } from 'vue'
  import { useUserStore } from '@/stores'
  import { loginByAccount } from '@/apis/user'
  import { onLoad } from '@dcloudio/uni-app'

  const formData = reactive({
    account: 'admin1',
    password: '123456'
  })

  const rules = {
    account: {
      rules: [
        {
          required: true,
          errorMessage: '请输入登录账号'
        },
        {
          pattern: /^[a-zA-Z0-9]{6,8}$/,
          errorMessage: '登录账号格式不正确'
        }
      ]
    },
    password: {
      rules: [
        {
          required: true,
          errorMessage: '请输入登录密码'
        },
        {
          pattern: '^\\d{6}$',
          errorMessage: '登录密码格式不正确'
        }
      ]
    }
  }

  const redirectURL = ref('')
  const redirectType = ref('')
  // 获取 url 参数 redirectURL 和 redirectType
  onLoad((options) => {
    redirectURL.value = options.redirectURL
    redirectType.value = options.redirectType
  })
  const form = ref(null)
  const userStore = useUserStore()
  /** 提交表单 */
  const onSubmitForm = async () => {
    // 当验证成功后所返回的数据为 表单中的数据 这些数据用于表单提交
    const formData = await form.value.validate()
    console.log('验证成功', formData)

    // 发送登录请求
    uni.showLoading({
      mask: true
    })

    const res = await loginByAccount(formData)

    console.log('登录成功', res)
    uni.utils.toast('登录成功')

    // 保持 token
    userStore.setToken(res.data)

    // 跳转到路由的 redirectURL 页面
    redirectURL.value
      ? uni[redirectType.value]({
          url: redirectURL.value
        })
      : uni.switchTab({
          url: '/pages/my/index'
        })
  }
</script>

<template>
  <uni-forms class="login-form" ref="form" :model="formData" :rules="rules">
    <uni-forms-item name="account">
      <input
        v-model="formData.account"
        type="text"
        placeholder="请输入账号"
        class="uni-input-input"
        placeholder-style="color: #818181"
      />
    </uni-forms-item>
    <uni-forms-item name="password">
      <input
        v-model="formData.password"
        type="password"
        placeholder="请输入密码"
        class="uni-input-input"
        placeholder-style="color: #818181"
      />
    </uni-forms-item>
    <button class="submit-button" @click="onSubmitForm">登录</button>
  </uni-forms>
</template>

<style lang="scss" scoped>
  @import './styles.scss';
</style>
