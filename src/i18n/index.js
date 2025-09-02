import { createI18n } from 'vue-i18n'
import zhTW from './locales/zh-TW.js'
import en from './locales/en.js'
import ar from './locales/ar.js'
import fr from './locales/fr.js'
import pt from './locales/pt.js'

// 获取浏览器语言设置
function getDefaultLocale() {
  const savedLocale = localStorage.getItem('locale')
  if (savedLocale) {
    return savedLocale
  }
  
  const browserLocale = navigator.language || navigator.userLanguage
  if (browserLocale.startsWith('zh-TW') || browserLocale.startsWith('zh-Hant')) {
    return 'zh-TW'
  } else if (browserLocale.startsWith('ar')) {
    return 'ar'
  } else if (browserLocale.startsWith('fr')) {
    return 'fr'
  } else if (browserLocale.startsWith('pt')) {
    return 'pt'
  }
  return 'en'
}

const i18n = createI18n({
  legacy: false, // 使用Composition API模式
  locale: getDefaultLocale(),
  fallbackLocale: 'en',
  messages: {
    'zh-TW': zhTW,
    en,
    ar,
    fr,
    pt
  },
  globalInjection: true, // 全局注入$t函数
  silentTranslationWarn: process.env.NODE_ENV === 'production'
})

export default i18n 