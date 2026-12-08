function available(value) {
  return value !== null && value !== undefined && String(value).trim() !== ''
}

export function localizedField(record, field, locale = 'en', fallbackFields = []) {
  const source = record || {}
  const preferred = locale === 'kh' ? [`${field}_kh`, `${field}_en`] : [`${field}_en`, `${field}_kh`]
  const candidates = [...preferred, field, ...fallbackFields]
  return candidates.map((key) => source[key]).find(available) ?? ''
}

export function localizedName(record, locale = 'en') {
  return localizedField(record, 'name', locale)
}

export function secondaryLocalizedField(record, field, locale = 'en') {
  const source = record || {}
  const key = locale === 'kh' ? `${field}_en` : `${field}_kh`
  return available(source[key]) ? source[key] : ''
}
