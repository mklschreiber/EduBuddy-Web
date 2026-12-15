import type { Locale, Theme } from '@/types/i18n'
import type { ScreenId } from '@/types/landing'

export const APP_NAME = 'Eulino'
export const MASCOT_NAME = 'Elly'
export const DEVELOPER_NAME = 'Michael Schreiber'
export const DEVELOPER_URL = 'https://www.michaelschreiber.net'
export const IMPRINT_URL = 'https://www.michaelschreiber.net/#/imprint'

/** The privacy notice page (EDU-45); `/privacy` redirects here on GitHub Pages. */
export const PRIVACY_URL = `${import.meta.env.BASE_URL}privacy/`

export const CONTACT_EMAIL = 'info@michaelschreiber.net'
export const CONTACT_URL = `mailto:${CONTACT_EMAIL}`

/** Eulino's App Store product page (Apple ID 6843583268, user decision EDU-81 O1). */
export const APP_STORE_URL = 'https://apps.apple.com/app/id6843583268'

export const screenUrl = (id: ScreenId, theme: Theme): string =>
  `${import.meta.env.BASE_URL}screens/${id}-${theme}.webp`

export const appStoreBadgeUrl = (locale: Locale): string =>
  `${import.meta.env.BASE_URL}badges/app-store-${locale}.svg`
