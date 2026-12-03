<template>
  <view class="page">
    <view class="brand">
      <text class="brand-name">{{ t('app.name') }}</text>
      <text class="brand-sub">{{ t('login.subtitle') }}</text>
    </view>

    <view class="form">
      <view class="field">
        <text class="label">{{ t('login.userName') }}</text>
        <input
          v-model="form.userName"
          class="input"
          :placeholder="t('login.userNamePlaceholder')"
          :disabled="loading"
          confirm-type="next"
        />
      </view>

      <view class="field">
        <text class="label">{{ t('login.password') }}</text>
        <input
          v-model="form.password"
          class="input"
          password
          :placeholder="t('login.passwordPlaceholder')"
          :disabled="loading"
          confirm-type="done"
          @confirm="submit"
        />
      </view>

      <button class="submit" :loading="loading" :disabled="loading" @click="submit">
        {{ t('login.submit') }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { ApiError } from '@/utils/request'
import { login } from '@/store/auth'
import { hasToken } from '@/utils/storage'
import { onLoad } from '@dcloudio/uni-app'
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = reactive({
  userName: '',
  password: '',
})
const loading = ref(false)

onLoad(() => {
  // 已登录直接进入首页，避免重复登录
  if (hasToken())
    uni.reLaunch({ url: '/pages/index/index' })
})

async function submit() {
  if (loading.value)
    return

  const userName = form.userName.trim()
  if (!userName || !form.password) {
    uni.showToast({ title: t('login.required'), icon: 'none' })
    return
  }

  loading.value = true
  try {
    await login({ userName, password: form.password })
    uni.showToast({ title: t('login.success'), icon: 'success' })
    setTimeout(() => uni.reLaunch({ url: '/pages/index/index' }), 300)
  }
  catch (error) {
    const apiError = error as ApiError
    const message = apiError.errorCode === 'auth.captcha_required'
      ? t('login.captchaRequired')
      : (apiError.message || t('login.failed'))
    uni.showToast({ title: message, icon: 'none' })
  }
  finally {
    loading.value = false
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 120rpx 48rpx 0;
  box-sizing: border-box;
  background: linear-gradient(180deg, #eef4ff 0%, #f8f8f8 45%);
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 72rpx;
}

.brand-name {
  font-size: 52rpx;
  font-weight: 600;
  color: #1f2d3d;
}

.brand-sub {
  margin-top: 16rpx;
  font-size: 26rpx;
  color: #8f8f94;
}

.form {
  padding: 40rpx 32rpx;
  border-radius: 24rpx;
  background-color: #fff;
  box-shadow: 0 12rpx 48rpx rgba(31, 45, 61, 0.08);
}

.field {
  margin-bottom: 32rpx;
}

.label {
  display: block;
  margin-bottom: 12rpx;
  font-size: 26rpx;
  color: #5b6472;
}

.input {
  height: 88rpx;
  padding: 0 24rpx;
  font-size: 30rpx;
  border-radius: 16rpx;
  background-color: #f4f6fa;
}

.submit {
  margin-top: 12rpx;
  height: 88rpx;
  line-height: 88rpx;
  font-size: 32rpx;
  color: #fff;
  border-radius: 16rpx;
  background-color: #2f6bff;
}

.submit[disabled] {
  opacity: 0.7;
}
</style>
