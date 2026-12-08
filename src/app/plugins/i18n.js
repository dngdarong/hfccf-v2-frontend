import { createI18n } from 'vue-i18n'
import en from '../../locales/en'
import kh from '../../locales/kh'
import feedbackEn from '../../locales/en/feedback'
import feedbackKh from '../../locales/kh/feedback'
import { htmlLanguageCode } from '../../shared/utils/localeLanguage'

const savedLocale = typeof localStorage !== 'undefined' ? localStorage.getItem('hfccf.locale') : null
const initialLocale = savedLocale || 'en'
if (typeof document !== 'undefined') document.documentElement.lang = htmlLanguageCode(initialLocale)
const numberFormats = {
  en: { decimal: { style: 'decimal', numberingSystem: 'latn' }, percent: { style: 'percent', numberingSystem: 'latn' }, currency: { style: 'currency', currency: 'USD', numberingSystem: 'latn' } },
  kh: { decimal: { style: 'decimal', numberingSystem: 'latn' }, percent: { style: 'percent', numberingSystem: 'latn' }, currency: { style: 'currency', currency: 'USD', numberingSystem: 'latn' } },
}
const datetimeFormats = {
  en: { short: { dateStyle: 'medium', numberingSystem: 'latn' }, dateTime: { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' } },
  kh: { short: { dateStyle: 'medium', numberingSystem: 'latn' }, dateTime: { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' } },
}
export default createI18n({ legacy: false, locale: initialLocale, fallbackLocale: 'en', numberFormats, datetimeFormats, messages: { en: { ...en, feedback: feedbackEn }, kh: { ...kh, feedback: feedbackKh } } })
