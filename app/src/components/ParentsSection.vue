<script setup lang="ts">
import { computed } from 'vue'
import { PRIVACY_URL } from '@/data/content'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'
import SectionHead from './SectionHead.vue'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value].parents)
</script>

<template>
  <section id="eltern" class="sec">
    <div class="wrap">
      <SectionHead :eyebrow="copy.eyebrow" :title="copy.title" :lead="copy.lead" />
      <ul class="parents">
        <li
          v-for="card in copy.cards"
          :key="card.id"
          class="pcard glass"
          :class="{ 'pcard--strong': card.id === 'privacy' }"
        >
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
              <template v-if="card.id === 'age'">
                <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
                <circle cx="16" cy="7" r="2" />
                <circle cx="8" cy="17" r="2" />
              </template>
              <template v-else-if="card.id === 'key'">
                <circle cx="8" cy="15" r="4" />
                <path d="M10.8 12.2 20 3M16 7l3 3" />
              </template>
              <path v-else d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" />
            </svg>
          </span>
          <h3 class="t-tl">{{ card.title }}</h3>
          <p class="t-bl muted">{{ card.text }}</p>
          <a v-if="card.id === 'privacy'" class="t-bl privacy-link" :href="PRIVACY_URL">{{
            copy.privacyLink
          }}</a>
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

.parents {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.pcard {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: var(--radius-24);
}

.pcard--strong {
  background: var(--glass-strong);
}

.ico {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 4px;
  border-radius: var(--radius-full);
  background: var(--primary-container);
  color: var(--on-primary-container);
}

.ico svg {
  width: 24px;
  height: 24px;
}

.privacy-link {
  align-self: flex-start;
  color: var(--primary);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 1159px) {
  .parents {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 599px) {
  .sec {
    padding: 48px 0;
  }
}
</style>
