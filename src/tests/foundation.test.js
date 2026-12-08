import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import i18n from '../app/plugins/i18n'
import { http } from '../shared/services/http'
import { htmlLanguageCode } from '../shared/utils/localeLanguage'
import { formatCurrency, formatDateTime, formatNumber, formatPercent, formatPagination, preserveIdentifier, preservePhoneNumber } from '../shared/utils/formatters'
import { localizedField, localizedName, secondaryLocalizedField } from '../shared/utils/localizedData'
import { DEPARTMENT_THEMES, GLOBAL_THEME, departmentThemeFor } from '../shared/constants/departmentThemes'
import { useDepartmentTheme } from '../shared/composables/useDepartmentTheme'

describe('frontend foundation', () => {
  it('starts in English with Khmer translations available', () => {
    expect(i18n.global.locale.value).toBe('en')
    expect(i18n.global.getLocaleMessage('kh').app.name).toContain('Hope')
  })

  it('uses the single versioned API base URL', () => {
    expect(http.defaults.baseURL).toMatch(/\/api\/v1$/)
    expect(http.defaults.withCredentials).toBe(true)
    expect(http.defaults.xsrfCookieName).toBe('XSRF-TOKEN')
    expect(http.defaults.withXSRFToken).toBe(true)
  })

  it('maps the Khmer application locale to the standard HTML language code', () => {
    expect(htmlLanguageCode('kh')).toBe('km')
    expect(htmlLanguageCode('en')).toBe('en')
  })

  it('formats English and Khmer values with Latin digits', () => {
    const values = [
      formatNumber(1234567.89, 'en'), formatNumber(1234567.89, 'kh'),
      formatPercent(0.875, 'en'), formatPercent(0.875, 'kh'),
      formatCurrency(1234.5, 'USD', 'en'), formatCurrency(1234.5, 'USD', 'kh'),
      formatDateTime(new Date('2026-12-08T10:30:00Z'), 'en'), formatDateTime(new Date('2026-12-08T10:30:00Z'), 'kh'),
      formatPagination(2, 10, 'kh'),
    ]
    for (const value of values) expect(value).not.toMatch(/[០-៩]/)
  })

  it('preserves identifier and phone leading zeroes', () => {
    expect(preserveIdentifier('00127')).toBe('00127')
    expect(preservePhoneNumber('012 345 678')).toBe('012 345 678')
  })

  it('selects localized data without translating or mutating source values', () => {
    const record = { name_kh: 'សុខ ដារ៉ា', name_en: 'Sok Dara', address: 'ភ្នំពេញ ផ្ទះក្រោម' }
    expect(localizedName(record, 'kh')).toBe('សុខ ដារ៉ា')
    expect(localizedName(record, 'en')).toBe('Sok Dara')
    expect(secondaryLocalizedField(record, 'name', 'kh')).toBe('Sok Dara')
    expect(localizedField({ name_en: 'Only English' }, 'name', 'kh')).toBe('Only English')
    expect(record.name_kh).toBe('សុខ ដារ៉ា')
  })

  it('resolves department themes by stable code with global fallback', () => {
    expect(departmentThemeFor('SPORT')).toEqual(DEPARTMENT_THEMES.SPORT)
    expect(departmentThemeFor('preschool')).toEqual(DEPARTMENT_THEMES.PRESCHOOL)
    expect(departmentThemeFor('unknown')).toEqual(GLOBAL_THEME)
    expect(DEPARTMENT_THEMES.SCHOLARSHIP.accent).toBe('var(--hope-red)')
    expect(DEPARTMENT_THEMES.ENGLISH.accent).toBe('var(--hope-yellow)')
    expect(DEPARTMENT_THEMES.SPORT.onAccent).toBe('#ffffff')
    expect(DEPARTMENT_THEMES.PRESCHOOL.onAccent).toBe('#ffffff')
  })

  it('prioritizes workspace context and falls back to the authorized department', () => {
    const workspace = ref('SPORT')
    const authorized = ref('PRESCHOOL')
    const scoped = useDepartmentTheme(workspace, authorized)
    expect(scoped.theme.value.code).toBe('SPORT')
    workspace.value = null
    expect(scoped.theme.value.code).toBe('PRESCHOOL')
    authorized.value = null
    expect(scoped.theme.value.code).toBe('GLOBAL')
  })
})
