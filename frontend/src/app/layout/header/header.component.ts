import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { TranslationService } from '../../core/i18n/translation.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { LanguageSelectorComponent } from './language-selector/language-selector.component';

/**
 * Sticky, mobile-first site header.
 *  - Brand → home of the active locale.
 *  - Desktop: inline anchor nav + language selector + CTA.
 *  - Mobile: hamburger toggles a full-width dropdown panel; language selector
 *    stays visible in the bar for quick switching.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    TranslatePipe,
    LanguageSelectorComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly i18n = inject(TranslationService);

  /** Mobile menu open/closed. */
  protected readonly menuOpen = signal(false);

  /** Header gains a solid background once the page is scrolled. */
  protected readonly scrolled = signal(false);

  protected readonly navLinks = [
    { fragment: 'products', key: 'header.nav.products' },
    { fragment: 'how-it-works', key: 'header.nav.howItWorks' },
    { fragment: 'pricing', key: 'header.nav.pricing' },
    { fragment: 'contact', key: 'header.nav.contact' },
  ] as const;

  /** Home route for the active locale, e.g. ['/pt']. */
  protected homeLink(): string[] {
    return ['/', this.i18n.locale()];
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set((globalThis.scrollY ?? 0) > 8);
  }
}
