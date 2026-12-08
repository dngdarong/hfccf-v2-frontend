<template>
  <section class="login-brand-panel" aria-label="HFCCF branding">
    <div class="login-brand-panel__glow login-brand-panel__glow--one" />
    <div class="login-brand-panel__glow login-brand-panel__glow--two" />
    <AppLogo />
    <div class="login-brand-panel__content">
      <p class="eyebrow">HFCCF</p>
      <h2>{{ $t('app.name') }}</h2>
      <p>{{ $t('auth.loginSubtitle') }}</p>
    </div>
    <div class="login-brand-panel__bar" aria-hidden="true"><span /><span /><span /><span /></div>
  </section>
</template>

<script setup>
import AppLogo from '../../../shared/components/AppLogo.vue'
</script>
