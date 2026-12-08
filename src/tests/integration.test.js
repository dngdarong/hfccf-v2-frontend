import { describe, expect, it } from 'vitest'
import i18n from '../app/plugins/i18n'
import router from '../app/router'
import { apiError, apiOrigin, http } from '../shared/services/http'
import { primeVueOptions } from '../app/plugins/primevue'

describe('frontend integration contracts', () => {
  it('keeps the CSRF origin separate from the versioned API base', () => {
    expect(apiOrigin).toBe('http://127.0.0.1:8001')
    expect(http.defaults.baseURL).toBe('http://127.0.0.1:8001/api/v1')
    expect(http.defaults.withCredentials).toBe(true)
    expect(http.defaults.withXSRFToken).toBe(true)
  })

  it('forces the HFCCF PrimeVue theme to remain light', () => {
    expect(primeVueOptions.theme.options.darkModeSelector).toBe(false)
  })

  it('declares protected routes and internal redirect metadata', () => {
    expect(router.resolve('/users').meta.permission).toBe('users.read')
    expect(router.resolve('/dashboard').meta.auth).toBe(true)
    expect(router.resolve('/dashboard').meta.theme).toBe('global')
    expect(router.resolve('/profile').meta.theme).toBe('global')
    expect(router.resolve('/users').meta.theme).toBe('department')
    expect(router.resolve('/login?redirect=%2Fusers').query.redirect).toBe('/users')
  })

  it('normalizes session and validation error statuses without replaying requests', () => {
    expect(apiError({ response: { status: 401, data: {} } }).status).toBe(401)
    expect(apiError({ response: { status: 403, data: {} } }).status).toBe(403)
    expect(apiError({ response: { status: 419, data: {} } }).status).toBe(419)
    expect(apiError({ response: { status: 422, data: { errors: [{ message: 'Invalid field' }] } } }).message).toBe('Invalid field')
  })

  it('has translated labels for both implemented locales', () => {
    for (const locale of ['en', 'kh']) {
      expect(i18n.global.t('nav.dashboard', {}, locale)).not.toBe('nav.dashboard')
      expect(i18n.global.t('users.title', {}, locale)).not.toBe('users.title')
      expect(i18n.global.t('errors.forbidden', {}, locale)).not.toBe('errors.forbidden')
    }
  })

  it('compiles and renders the email placeholder in both locales', () => {
    expect(i18n.global.t('auth.emailPlaceholder', {}, 'en')).toBe('name@example.org')
    expect(i18n.global.t('auth.emailPlaceholder', {}, 'kh')).toBe('name@example.org')
  })

  it('compiles every implemented locale leaf without a message syntax error', () => {
    const leaves = (value, prefix = '') => Object.entries(value).flatMap(([key, child]) => {
      const path = prefix ? `${prefix}.${key}` : key
      return child && typeof child === 'object' ? leaves(child, path) : [path]
    })
    for (const locale of ['en', 'kh']) {
      for (const path of leaves(i18n.global.getLocaleMessage(locale))) {
        expect(() => i18n.global.t(path, {}, locale), `${locale}:${path}`).not.toThrow()
      }
    }
  })

  it('provides localized feedback messages in both locales', () => {
    for (const locale of ['en', 'kh']) {
      expect(i18n.global.t('feedback.confirm.cancel', {}, locale)).not.toBe('feedback.confirm.cancel')
      expect(i18n.global.t('feedback.notifications.success', {}, locale)).not.toBe('feedback.notifications.success')
    }
  })
})
