import { API_BASE_URL, API_PREFIX } from '@/config'
import type { TokenPair } from '@/types'
import { clearSession, getAccessToken, getRefreshToken, setTokens } from './storage'

/** 后端统一响应体 */
interface ApiEnvelope<T> {
  code: number
  error_code?: string
  message: string
  data: T
}

/** 请求入参 */
export interface RequestOptions {
  /** 相对路径，如 /auth/profile（自动拼接 /api/v1） */
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** 请求体 */
  data?: Record<string, any>
  /** 查询参数（仅 GET） */
  query?: Record<string, any>
  /** 是否需要登录态，默认 true */
  auth?: boolean
  /** 失败时不弹提示，由调用方自行处理 */
  silent?: boolean
  /** 401 后不再尝试刷新（用于刷新令牌本身） */
  noRefresh?: boolean
}

/** 统一接口错误 */
export class ApiError extends Error {
  /** HTTP 状态或业务 code；401 表示登录态失效 */
  code?: number
  /** 稳定业务错误码，如 auth.login_failed */
  errorCode?: string

  constructor(message: string, code?: number, errorCode?: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.errorCode = errorCode
  }
}

function toast(message: string) {
  uni.showToast({ title: message, icon: 'none' })
}

/** 跳转登录页；已在登录页时不重复跳转 */
function redirectToLogin() {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1]?.route
  if (current === 'pages/login/index')
    return
  uni.reLaunch({ url: '/pages/login/index' })
}

/** 并发请求共用同一次刷新，避免重复轮换导致 refreshToken 提前失效 */
let refreshTask: Promise<boolean> | null = null

/** 用 refreshToken 换取新的双令牌 */
function refreshToken(): Promise<boolean> {
  const token = getRefreshToken()
  if (!token)
    return Promise.resolve(false)

  // 已有刷新任务在途时复用，避免并发请求各自轮换导致 refreshToken 提前失效
  const pending = refreshTask
  if (pending)
    return pending

  const task = new Promise<boolean>((resolve) => {
    uni.request({
      url: `${API_BASE_URL}${API_PREFIX}/auth/refresh`,
      method: 'POST',
      data: { refreshToken: token },
      header: { 'Content-Type': 'application/json' },
      success: (res) => {
        const body = res.data as ApiEnvelope<TokenPair> | undefined
        if (res.statusCode === 200 && body?.code === 200 && body.data?.accessToken) {
          setTokens(body.data)
          resolve(true)
          return
        }
        resolve(false)
      },
      fail: () => resolve(false),
    })
  }).finally(() => {
    refreshTask = null
  })

  refreshTask = task
  return task
}

/** 发送单次请求，不处理 401 重试 */
function send<T>(options: RequestOptions): Promise<T> {
  const method = options.method ?? 'GET'
  const header: Record<string, string> = { 'Content-Type': 'application/json' }
  if (options.auth !== false) {
    const token = getAccessToken()
    if (token)
      header.Authorization = `Bearer ${token}`
  }

  return new Promise<T>((resolve, reject) => {
    uni.request({
      url: `${API_BASE_URL}${API_PREFIX}${options.url}`,
      method,
      data: method === 'GET' ? options.query : options.data,
      header,
      success: (res) => {
        const body = res.data as ApiEnvelope<T> | undefined
        const status = res.statusCode

        // HTTP 401：访问令牌失效，交由上层刷新
        if (status === 401) {
          reject(new ApiError(body?.message || '登录已过期', 401, body?.error_code))
          return
        }

        // 非 2xx：服务端异常或网关错误
        if (status < 200 || status >= 300 || !body) {
          const message = body?.message || `请求失败（HTTP ${status}）`
          if (!options.silent)
            toast(message)
          reject(new ApiError(message, status, body?.error_code))
          return
        }

        // 业务成功
        if (body.code === 200) {
          resolve(body.data)
          return
        }

        // 业务层 401：同样视为登录态失效
        if (body.code === 401) {
          reject(new ApiError(body.message || '登录已过期', 401, body.error_code))
          return
        }

        if (!options.silent)
          toast(body.message || '请求失败')
        reject(new ApiError(body.message || '请求失败', body.code, body.error_code))
      },
      fail: () => {
        const message = '网络异常，请检查后端服务是否可用'
        if (!options.silent)
          toast(message)
        reject(new ApiError(message))
      },
    })
  })
}

/**
 * 统一请求入口：自动拼接前缀、注入令牌、解析统一响应体，并在 401 时刷新令牌后重试一次。
 */
export async function request<T>(options: RequestOptions): Promise<T> {
  try {
    return await send<T>(options)
  }
  catch (error) {
    const needRefresh = error instanceof ApiError
      && error.code === 401
      && options.auth !== false
      && !options.noRefresh

    if (!needRefresh)
      throw error

    const refreshed = await refreshToken()
    if (!refreshed) {
      clearSession()
      redirectToLogin()
      throw error
    }
    return send<T>(options)
  }
}
