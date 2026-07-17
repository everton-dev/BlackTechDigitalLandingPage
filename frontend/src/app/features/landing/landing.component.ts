import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

import { TranslationService } from '../../core/i18n/translation.service';
import { SeoService } from '../../core/seo/seo.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { ProductCopy } from '../../core/i18n/translations/translation-keys.model';
import { LeadFormComponent } from './sections/lead-form/lead-form.component';

interface ProductView extends ProductCopy {
  readonly id: 'realEstate' | 'music' | 'martialArts';
  readonly icon: string;
}

/**
 * Landing page container. Composes all marketing sections into a single,
 * mobile-first scannable page. Reads copy reactively from the dictionary so it
 * re-renders on language change, and applies SEO tags on init.
 *
 * The lead form's submission wiring is completed in Task 4; here it is
 * structurally present with fields + i18n so the layout is final.
 */
@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, MatIconModule, TranslatePipe, LeadFormComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent implements OnInit {
  protected readonly i18n = inject(TranslationService);
  private readonly seo = inject(SeoService);

  /** Product cards derived from the active dictionary + static icons/ids. */
  protected readonly products = computed<ProductView[]>(() => {
    const p = this.i18n.dictionary().products;
    return [
      { id: 'realEstate', icon: 'apartment', ...p.realEstate },
      { id: 'music', icon: 'music_note', ...p.music },
      { id: 'martialArts', icon: 'sports_martial_arts', ...p.martialArts },
    ];
  });

  protected readonly steps = computed(
    () => this.i18n.dictionary().howItWorks.steps,
  );

  protected readonly pricingFeatures = computed(() => {
    const f = this.i18n.dictionary().pricing.features;
    return [f.whiteLabel, f.updates, f.support, f.hosting];
  });

  ngOnInit(): void {
    // Locale is already set by the route guard; apply SEO for the home page.
    this.seo.update({ path: '' });
  }
}
