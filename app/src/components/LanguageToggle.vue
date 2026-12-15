<script setup lang="ts">
import { computed } from 'vue'
import { siteCopy } from '@/data/site'
import { useLocale } from '@/composables/useLocale'
import type { Locale } from '@/types/i18n'

const { locale, setLocale } = useLocale()

const target = computed<Locale>(() => (locale.value === 'de' ? 'en' : 'de'))
const targetCopy = computed(() => siteCopy[target.value])
</script>

<template>
  <button
    type="button"
    class="lang"
    :lang="target"
    :aria-label="targetCopy.languageName"
    :title="targetCopy.languageName"
    @click="setLocale(target)"
  >
    {{ targetCopy.languageCode }}
  </button>
</template>

<style scoped>
.lang {
  position: relative;
  flex: none;
  min-width: 40px;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--outline);
  color: var(--on-surface);
  font: 500 12px/16px var(--font-plain);
  letter-spacing: 0.5px;
  cursor: pointer;
}

.lang::before {
  content: '';
  position: absolute;
  inset: -8px -4px;
}

.lang::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: currentColor;
  opacity: 0;
  transition: opacity 150ms;
}

.lang:hover::after {
  opacity: 0.08;
}

.lang:active::after {
  opacity: 0.1;
}
</style>
