<script setup lang="ts">
import { APP_NAME } from '@/data/content'

withDefaults(defineProps<{ size?: number }>(), { size: 40 })

const iconUrl = `${import.meta.env.BASE_URL}favicon.svg`
</script>

<template>
  <span class="app-logo">
    <img :src="iconUrl" :width="size" :height="size" alt="" />
    <span class="app-logo__name">{{ APP_NAME }}</span>
  </span>
</template>

<style scoped>
.app-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--on-surface);
  font: 500 22px/28px var(--font-brand);
  letter-spacing: 0;
}

.app-logo img {
  border-radius: 22%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
</style>
