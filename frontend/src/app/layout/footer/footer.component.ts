import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../core/i18n/translation.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

/** Site footer: brand tagline, section links and copyright. */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly i18n = inject(TranslationService);

  /** Current year for the copyright line (SSR-safe: computed once at render). */
  protected readonly year = new Date().getFullYear();

  protected homeLink(): string[] {
    return ['/', this.i18n.locale()];
  }
}
