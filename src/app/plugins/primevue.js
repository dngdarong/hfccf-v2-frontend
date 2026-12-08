import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const HopePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: 'var(--brand-primary-soft)', 100: '#d2f5ff', 200: '#a7ebff', 300: '#6fdcff',
      400: '#2cc8f7', 500: 'var(--hope-cyan)', 600: 'var(--brand-primary-dark)', 700: '#116f9c',
      800: '#165b80', 900: '#184d6b', 950: '#103146',
    },
    colorScheme: {
      light: {
        primary: { color: 'var(--hope-cyan)', contrastColor: '#ffffff', hoverColor: 'var(--brand-primary-dark)', activeColor: '#116f9c' },
        formField: {
          background: '#ffffff', disabledBackground: 'var(--surface-muted)', filledBackground: 'var(--surface-muted)',
          filledHoverBackground: '#ffffff', filledFocusBackground: '#ffffff', borderColor: 'var(--border)',
          hoverBorderColor: '#94a3b8', focusBorderColor: 'var(--hope-cyan)', invalidBorderColor: 'var(--hope-red)',
          color: 'var(--hope-dark)', disabledColor: '#94a3b8', placeholderColor: 'var(--text-muted)',
          invalidPlaceholderColor: 'var(--hope-red)', iconColor: 'var(--text-muted)',
        },
        text: { color: 'var(--hope-dark)', hoverColor: '#0f172a', mutedColor: 'var(--text-muted)', hoverMutedColor: '#475569' },
        content: { background: '#ffffff', hoverBackground: 'var(--surface-muted)', borderColor: 'var(--border)', color: 'var(--hope-dark)', hoverColor: 'var(--hope-dark)' },
        overlay: {
          select: { background: '#ffffff', borderColor: 'var(--border)', color: 'var(--hope-dark)' },
          popover: { background: '#ffffff', borderColor: 'var(--border)', color: 'var(--hope-dark)' },
          modal: { background: '#ffffff', borderColor: 'var(--border)', color: 'var(--hope-dark)' },
        },
        list: {
          option: { focusBackground: 'var(--surface-muted)', selectedBackground: 'var(--brand-primary-soft)', selectedFocusBackground: '#d2f5ff', color: 'var(--hope-dark)', focusColor: 'var(--hope-dark)', selectedColor: 'var(--brand-primary-dark)', selectedFocusColor: '#165b80' },
          optionGroup: { background: 'var(--surface-muted)', color: '#475569' },
        },
        navigation: { itemFocusBackground: 'var(--surface-muted)', itemActiveBackground: 'var(--brand-primary-soft)', itemColor: 'var(--hope-dark)', itemFocusColor: 'var(--hope-dark)', itemActiveColor: 'var(--brand-primary-dark)' },
        tag: {
          borderRadius: '999px',
          successBackground: '#eaf7df', successColor: '#2f6d23', warnBackground: '#fff7d6', warnColor: '#806000',
          dangerBackground: '#fee9e9', dangerColor: '#a61b1b', infoBackground: 'var(--brand-primary-soft)', infoColor: '#165b80',
        },
      },
    },
  },
})

export const primeVueOptions = {
  theme: {
    preset: HopePreset,
    options: { darkModeSelector: false },
  },
}

export default HopePreset
