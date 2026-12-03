<template>
  <view class="page">
    <view class="card">
      <text class="title">{{ t('app.name') }}</text>
      <text class="welcome">{{ t('index.welcome', { name: displayName }) }}</text>
      <view class="row">
        <text class="row-label">{{ t('index.userName') }}</text>
        <text class="row-value">{{ profile?.userName || '-' }}</text>
      </view>
      <view class="row">
        <text class="row-label">{{ t('index.dept') }}</text>
        <text class="row-value">{{ profile?.deptName || '-' }}</text>
      </view>
      <view class="row">
        <text class="row-label">{{ t('index.post') }}</text>
        <text class="row-value">{{ profile?.postName || '-' }}</text>
      </view>
      <view class="row">
        <text class="row-label">{{ t('index.roles') }}</text>
        <text class="row-value">{{ rolesText }}</text>
      </view>

      <button class="logout" @click="handleLogout">{{ t('index.logout') }}</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { authState, isLoggedIn, loadProfile, logout } from '@/store/auth'
import { onShow } from '@dcloudio/uni-app'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const profile = computed(() => authState.profile)
const displayName = computed(() => profile.value?.nickname || profile.value?.userName || '')
const rolesText = computed(() => {
  const roles = profile.value?.role ?? []
  return roles.length ? roles.join(' / ') : t('index.noRoles')
})

onShow(async () => {
  if (!isLoggedIn()) {
    uni.reLaunch({ url: '/pages/login/index' })
    return
  }
  try {
    // 已登录时刷新用户信息与工具授权，失败不阻断页面展示
    await loadProfile()
  }
  catch {
    // 401 由请求层统一刷新或跳转登录
  }
})

async function handleLogout() {
  await logout()
  uni.reLaunch({ url: '/pages/login/index' })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 80rpx 40rpx;
  box-sizing: border-box;
  background-color: #f8f8f8;
}

.card {
  padding: 48rpx 36rpx;
  border-radius: 24rpx;
  background-color: #fff;
  box-shadow: 0 12rpx 48rpx rgba(31, 45, 61, 0.06);
}

.title {
  display: block;
  font-size: 44rpx;
  font-weight: 600;
  color: #1f2d3d;
}

.welcome {
  display: block;
  margin: 16rpx 0 40rpx;
  font-size: 28rpx;
  color: #5b6472;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #eef0f4;
}

.row-label {
  font-size: 28rpx;
  color: #8f8f94;
}

.row-value {
  max-width: 60%;
  font-size: 28rpx;
  color: #1f2d3d;
  text-align: right;
  word-break: break-all;
}

.logout {
  margin-top: 48rpx;
  height: 84rpx;
  line-height: 84rpx;
  font-size: 30rpx;
  color: #d03050;
  border-radius: 16rpx;
  background-color: #fdf0f2;
}
</style>
