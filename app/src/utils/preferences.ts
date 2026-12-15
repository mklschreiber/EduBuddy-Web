export type PreferenceKey = 'eulino.theme' | 'eulino.lang'

export function readPreference(key: PreferenceKey): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writePreference(key: PreferenceKey, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Blocked storage (private mode, settings): the choice applies for this visit only.
  }
}
