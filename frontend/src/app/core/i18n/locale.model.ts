/**
 * Single source of truth for supported locales.
 * Portuguese (pt) is the default and fallback locale (Brazil-first market).
 */

export const SUPPORTED_LOCALES = ['pt', 'en', 'es'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'pt';

/** Narrowing type-guard used by the route guard and the translation service. */
export function isLocale(value: string | null | undefined): value is Locale {
  return value != null && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/** Maps our short locale codes to Open Graph `og:locale` / hreflang region codes. */
export const OG_LOCALE: Record<Locale, string> = {
  pt: 'pt_BR',
  en: 'en_US',
  es: 'es_ES',
};

export interface LocaleOption {
  readonly code: Locale;
  /** Native language name shown in the header dropdown. */
  readonly label: string;
  /** Flag emoji for a lightweight visual cue (no image asset needed). */
  readonly flag: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];
