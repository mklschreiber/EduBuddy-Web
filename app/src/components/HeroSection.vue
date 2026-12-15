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
    <div class="hero">
      <div class="hero-txt glass">
        <h1 class="t-display">{{ copy.hero.title }}</h1>
        <p class="t-bll muted lead">{{ copy.hero.lead }}</p>
        <div class="cta-row">
          <a class="btn filled" href="#download">{{ copy.hero.primaryCta }}</a>
          <a class="btn outlined" href="#so-gehts">{{ copy.hero.secondaryCta }}</a>
        </div>
        <ul class="tags" :aria-label="copy.hero.tagsLabel">
          <li v-for="tag in copy.hero.tags" :key="tag.id">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <template v-if="tag.id === 'voice'">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
              </template>
              <template v-else-if="tag.id === 'pictures'">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <circle cx="9" cy="9.5" r="1.6" />
                <path d="m21 16-5-5-8 9" />
              </template>
              <path v-else d="M12 3c-3.6 0-6.5 5-6.5 10a6.5 6.5 0 0 0 13 0c0-5-2.9-10-6.5-10z" />
            </svg>
            {{ tag.label }}
          </li>
        </ul>
      </div>

      <div class="hv" role="group" :aria-label="copy.hero.previewLabel">
        <PhoneFrame
          screen="start"
          :alt="copy.screens.start"
          scale="hero"
          extra-class="low"
          loading="eager"
          priority
        />
        <PhoneFrame
          screen="lesson"
          :alt="copy.screens.lesson"
          scale="hero"
          extra-class="second"
          loading="eager"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 48px;
  align-items: center;
  padding: 32px 0 72px;
}

.hero-txt {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  padding: 32px;
  border-radius: var(--radius-28);
}

.hero-txt h1 {
  text-wrap: balance;
}

.lead {
  max-width: 520px;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--radius-8);
  background: var(--surface-container-high);
  color: var(--on-surface);
  font: 500 14px/20px var(--font-plain);
  letter-spacing: 0.1px;
}

.tags svg {
  width: 18px;
  height: 18px;
  color: var(--primary);
}

.hv {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 32px 24px 72px;
  border-radius: var(--radius-28);
}

@media (max-width: 1159px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding-bottom: 48px;
  }

  .hv {
    padding: 32px 16px;
  }
}

@media (max-width: 599px) {
  .hero-txt {
    padding: 24px;
  }

  .hv {
    padding: 24px 12px 40px;
  }
}
</style>
