import { Locale } from '../locale.model';
import { TranslationDictionary } from './translation-keys.model';
import { PT } from './pt';
import { EN } from './en';
import { ES } from './es';

/** Registry mapping every supported locale to its (compile-time-checked) dictionary. */
export const DICTIONARIES: Record<Locale, TranslationDictionary> = {
  pt: PT,
  en: EN,
  es: ES,
};

export type { TranslationDictionary } from './translation-keys.model';
