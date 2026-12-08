<script setup>
import { useI18n } from 'vue-i18n'
import { htmlLanguageCode } from '../utils/localeLanguage'
const { locale } = useI18n()
function setLocale(value) {
  locale.value = value
  localStorage.setItem('hfccf.locale', value)
  document.documentElement.lang = htmlLanguageCode(value)
  document.documentElement.classList.toggle('locale-kh', value === 'kh')
}
</script>
<template>
  <div class="language-switcher" role="group" :aria-label="$t('language.label')">
    <button type="button" :class="{ active: locale === 'en' }" @click="setLocale('en')">English</button>
    <button type="button" :class="{ active: locale === 'kh' }" @click="setLocale('kh')">ខ្មែរ</button>
  </div>
</template>
