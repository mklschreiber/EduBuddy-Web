<script setup lang="ts">
import { computed } from 'vue'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'
import PhoneFrame from './PhoneFrame.vue'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value])
</script>

<template>
  <section class="wrap">
    <div class="feat">
      <div class="feat-txt glass">
        <span class="eyebrow">{{ copy.lesson.eyebrow }}</span>
        <h2 class="t-hl">{{ copy.lesson.title }}</h2>
        <p class="t-bl muted">{{ copy.lesson.text }}</p>
        <ul class="checks">
          <li v-for="check in copy.lesson.checks" :key="check">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
            <span class="t-bl">{{ check }}</span>
          </li>
        </ul>
      </div>
      <div class="feat-vis" role="group" :aria-label="copy.lesson.previewLabel">
        <PhoneFrame screen="lesson" :alt="copy.screens.lesson" scale="sm" />
        <PhoneFrame
          screen="lesson-picture"
          :alt="copy.screens['lesson-picture']"
          scale="sm"
          extra-class="second"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.feat {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  padding: 40px 0;
}

.feat-txt {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 32px;
  border-radius: var(--radius-28);
  background: var(--glass-strong);
}

.checks {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}

.checks li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.checks svg {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--primary);
}

.feat-vis {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px 24px 64px;
  border-radius: var(--radius-28);
}

@media (max-width: 1159px) {
  .feat {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}

@media (max-width: 599px) {
  .feat-txt {
    padding: 24px;
  }

  .feat-vis {
    padding: 24px 12px;
  }
}
</style>
