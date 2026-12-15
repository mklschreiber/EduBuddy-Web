<script setup lang="ts">
import { computed } from 'vue'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'
import SectionHead from './SectionHead.vue'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value].steps)
</script>

<template>
  <section id="so-gehts" class="sec">
    <div class="wrap">
      <SectionHead :eyebrow="copy.eyebrow" :title="copy.title" :lead="copy.lead" />
      <ul class="steps">
        <li v-for="step in copy.items" :key="step.id" class="stp glass">
          <span class="ico">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path v-if="step.id === 'sign'" d="M12 3v18M4 5h12l3 3-3 3H4zM20 13H8l-3 3 3 3h12z" />
              <template v-else-if="step.id === 'talk'">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
              </template>
              <path v-else d="M12 3c-3.6 0-6.5 5-6.5 10a6.5 6.5 0 0 0 13 0c0-5-2.9-10-6.5-10z" />
            </svg>
          </span>
          <h3 class="t-tl">{{ step.title }}</h3>
          <p class="t-bl muted">{{ step.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.sec {
  padding: 64px 0;
  scroll-margin-top: 88px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.stp {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: var(--radius-24);
}

.ico {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 4px;
  border-radius: var(--radius-full);
  background: var(--secondary-container);
  color: var(--on-secondary-container);
}

.ico svg {
  width: 24px;
  height: 24px;
}

@media (max-width: 1159px) {
  .steps {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 599px) {
  .sec {
    padding: 48px 0;
  }
}
</style>
