<script setup lang="ts">
import { computed } from 'vue'
import { CONTACT_URL, DEVELOPER_URL, IMPRINT_URL, PRIVACY_URL } from '@/data/content'
import { siteCopy } from '@/data/site'
import { useLocale } from '@/composables/useLocale'
import AppLogo from './AppLogo.vue'

const { locale } = useLocale()
const copy = computed(() => siteCopy[locale.value].footer)

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="foot glass">
        <div class="foot-in">
          <div class="foot-brand">
            <AppLogo />
            <p class="t-bm">{{ copy.tagline }}</p>
          </div>
          <nav class="foot-links" :aria-label="copy.label">
            <a :href="IMPRINT_URL" target="_blank" rel="noopener noreferrer">{{ copy.imprint }}</a>
            <a :href="PRIVACY_URL">{{ copy.privacy }}</a>
            <a :href="CONTACT_URL">{{ copy.contact }}</a>
          </nav>
        </div>
        <p class="t-lm foot-copy">
          <a :href="DEVELOPER_URL" target="_blank" rel="noopener noreferrer"
            >© {{ year }} michael<b>schreiber.</b>net</a
          >
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  padding: 56px 0 72px;
  color: var(--on-surface);
}

.foot {
  padding: 28px 32px;
  border-radius: var(--radius-28);
}

.foot-in {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
}

.foot-brand {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.foot-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.foot-links a {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border-radius: var(--radius-full);
  color: var(--on-surface);
  font: 500 14px/20px var(--font-plain);
  letter-spacing: 0.1px;
}

.foot-copy {
  margin-top: 16px;
}

@media (max-width: 599px) {
  .foot {
    padding: 24px;
  }
}
</style>
