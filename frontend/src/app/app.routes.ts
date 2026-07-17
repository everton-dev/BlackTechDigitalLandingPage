import { Routes } from '@angular/router';
import { DEFAULT_LOCALE } from './core/i18n/locale.model';
import { localeGuard } from './core/i18n/locale.guard';

/**
 * Path-prefix i18n routing.
 *
 *   ''            → redirect to /pt (default locale)
 *   ':lang'       → locale shell, validated + activated by localeGuard
 *     ''          → landing page
 *   '**'          → redirect unknown paths to the default locale home
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: `/${DEFAULT_LOCALE}`,
  },
  {
    path: ':lang',
    canActivate: [localeGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/landing/landing.component').then(
            (m) => m.LandingComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: `/${DEFAULT_LOCALE}`,
  },
];
