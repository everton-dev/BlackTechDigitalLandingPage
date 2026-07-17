import { Injectable, computed, signal } from '@angular/core';
import {
  DEFAULT_LOCALE,
  Locale,
  OG_LOCALE,
  isLocale,
} from './locale.model';
import { DICTIONARIES, TranslationDictionary } from './translations';

/**
 * Signal-based internationalization service.
 *
 * Design goals (see architecture notes):
 *  - Zero external i18n dependency → minimal bundle footprint.
 *  - Reactive: components/pipes read `locale()` or `dictionary()` and update
 *    automatically when the language changes.
 *  - SSR-safe: the active locale is set by the route guard *before* rendering,
 *    so the server emits fully-translated HTML per URL (/pt, /en, /es).
 *
 * Provided in root (singleton) — it holds cross-cutting app state.
 */
@Injectable({ providedIn: 'root' })
export class TranslationService {
  /** Writable source of truth for the active locale. */
  private readonly _locale = signal<Locale>(DEFAULT_LOCALE);

  /** Public, read-only reactive view of the active locale. */
  readonly locale = this._locale.asReadonly();

  /** The active dictionary, recomputed whenever the locale changes. */
  readonly dictionary = computed<TranslationDictionary>(
    () => DICTIONARIES[this._locale()],
  );

  /** og:locale / hreflang region code for the active locale (e.g. 'pt_BR'). */
  readonly ogLocale = computed<string>(() => OG_LOCALE[this._locale()]);

  /**
   * Sets the active locale. Invalid values are ignored (defensive — the route
   * guard already validates, but this keeps the service self-contained).
   * Returns true if the locale actually changed.
   */
  setLocale(value: string | null | undefined): boolean {
    if (!isLocale(value) || value === this._locale()) {
      return false;
    }
    this._locale.set(value);
    return true;
  }

  /**
   * Resolves a dot-separated key path (e.g. 'hero.title') against the active
   * dictionary, falling back to the default locale, then to the raw key.
   *
   * Optional `params` interpolates `{placeholder}` tokens — used for messages
   * like validation.minLength ('Minimum of {min} characters').
   */
  translate(key: string, params?: Record<string, string | number>): string {
    const resolved =
      this.lookup(this._locale(), key) ??
      this.lookup(DEFAULT_LOCALE, key) ??
      key;

    return params ? this.interpolate(resolved, params) : resolved;
  }

  /** Walks the dictionary object tree following the dotted key path. */
  private lookup(locale: Locale, key: string): string | null {
    const segments = key.split('.');
    let current: unknown = DICTIONARIES[locale];

    for (const segment of segments) {
      if (current != null && typeof current === 'object' && segment in current) {
        current = (current as Record<string, unknown>)[segment];
      } else {
        return null;
      }
    }

    return typeof current === 'string' ? current : null;
  }

  /** Replaces `{token}` placeholders with the provided parameter values. */
  private interpolate(
    template: string,
    params: Record<string, string | number>,
  ): string {
    return template.replace(/\{(\w+)\}/g, (match, token: string) =>
      token in params ? String(params[token]) : match,
    );
  }
}
