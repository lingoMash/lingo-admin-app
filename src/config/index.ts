/** 后端 API 根地址：默认本机后端，真机调试时在 .env.local 覆盖为局域网地址 */
export const API_BASE_URL = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '')
  .replace(/\/$/, '') || 'http://localhost:8080'

/** 后端统一接口前缀 */
export const API_PREFIX = '/api/v1'

/** 本地存储键：令牌与用户缓存 */
export const STORAGE_KEYS = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
  userProfile: 'userProfile',
} as const
