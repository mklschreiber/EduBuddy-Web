<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; lead?: string }>()
</script>

<template>
  <div class="sec-head glass">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 class="t-hl">{{ title }}</h2>
    <p v-if="lead" class="t-bl muted">{{ lead }}</p>
  </div>
</template>

<style scoped>
.sec-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 640px;
  margin-bottom: 40px;
  padding: 24px 28px;
  border-radius: var(--radius-24);
}

@media (max-width: 599px) {
  .sec-head {
    padding: 20px;
  }
}
</style>
