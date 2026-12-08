<script setup>
import logoUrl from '../../assets/logos/hfccf-logo.png'

defineProps({
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <img class="app-logo" :class="{ 'app-logo--compact': compact }" :src="logoUrl" alt="HFCCF - Hope for Cambodian Children Foundation" />
</template>
