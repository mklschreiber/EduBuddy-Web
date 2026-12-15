<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import PrivacyNotice from './components/PrivacyNotice.vue'
import SiteFooter from './components/SiteFooter.vue'
import { PRIVACY_PAGE_TITLE, privacyNotices } from './data/privacy'
</script>

<template>
  <SiteHeader variant="page" />
  <main class="privacy">
    <div class="wrap privacy__inner">
      <h1 class="t-display">{{ PRIVACY_PAGE_TITLE }}</h1>
      <nav class="privacy__languages" aria-label="Language / Sprache">
        <a
          v-for="n in privacyNotices"
          :key="n.lang"
          :href="`#${n.lang}`"
          :hreflang="n.lang"
          :lang="n.lang"
          >{{ n.languageName }}</a
        >
      </nav>
      <PrivacyNotice v-for="n in privacyNotices" :key="n.lang" :notice="n" />
    </div>
  </main>
  <SiteFooter />
</template>

<style scoped>
:global(body) {
  background: var(--surface);
}

.privacy {
  flex: 1;
  padding-top: clamp(32px, 6vw, 64px);
  padding-bottom: clamp(24px, 4vw, 40px);
}

.privacy__inner {
  max-width: 760px;
}

.privacy h1 {
  color: var(--on-surface);
  overflow-wrap: break-word;
  hyphens: auto;
}

.privacy__languages {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.privacy__languages a {
  padding: 6px 16px;
  border: 1px solid var(--outline-variant);
  border-radius: var(--radius-full);
  background: var(--surface-container-low);
  color: var(--on-surface);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
}

.privacy__languages a:hover {
  background: var(--surface-container);
}
</style>
