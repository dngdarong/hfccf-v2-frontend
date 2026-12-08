export const GLOBAL_THEME = {
  code: 'GLOBAL',
  accent: 'var(--hope-cyan)',
  accentSoft: 'var(--brand-primary-soft)',
  accentForeground: 'var(--brand-primary-dark)',
  accentHover: '#165b80',
  accentBorder: 'var(--hope-cyan)',
  accentFocus: 'rgba(0,174,239,.18)',
  onAccent: '#ffffff',
}

export const DEPARTMENT_THEMES = Object.freeze({
  SPORT: { code: 'SPORT', accent: 'var(--hope-cyan)', accentSoft: '#e8f8fd', accentForeground: '#165b80', accentHover: '#165b80', accentBorder: '#00aeef', accentFocus: 'rgba(0,174,239,.18)', onAccent: '#ffffff' },
  PRESCHOOL: { code: 'PRESCHOOL', accent: 'var(--hope-lime)', accentSoft: '#f1f9e9', accentForeground: '#2f6d23', accentHover: '#2f6d23', accentBorder: '#8dc63f', accentFocus: 'rgba(141,198,63,.22)', onAccent: '#ffffff' },
  ENGLISH: { code: 'ENGLISH', accent: 'var(--hope-yellow)', accentSoft: '#fff9df', accentForeground: '#806000', accentHover: '#806000', accentBorder: '#fdc116', accentFocus: 'rgba(253,193,22,.24)', onAccent: '#ffffff' },
  SCHOLARSHIP: { code: 'SCHOLARSHIP', accent: 'var(--hope-red)', accentSoft: '#fff0f0', accentForeground: '#a61b1b', accentHover: '#8c151b', accentBorder: '#ed1c24', accentFocus: 'rgba(237,28,36,.18)', onAccent: '#ffffff' },
})

export function departmentThemeFor(code) {
  return DEPARTMENT_THEMES[String(code || '').toUpperCase()] || GLOBAL_THEME
}
