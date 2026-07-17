import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from '../../core/i18n/translation.service';

/**
 * Template sugar for the TranslationService: `{{ 'hero.title' | translate }}`.
 *
 * Declared `pure: false` on purpose. Pure pipes only re-run when their input
 * reference changes; since the locale lives in a signal (not passed as an
 * input), an impure pipe is required to react to language switches. The cost is
 * negligible for a static landing page and mirrors the ergonomics of
 * established i18n libraries.
 *
 * For interpolated strings pass a params object:
 *   {{ 'leadForm.validation.minLength' | translate:{ min: 3 } }}
 */
@Pipe({ name: 'translate', standalone: true, pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(TranslationService);

  transform(key: string, params?: Record<string, string | number>): string {
    return this.i18n.translate(key, params);
  }
}
