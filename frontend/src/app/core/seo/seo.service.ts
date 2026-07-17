import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import {
  Locale,
  OG_LOCALE,
  SUPPORTED_LOCALES,
} from '../i18n/locale.model';
import { TranslationService } from '../i18n/translation.service';

export interface SeoPageData {
  /** Route path *without* the locale prefix, e.g. '' for home, 'privacy' etc. */
  readonly path?: string;
  /** Overrides the dictionary meta.title when provided. */
  readonly title?: string;
  /** Overrides the dictionary meta.description when provided. */
  readonly description?: string;
  /** Absolute or root-relative Open Graph image URL. */
  readonly image?: string;
}

/**
 * Centralized SEO / social-metadata service.
 *
 * Emits title, description, canonical, Open Graph, Twitter Card and — key for
 * the path-prefix i18n strategy — hreflang alternate links for every locale.
 *
 * All output is written to the document <head>, which is fully populated during
 * SSR, so search engines and social crawlers see correct, localized metadata
 * without executing client JavaScript.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly titleService = inject(Title);
  private readonly i18n = inject(TranslationService);
  private readonly document = inject(DOCUMENT);

  private static readonly DEFAULT_OG_IMAGE = '/og-image.png';

  /**
   * Applies all SEO tags for the current page and active locale.
   * Call this from the page component (or a route data resolver) after the
   * locale guard has set the language.
   */
  update(data: SeoPageData = {}): void {
    const dict = this.i18n.dictionary();
    const locale = this.i18n.locale();

    const title = data.title ?? dict.meta.title;
    const description = data.description ?? dict.meta.description;
    const path = this.normalizePath(data.path);
    const canonical = this.absoluteUrl(`/${locale}${path}`);
    const image = this.absoluteUrl(data.image ?? SeoService.DEFAULT_OG_IMAGE);

    // --- Document language (SSR-safe): keep <html lang> in sync per locale ---
    this.document.documentElement.setAttribute('lang', locale);

    // --- Primary tags ---
    this.titleService.setTitle(title);
    this.setName('description', description);

    // --- Canonical ---
    this.setLink('canonical', canonical);

    // --- Open Graph ---
    this.setProperty('og:type', 'website');
    this.setProperty('og:site_name', dict.header.brand);
    this.setProperty('og:title', title);
    this.setProperty('og:description', description);
    this.setProperty('og:url', canonical);
    this.setProperty('og:image', image);
    this.setProperty('og:image:alt', dict.meta.ogImageAlt);
    this.setProperty('og:locale', OG_LOCALE[locale]);
    this.setAlternateOgLocales(locale);

    // --- Twitter Card ---
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', title);
    this.setName('twitter:description', description);
    this.setName('twitter:image', image);

    // --- hreflang alternates (multilingual SEO) ---
    this.setHreflangAlternates(path);
  }

  /** Emits <link rel="alternate" hreflang="..."> for each locale + x-default. */
  private setHreflangAlternates(path: string): void {
    this.removeManagedLinks('alternate');

    for (const locale of SUPPORTED_LOCALES) {
      this.appendLink({
        rel: 'alternate',
        hreflang: locale,
        href: this.absoluteUrl(`/${locale}${path}`),
      });
    }

    // x-default points at the default locale for unmatched users/crawlers.
    this.appendLink({
      rel: 'alternate',
      hreflang: 'x-default',
      href: this.absoluteUrl(`/${SUPPORTED_LOCALES[0]}${path}`),
    });
  }

  /** og:locale:alternate for the non-active locales. */
  private setAlternateOgLocales(active: Locale): void {
    this.meta.removeTag("property='og:locale:alternate'");
    for (const locale of SUPPORTED_LOCALES) {
      if (locale !== active) {
        this.meta.addTag({
          property: 'og:locale:alternate',
          content: OG_LOCALE[locale],
        });
      }
    }
  }

  // --- Low-level helpers -----------------------------------------------------

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  /** Idempotently sets a singleton <link rel="..."> (e.g. canonical). */
  private setLink(rel: string, href: string): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private appendLink(attrs: Record<string, string>): void {
    const link = this.document.createElement('link');
    for (const [key, value] of Object.entries(attrs)) {
      link.setAttribute(key, value);
    }
    // Mark as managed so we can clear stale ones on the next navigation.
    link.setAttribute('data-seo-managed', attrs['rel']);
    this.document.head.appendChild(link);
  }

  private removeManagedLinks(rel: string): void {
    const stale = this.document.head.querySelectorAll(
      `link[data-seo-managed="${rel}"]`,
    );
    stale.forEach((node) => node.remove());
  }

  private normalizePath(path?: string): string {
    if (!path) return '';
    const trimmed = path.replace(/^\/+|\/+$/g, '');
    return trimmed ? `/${trimmed}` : '';
  }

  private absoluteUrl(pathOrUrl: string): string {
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const base = environment.siteUrl.replace(/\/+$/, '');
    const suffix = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
    return `${base}${suffix}`;
  }
}
