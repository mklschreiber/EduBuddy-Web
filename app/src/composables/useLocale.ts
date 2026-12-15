import { readonly, ref, type Ref } from 'vue'
import type { Locale } from '@/types/i18n'
import { readPreference, writePreference } from '@/utils/preferences'

const STORAGE_KEY = 'eulino.lang'

const locale = ref<Locale>('en')
let initialized = false

const isLocale = (value: string | null | undefined): value is Locale =>
  value === 'de' || value === 'en'

export function resolveInitialLocale(stored: string | null, languages: readonly string[]): Locale {
  if (isLocale(stored)) return stored
  for (const tag of languages) {
    const primary = tag.toLowerCase().split('-')[0]
    if (isLocale(primary)) return primary
  }
  return 'en'
}

function applyLocale(value: Locale): void {
  locale.value = value
  document.documentElement.lang = value
}

function browserLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return []
  if (navigator.languages && navigator.languages.length > 0) return navigator.languages
  return navigator.language ? [navigator.language] : []
}

export function initLocale(): void {
  if (initialized) return
  initialized = true
  applyLocale(resolveInitialLocale(readPreference(STORAGE_KEY), browserLanguages()))
}

export function setLocale(value: Locale): void {
  applyLocale(value)
  writePreference(STORAGE_KEY, value)
}

export function useLocale(): { locale: Readonly<Ref<Locale>>; setLocale: (l: Locale) => void } {
  return { locale: readonly(locale), setLocale }
}
