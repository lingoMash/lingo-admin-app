import { createI18n } from 'vue-i18n'
import enUS from './locales/en_US.json'
import zhCN from './locales/zh_CN.json'

export type AppLang = 'zh-CN' | 'en-US'

const STORAGE_KEY = 'lang'

/** 语言标识统一为 BCP 47：zh-CN / en-US */
export function normalizeLang(value?: string | null): AppLang {
  return value?.toLowerCase().startsWith('en') ? 'en-US' : 'zh-CN'
}

/** 优先使用本地持久化语言，其次跟随系统语言 */
export function getInitialLang(): AppLang {
  const stored: string = uni.getStorageSync(STORAGE_KEY)
  if (stored)
    return normalizeLang(stored)
  try {
    return normalizeLang(uni.getSystemInfoSync().language)
  }
  catch {
    return 'zh-CN'
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLang(),
  fallbackLocale: 'zh-CN',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS,
  },
  fallbackWarn: false,
})

/** 切换语言并持久化，切换即时生效无需重启 */
export function setLang(lang: string) {
  const next = normalizeLang(lang)
  i18n.global.locale.value = next
  uni.setStorageSync(STORAGE_KEY, next)
}
