/**
 * data/apps.json (also published as /apps.json) stores absolute en-us URLs for pages on this site.
 * Rendered pages must stay in the reader's language, so a URL on this site becomes a locale-less
 * site path (Docusaurus Link adds the current locale's baseUrl). Other hosts stay unchanged.
 */
export const SITE_HOST = 'docs.bifrost.origo.is';

export function sitePath(url) {
  try {
    const u = new URL(url);
    if (u.hostname !== SITE_HOST) return url;
    return (u.pathname.replace(/^\/(en-us|is-is)(?=\/|$)/, '') || '/') + u.search + u.hash;
  } catch {
    return url;
  }
}
