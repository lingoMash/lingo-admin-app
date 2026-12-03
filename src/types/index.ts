/** 当前用户信息：与后端 /auth/profile 返回结构对齐 */
export interface UserProfile {
  id: string
  deptId?: string | null
  deptName?: string | null
  postId?: string | null
  postName?: string | null
  userName: string
  nickname?: string | null
  avatar?: string | null
  gender?: number | null
  email?: string | null
  tel?: string | null
  status: number
  remark?: string | null
  role: string[]
  tools: string[]
}

/** 登录返回：用户信息 + 双令牌 */
export interface LoginResult extends UserProfile {
  accessToken: string
  refreshToken: string
}

/** 令牌对 */
export interface TokenPair {
  accessToken: string
  refreshToken: string
}
