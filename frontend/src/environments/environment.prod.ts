/**
 * Production environment configuration.
 * NOTE: siteUrl must match the real public domain so canonical/hreflang tags
 * and Open Graph URLs are correct for search engines and social crawlers.
 */
export const environment = {
  production: true,
  siteUrl: 'https://blacktech.digital',
  /** Relative path: Nginx reverse-proxies /api to the .NET container. */
  apiUrl: '/api',
};
