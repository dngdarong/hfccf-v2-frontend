const localeMap = { en: 'en-US', kh: 'km-KH' }

function intlLocale(locale = 'en') {
  return localeMap[locale] || locale
}

function latnOptions(options = {}) {
  return { ...options, numberingSystem: 'latn' }
}

export function formatNumber(value, locale = 'en', options = {}) {
  return new Intl.NumberFormat(intlLocale(locale), latnOptions(options)).format(value)
}

export function formatPercent(value, locale = 'en', options = {}) {
  return formatNumber(value, locale, { style: 'percent', ...options })
}

export function formatCurrency(value, currency = 'USD', locale = 'en', options = {}) {
  return formatNumber(value, locale, { style: 'currency', currency, ...options })
}

export function formatDate(value, locale = 'en', options = {}) {
  return new Intl.DateTimeFormat(intlLocale(locale), latnOptions({ dateStyle: 'medium', ...options })).format(value)
}

export function formatDateTime(value, locale = 'en', options = {}) {
  return new Intl.DateTimeFormat(intlLocale(locale), latnOptions({ dateStyle: 'medium', timeStyle: 'short', ...options })).format(value)
}

export function formatTime(value, locale = 'en', options = {}) {
  return new Intl.DateTimeFormat(intlLocale(locale), latnOptions({ timeStyle: 'short', ...options })).format(value)
}

// Identifiers and phone numbers are not numeric measurements. Preserve their
// original string representation, including leading zeroes.
export function preserveIdentifier(value) { return value == null ? '' : String(value) }
export const preservePhoneNumber = preserveIdentifier

export function formatPagination(currentPage, lastPage, locale = 'en') {
  return `${formatNumber(currentPage, locale)} / ${formatNumber(lastPage, locale)}`
}
