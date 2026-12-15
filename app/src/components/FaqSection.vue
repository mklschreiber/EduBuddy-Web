<script setup lang="ts">
import { computed } from 'vue'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'
import SectionHead from './SectionHead.vue'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value].faq)
</script>

<template>
  <section id="faq" class="sec">
    <div class="wrap">
      <SectionHead :eyebrow="copy.eyebrow" :title="copy.title" />
      <div class="faq-l">
        <details
          v-for="(item, index) in copy.items"
          :key="item.id"
          class="faq glass"
          :open="index === 0"
        >
          <summary>
            <span>{{ item.question }}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <p class="t-bl muted">{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sec {
  padding: 64px 0;
  scroll-margin-top: 88px;
}

.faq-l {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 800px;
}

.faq {
  border-radius: var(--radius-20);
}

.faq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 56px;
  padding: 12px 20px;
  border-radius: var(--radius-20);
  font: 500 16px/24px var(--font-brand);
  letter-spacing: 0.15px;
  list-style: none;
  cursor: pointer;
}

.faq summary::-webkit-details-marker {
  display: none;
}

.faq summary svg {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--on-surface-variant);
  transition: transform 300ms var(--emph);
}

.faq[open] summary svg {
  transform: rotate(180deg);
}

.faq p {
  padding: 0 20px 20px;
}

@media (max-width: 599px) {
  .sec {
    padding: 48px 0;
  }
}
</style>
