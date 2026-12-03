import type { LoginResult, TokenPair, UserProfile } from '@/types'
import { request } from '@/utils/request'

/** 登录入参 */
export interface LoginParams {
  userName: string
  password: string
  /** 触发风控后的一次性票据（移动端暂未接入滑块） */
  captchaTicket?: string
}

/** 账号密码登录 */
export function login(data: LoginParams) {
  return request<LoginResult>({
    url: '/auth/login',
    method: 'POST',
    data,
    auth: false,
    silent: true,
  })
}

/** 用刷新令牌换取新的双令牌 */
export function refreshTokens(refreshToken: string) {
  return request<TokenPair>({
    url: '/auth/refresh',
    method: 'POST',
    data: { refreshToken },
    auth: false,
    silent: true,
    noRefresh: true,
  })
}

/** 查询当前用户信息与可调用工具 */
export function fetchProfile() {
  return request<UserProfile>({ url: '/auth/profile' })
}

/** 登出并撤销当前刷新令牌 */
export function logout(refreshToken?: string) {
  return request<null>({
    url: '/auth/logout',
    method: 'POST',
    data: { refreshToken },
    silent: true,
  })
}
