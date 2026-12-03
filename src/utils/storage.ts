import { STORAGE_KEYS } from '@/config'
import type { TokenPair, UserProfile } from '@/types'

/** 读取访问令牌 */
export function getAccessToken(): string {
  return uni.getStorageSync(STORAGE_KEYS.accessToken) || ''
}

/** 读取刷新令牌 */
export function getRefreshToken(): string {
  return uni.getStorageSync(STORAGE_KEYS.refreshToken) || ''
}

/** 是否存在访问令牌（仅本地判断，服务端有效性由 401 兜底） */
export function hasToken(): boolean {
  return Boolean(getAccessToken())
}

/** 写入双令牌 */
export function setTokens(pair: TokenPair) {
  uni.setStorageSync(STORAGE_KEYS.accessToken, pair.accessToken)
  uni.setStorageSync(STORAGE_KEYS.refreshToken, pair.refreshToken)
}

/** 读取本地缓存的用户信息 */
export function getCachedProfile(): UserProfile | null {
  const raw = uni.getStorageSync(STORAGE_KEYS.userProfile)
  if (!raw)
    return null
  try {
    return JSON.parse(raw) as UserProfile
  }
  catch {
    return null
  }
}

/** 缓存用户信息 */
export function setCachedProfile(profile: UserProfile) {
  uni.setStorageSync(STORAGE_KEYS.userProfile, JSON.stringify(profile))
}

/** 清空登录态 */
export function clearSession() {
  uni.removeStorageSync(STORAGE_KEYS.accessToken)
  uni.removeStorageSync(STORAGE_KEYS.refreshToken)
  uni.removeStorageSync(STORAGE_KEYS.userProfile)
}
