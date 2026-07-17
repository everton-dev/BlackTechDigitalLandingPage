import { Component, computed, inject } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';

import { TranslationService } from '../../../core/i18n/translation.service';
import {
  LOCALE_OPTIONS,
  Locale,
  LocaleOption,
} from '../../../core/i18n/locale.model';

/**
 * Header language dropdown (Angular Material menu).
 *
 * Switching language performs a *router navigation* to the same page under the
 * target locale prefix (/pt ⇄ /en ⇄ /es). The localeGuard on the destination
 * route updates the TranslationService, so URL and UI language stay in sync and
 * the change is crawlable/shareable.
 */
@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [UpperCasePipe, MatButtonModule, MatMenuModule, MatIconModule],
  template: `
    <button
      mat-button
      class="lang-trigger"
      [matMenuTriggerFor]="menu"
      [attr.aria-label]="i18n.dictionary().header.languageLabel"
    >
      <span class="flag">{{ current().flag }}</span>
      <span class="code">{{ current().code | uppercase }}</span>
      <mat-icon class="chevron">expand_more</mat-icon>
    </button>

    <mat-menu #menu="matMenu" class="lang-menu">
      @for (option of options; track option.code) {
        <button
          mat-menu-item
          [class.active]="option.code === current().code"
          (click)="select(option.code)"
        >
          <span class="flag">{{ option.flag }}</span>
          <span class="label">{{ option.label }}</span>
          @if (option.code === current().code) {
            <mat-icon class="check">check</mat-icon>
          }
        </button>
      }
    </mat-menu>
  `,
  styles: [
    `
      .lang-trigger {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--btd-text);
        border: 1px solid var(--btd-border);
        border-radius: var(--btd-radius-sm);
        padding: 0 10px;
        min-width: 0;
      }
      .lang-trigger:hover {
        border-color: var(--btd-purple);
      }
      .flag {
        font-size: 1.15rem;
        line-height: 1;
      }
      .code {
        font-weight: 600;
        font-size: 0.85rem;
      }
      .chevron {
        font-size: 1.1rem;
        width: 1.1rem;
        height: 1.1rem;
      }
      button[mat-menu-item] .label {
        margin-left: 8px;
      }
      button[mat-menu-item].active .label {
        color: var(--btd-purple);
        font-weight: 600;
      }
      .check {
        margin-left: auto;
        color: var(--btd-purple);
      }
    `,
  ],
})
export class LanguageSelectorComponent {
  protected readonly i18n = inject(TranslationService);
  private readonly router = inject(Router);

  protected readonly options: readonly LocaleOption[] = LOCALE_OPTIONS;

  /** The option object matching the currently active locale. */
  protected readonly current = computed<LocaleOption>(
    () =>
      LOCALE_OPTIONS.find((o) => o.code === this.i18n.locale()) ??
      LOCALE_OPTIONS[0],
  );

  protected select(locale: Locale): void {
    if (locale === this.i18n.locale()) {
      return;
    }
    // Rebuild the current URL swapping only the leading locale segment.
    const segments = this.router.url.split('/').filter(Boolean);
    segments[0] = locale;
    this.router.navigate(['/', ...segments]);
  }
}
