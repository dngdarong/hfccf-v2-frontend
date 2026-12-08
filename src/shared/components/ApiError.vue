<script setup>
defineProps({ error: { type: Object, default: null } })
</script>
<template>
  <div v-if="error" class="alert alert-error" role="alert">{{ error.message }}</div>
</template>
