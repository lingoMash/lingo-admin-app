import { reactive } from 'vue'
import type { LoginParams } from '@/service/auth'
import { fetchProfile, login as loginApi, logout as logoutApi } from '@/service/auth'
import type { LoginResult, UserProfile } from '@/types'
import {
  clearSession,
  getCachedProfile,
  getRefreshToken,
  hasToken,
  setCachedProfile,
  setTokens,
} from '@/utils/storage'

/** 全局登录态：首次启动使用本地缓存，随后以 profile 接口结果为准 */
export const authState = reactive<{
  profile: UserProfile | null
}>({
  profile: getCachedProfile(),
})

/** 是否已登录（本地令牌存在即视为登录，服务端失效由 401 兜底） */
export function isLoggedIn() {
  return hasToken()
}

/** 登录成功后写入令牌与用户缓存 */
function saveSession(result: LoginResult) {
  const { accessToken, refreshToken, ...profile } = result
  setTokens({ accessToken, refreshToken })
  authState.profile = profile
  setCachedProfile(profile)
}

/** 登录 */
export async function login(params: LoginParams) {
  const result = await loginApi(params)
  saveSession(result)
  return result
}

/** 拉取最新用户信息；接口失败时保留缓存，不阻断页面 */
export async function loadProfile() {
  if (!isLoggedIn())
    return null
  const profile = await fetchProfile()
  authState.profile = profile
  setCachedProfile(profile)
  return profile
}

/** 登出：先通知服务端撤销令牌，再清理本地状态 */
export async function logout() {
  try {
    await logoutApi(getRefreshToken() || undefined)
  }
  catch {
    // 服务端不可达时仍清理本地登录态，避免卡在无法退出的状态
  }
  clearSession()
  authState.profile = null
}
