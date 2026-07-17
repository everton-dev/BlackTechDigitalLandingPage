/**
 * Development environment configuration.
 * Values here are safe defaults for local development.
 * Production values live in environment.prod.ts and are injected at build time.
 */
export const environment = {
  production: false,
  /** Absolute site URL used to build canonical + hreflang alternate links. */
  siteUrl: 'http://localhost:4200',
  /** Base URL of the .NET 10 lead-capture API (proxied by Nginx to /api in prod). */
  apiUrl: 'http://localhost:5080/api',
};
