<script setup lang="ts">
import { computed } from 'vue'
import { APP_STORE_URL, appStoreBadgeUrl } from '@/data/content'
import { landingCopy } from '@/data/landing'
import { useLocale } from '@/composables/useLocale'

const { locale } = useLocale()
const copy = computed(() => landingCopy[locale.value].download)
const badgeUrl = computed(() => appStoreBadgeUrl(locale.value))
</script>

<template>
  <section id="download" class="sec">
    <div class="wrap">
      <div class="cta glass">
        <div class="cta-txt">
          <h2 class="t-hl">{{ copy.title }}</h2>
          <p class="t-bll">{{ copy.text }}</p>
          <a class="badge" :href="APP_STORE_URL" target="_blank" rel="noopener noreferrer">
            <img :src="badgeUrl" :alt="copy.badgeAlt" width="144" height="48" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sec {
  padding: 64px 0;
  scroll-margin-top: 88px;
}

.cta {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  padding: 48px;
  border-radius: var(--radius-28);
  color: var(--on-surface);
}

.cta-txt {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Apple badge rules: unmodified, 48 px high, clear space of at least 12 px on every side. */
.badge {
  align-self: flex-start;
  border-radius: 8px;
}

.badge img {
  width: auto;
  height: 48px;
}

@media (max-width: 599px) {
  .sec {
    padding: 48px 0;
  }

  .cta {
    padding: 24px;
  }
}
</style>
