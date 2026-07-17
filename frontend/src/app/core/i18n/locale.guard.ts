import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { DEFAULT_LOCALE, isLocale } from './locale.model';
import { TranslationService } from './translation.service';

/**
 * Route guard for the `:lang` path segment.
 *
 * Responsibilities:
 *  1. Validate the `:lang` segment — unknown values redirect to the default
 *     locale (e.g. /fr/... → /pt/...), preserving the rest of the path.
 *  2. Set the active locale on the TranslationService. Because guards run on
 *     the server during SSR, this guarantees the server renders the correct
 *     language for the requested URL — the core of the path-prefix SEO strategy.
 *
 * Runs on every activation, so switching language via router navigation keeps
 * the service in sync automatically.
 */
export const localeGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  const router = inject(Router);
  const i18n = inject(TranslationService);

  const lang = route.paramMap.get('lang');

  if (!isLocale(lang)) {
    // Replace the (invalid) first segment with the default locale.
    const rest = state.url.split('/').slice(2).join('/');
    return router.parseUrl(`/${DEFAULT_LOCALE}${rest ? '/' + rest : ''}`);
  }

  i18n.setLocale(lang);
  return true;
};
