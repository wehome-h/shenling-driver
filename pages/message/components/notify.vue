<script setup>
  import { computed, onMounted, ref } from 'vue'
  import { getMessageList } from '@/apis/message'

  const list = ref([])
  const page = ref(1)
  const pageSize = ref(10)
  const contentType = 201
  const finished = ref(false)
  const triggered = ref(false)

  /** 是否全部已读 */
  const isAllRead = computed(
    () => list.value.length > 0 && list.value.every((item) => item.readed === 1)
  )

  /** 获取消息列表 */
  const getList = async () => {
    const res = await getMessageList({
      page: page.value,
      pageSize: pageSize.value,
      contentType
    })
    if (page.value === 1) list.value = []

    list.value = [...list.value, ...res.data.items]
    page.value++

    if (page.value > res.data.pages) finished.value = true
  }

  onMounted(() => {
    getList()
  })

  /** 监听用户是否滚动到底部 */
  const onScrollToLower = () => {
    if (!finished.value) getList()
    else uni.utils.toast('没有更多数据了')
  }

  const onRefresherRefresh = async () => {
    triggered.value = true
    page.value = 1
    finished.value = false
    await getList()
    triggered.value = false
  }
</script>

<template>
  <scroll-view
    class="scroll-view"
    refresher-enabled
    scroll-y
    :refresher-triggered="triggered"
    @scrolltolower="onScrollToLower"
    @refresherrefresh="onRefresherRefresh"
  >
    <view class="scroll-view-wrapper">
      <view v-if="isAllRead" class="message-action">
        <text class="iconfont icon-clear"></text>
        全部已读
      </view>
      <uni-card
        v-for="item in list"
        :key="item.id"
        :border="false"
        :is-shadow="false"
      >
        <view class="brief">{{ item.content }}</view>
        <view class="extra">
          <text class="time">{{ item.created }}</text>
          <navigator
            hover-class="none"
            class="link"
            :url="`/subpkg_message/content/index?id=${item.id}`"
          >
            查看详情
          </navigator>
        </view>
        <template v-if="item.isAllRead === 0" v-slot:title>
          <view class="title unread">您有新的运输任务</view>
        </template>
      </uni-card>
      <view v-if="list.length === 0" class="message-blank">暂无消息</view>
    </view>
  </scroll-view>
</template>

<style lang="scss" scoped>
  @import './styles.scss';
</style>
