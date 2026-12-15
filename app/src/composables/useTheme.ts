import { readonly, ref, type Ref } from 'vue'
import type { Theme } from '@/types/i18n'
import { readPreference, writePreference } from '@/utils/preferences'

const STORAGE_KEY = 'eulino.theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const THEME_COLOR: Record<Theme, string> = { light: '#cdeff0', dark: '#0b1f26' }

const theme = ref<Theme>('light')
let initialized = false
let followsSystem = false

export function resolveInitialTheme(stored: string | null, prefersDark: boolean): Theme {
  if (stored === 'light' || stored === 'dark') return stored
  return prefersDark ? 'dark' : 'light'
}

function applyTheme(value: Theme): void {
  theme.value = value
  const root = document.documentElement
  root.dataset.theme = value
  root.style.colorScheme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[value])
}

export function initTheme(): void {
  if (initialized) return
  initialized = true
  const stored = readPreference(STORAGE_KEY)
  const media = typeof window.matchMedia === 'function' ? window.matchMedia(DARK_QUERY) : null
  applyTheme(resolveInitialTheme(stored, media?.matches ?? false))
  if (stored !== 'light' && stored !== 'dark' && media) {
    followsSystem = true
    media.addEventListener('change', (event) => {
      if (followsSystem) applyTheme(event.matches ? 'dark' : 'light')
    })
  }
}

export function setTheme(value: Theme): void {
  followsSystem = false
  applyTheme(value)
  writePreference(STORAGE_KEY, value)
}

export function toggleTheme(): void {
  setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

export function useTheme(): { theme: Readonly<Ref<Theme>>; toggleTheme: () => void } {
  return { theme: readonly(theme), toggleTheme }
}
