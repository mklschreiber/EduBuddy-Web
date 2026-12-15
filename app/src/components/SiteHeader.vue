<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { siteCopy } from '@/data/site'
import { useLocale } from '@/composables/useLocale'
import AppLogo from './AppLogo.vue'
import LanguageToggle from './LanguageToggle.vue'
import ThemeSwitch from './ThemeSwitch.vue'

const props = defineProps<{ variant: 'landing' | 'page' }>()

const { locale } = useLocale()
const copy = computed(() => siteCopy[locale.value].nav)
const isLanding = computed(() => props.variant === 'landing')
const brandHref = computed(() => (isLanding.value ? '#top' : import.meta.env.BASE_URL))
const brandLabel = computed(() => (isLanding.value ? copy.value.brandTop : copy.value.brandHome))
const menuLinks = computed(() => [...copy.value.links, copy.value.download])

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function toggleMenu(): void {
  menuOpen.value = !menuOpen.value
}

function closeMenu(): void {
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || !menuOpen.value) return
  closeMenu()
  menuButton.value?.focus()
}

let desktopQuery: MediaQueryList | null = null

function onDesktopChange(event: MediaQueryListEvent): void {
  if (event.matches) closeMenu()
}

onMounted(() => {
  if (!isLanding.value) return
  document.addEventListener('keydown', onKeydown)
  if (typeof window.matchMedia === 'function') {
    desktopQuery = window.matchMedia('(min-width: 1160px)')
    desktopQuery.addEventListener('change', onDesktopChange)
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  desktopQuery?.removeEventListener('change', onDesktopChange)
})
</script>

<template>
  <header class="site-header wrap">
    <div class="nav glass">
      <a class="brand" :href="brandHref" :aria-label="brandLabel"><AppLogo /></a>
      <nav v-if="isLanding" class="nav-links" :aria-label="copy.label">
        <a v-for="link in copy.links" :key="link.anchor" :href="`#${link.anchor}`">{{
          link.label
        }}</a>
      </nav>
      <div class="nav-end">
        <LanguageToggle v-if="isLanding" />
        <ThemeSwitch />
        <button
          v-if="isLanding"
          ref="menuButton"
          type="button"
          class="menu-btn"
          :aria-label="copy.menu"
          :aria-expanded="menuOpen"
          aria-controls="site-menu"
          @click="toggleMenu"
        >
          <svg
            v-if="menuOpen"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </div>
    <div v-if="isLanding" class="menu-wrap">
      <nav v-show="menuOpen" id="site-menu" class="menu-pan" :aria-label="copy.menu">
        <a
          v-for="link in menuLinks"
          :key="link.anchor"
          :href="`#${link.anchor}`"
          @click="closeMenu"
          >{{ link.label }}</a
        >
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  padding-top: 12px;
}

.nav {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
  padding: 0 10px 0 20px;
  border-radius: var(--radius-full);
}

.brand {
  display: flex;
  align-items: center;
  border-radius: var(--radius-full);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-links a {
  position: relative;
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border-radius: var(--radius-full);
  color: var(--on-surface-variant);
  font: 500 14px/20px var(--font-plain);
  letter-spacing: 0.1px;
}

.nav-links a::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: currentColor;
  opacity: 0;
  transition: opacity 150ms;
}

.nav-links a:hover::before {
  opacity: 0.08;
}

.nav-end {
  display: flex;
  align-items: center;
  gap: 6px;
}

.menu-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--on-surface);
  cursor: pointer;
}

.menu-btn:hover {
  background: rgba(127, 127, 127, 0.12);
}

.menu-btn svg {
  width: 24px;
  height: 24px;
}

.menu-wrap {
  position: relative;
  height: 0;
}

.menu-pan {
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-28);
  background: rgba(255, 255, 255, 0.72);
  -webkit-backdrop-filter: blur(24px) saturate(1.7);
  backdrop-filter: blur(24px) saturate(1.7);
  box-shadow: var(--glass-shadow);
}

:root[data-theme='dark'] .menu-pan {
  background: rgba(20, 30, 29, 0.72);
}

.menu-pan a {
  display: flex;
  align-items: center;
  height: 52px;
  padding: 0 20px;
  border-radius: var(--radius-full);
  color: var(--on-surface);
  font: 500 16px/24px var(--font-plain);
}

.menu-pan a:hover {
  background: rgba(127, 127, 127, 0.12);
}

@media (max-width: 1159px) {
  .nav-links {
    display: none;
  }

  .menu-btn {
    display: inline-flex;
  }
}

@media (min-width: 1160px) {
  .menu-pan {
    display: none !important;
  }
}

@media (max-width: 599px) {
  .nav {
    padding: 0 8px 0 16px;
  }
}

@media (max-width: 359px) {
  .brand :deep(.app-logo__name) {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
}
</style>
