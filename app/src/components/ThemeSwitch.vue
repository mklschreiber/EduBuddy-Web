<script setup lang="ts">
import { computed } from 'vue'
import { siteCopy } from '@/data/site'
import { useLocale } from '@/composables/useLocale'
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
const { locale } = useLocale()

const copy = computed(() => siteCopy[locale.value].theme)
const isDark = computed(() => theme.value === 'dark')
</script>

<template>
  <button
    type="button"
    class="sw"
    :class="{ on: isDark }"
    role="switch"
    :aria-checked="isDark"
    :aria-label="copy.label"
    :title="copy.title"
    @click="toggleTheme"
  >
    <span class="sw-h">
      <svg v-if="isDark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
      </svg>
      <svg
        v-else
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"
        />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.sw {
  position: relative;
  flex: none;
  width: 56px;
  height: 32px;
  padding: 0;
  border: 2px solid var(--outline);
  border-radius: var(--radius-full);
  background: var(--surface-container-highest);
  cursor: pointer;
  transition:
    background-color 0.25s,
    border-color 0.25s;
}

.sw::before {
  content: '';
  position: absolute;
  inset: -8px -4px;
}

.sw-h {
  position: absolute;
  top: 2px;
  left: 2px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--outline);
  color: var(--surface);
  transition:
    left 0.25s var(--emph),
    background-color 0.25s,
    color 0.25s;
}

.sw-h svg {
  width: 15px;
  height: 15px;
}

.sw.on {
  border-color: var(--primary);
  background: var(--primary);
}

.sw.on .sw-h {
  left: 26px;
  background: var(--on-primary);
  color: var(--primary);
}

.sw:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}
</style>
