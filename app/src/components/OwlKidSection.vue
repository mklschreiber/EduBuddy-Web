<script setup lang="ts">
import { computed } from 'vue'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value].owlKid)

const avatarClass = { lotta: 'a1', ronja: 'a2', fini: 'a3', mina: 'a4' } as const
</script>

<template>
  <section id="eulenkind" class="sec">
    <div class="wrap">
      <div class="eulk">
        <div class="feat-txt glass">
          <span class="eyebrow">{{ copy.eyebrow }}</span>
          <h2 class="t-hl">{{ copy.title }}</h2>
          <p class="t-bl muted">{{ copy.text }}</p>
        </div>
        <div class="egg-card glass">
          <svg class="egg" viewBox="0 0 240 250" role="img" :aria-label="copy.eggLabel">
            <rect
              x="14"
              y="196"
              width="212"
              height="26"
              rx="13"
              fill="var(--scene-wood)"
              stroke="var(--scene-bark)"
              stroke-width="3"
            />
            <path
              d="M172 197c10-18 26-24 42-22-6 12-18 22-42 22z"
              fill="var(--scene-leaf-b)"
              stroke="var(--scene-bark)"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <ellipse
              cx="120"
              cy="116"
              rx="64"
              ry="82"
              fill="var(--surface-container-lowest)"
              stroke="var(--scene-bark)"
              stroke-width="3"
            />
            <circle cx="92" cy="150" r="7" fill="var(--tertiary-container)" />
            <circle cx="146" cy="162" r="9" fill="var(--tertiary-container)" />
            <circle cx="132" cy="70" r="6" fill="var(--tertiary-container)" />
            <circle cx="100" cy="96" r="4" fill="var(--tertiary-container)" />
            <path
              d="M88 112l16 14-12 12 18 12"
              fill="none"
              stroke="var(--scene-bark)"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path d="M206 48l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="var(--tertiary)" />
            <path d="M32 80l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--on-primary-container)" />
          </svg>
        </div>
      </div>
      <ul class="chars" :aria-label="copy.namesLabel">
        <li v-for="character in copy.characters" :key="character.key" class="char glass">
          <span class="av" :class="avatarClass[character.key]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <template v-if="character.key === 'lotta'">
                <circle cx="11" cy="11" r="6" />
                <path d="m16 16 4 4" />
              </template>
              <path v-else-if="character.key === 'ronja'" d="M6 21V4M6 5h11l-2 3.5L17 12H6" />
              <template v-else-if="character.key === 'fini'">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 14c1 1.8 2.5 2.7 4 2.7s3-.9 4-2.7" />
                <circle cx="9" cy="10" r=".8" fill="currentColor" />
                <circle cx="15" cy="10" r=".8" fill="currentColor" />
              </template>
              <path v-else d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
            </svg>
          </span>
          <h3 class="t-tm">{{ character.name }}</h3>
          <p class="t-bm muted">{{ character.text }}</p>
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

.eulk {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  margin-bottom: 48px;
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

.egg-card {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 340px;
  padding: 32px;
  overflow: hidden;
  border-radius: var(--radius-28);
}

.egg {
  position: relative;
  z-index: 1;
  width: 240px;
  height: auto;
}

:root[data-theme='dark'] .egg {
  filter: brightness(0.8) drop-shadow(0 0 16px rgba(156, 241, 241, 0.22));
}

:root[data-theme='dark'] .egg ellipse {
  fill: #b8ad92;
}

.chars {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.char {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  border-radius: var(--radius-24);
}

.av {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 8px;
  border-radius: var(--radius-full);
}

.av svg {
  width: 24px;
  height: 24px;
}

.av.a1 {
  background: var(--primary-container);
  color: var(--on-primary-container);
}

.av.a2 {
  background: var(--secondary-container);
  color: var(--on-secondary-container);
}

.av.a3 {
  background: var(--tertiary-container);
  color: var(--on-tertiary-container);
}

.av.a4 {
  background: var(--surface-container-highest);
  color: var(--on-surface);
}

@media (max-width: 1159px) {
  .eulk {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }

  .chars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 599px) {
  .sec {
    padding: 48px 0;
  }

  .feat-txt {
    padding: 24px;
  }

  .chars {
    grid-template-columns: minmax(0, 1fr);
  }

  .egg-card {
    min-height: 280px;
  }
}
</style>
