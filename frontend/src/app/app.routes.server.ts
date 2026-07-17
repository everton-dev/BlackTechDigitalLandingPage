import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * SSR render strategy. Every route is server-rendered on demand so each
 * localized URL (/pt, /en, /es) is delivered fully translated to crawlers.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
