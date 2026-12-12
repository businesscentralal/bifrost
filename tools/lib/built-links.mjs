import {SITE_HOST, sitePath} from './site-path.mjs';

/**
 * Cross-locale link detection for built pages, used by tools/check-built-links.mjs.
 */

/**
 * True for an item of the Docusaurus language switcher. It renders each locale as a navbar
 * dropdown (or mobile menu) anchor with target="_self", for example
 * <a href="https://docs.bifrost.origo.is/en-us/" target="_self" class="dropdown__link">.
 * Other navbar items have no target (internal) or target="_blank" (external), and content
 * links such as app cards are not dropdown or menu links.
 * @param {string} tag the opening <a ...> tag
 * @returns {boolean}
 */
export function isLanguageSwitcher(tag) {
  return /\starget="_self"/.test(tag) && /\sclass="[^"]*\b(dropdown__link|menu__link)\b/.test(tag);
}

/**
 * Lists the hrefs in a page of one locale that point at the other locale of this site.
 * @param {string} html the rendered page
 * @param {string} other the other locale path segment, for example "en-us"
 * @returns {string[]}
 */
export function crossLocaleLinks(html, other) {
  const out = [];
  for (const m of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"[^>]*>/g)) {
    const tag = m[0];
    if (isLanguageSwitcher(tag)) continue;
    if (new RegExp(`^https://docs\.bifrost\.origo\.is/${other}(/|$)`).test(m[1]) ||
        new RegExp(`^/${other}(/|$)`).test(m[1])) {
      out.push(m[1]);
    }
  }
  return out;
}

/** Generated fallback pages intentionally forward to the English locale. */
export function isForwardingPage(html) {
  return html.includes('<meta name="bifrost-forward" content="en-us">');
}

// Read generated anchor attributes, independent of ordering and quote style.
function attributes(tag) {
  const out = {};
  for (const m of tag.matchAll(/([^\s=<>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    out[m[1].toLowerCase()] = (m[2] ?? m[3] ?? m[4]).replace(
      /&(?:amp|quot|apos|lt|gt|#(\d+)|#x([0-9a-f]+));/gi,
      (entity, decimal, hex) => decimal ? String.fromCodePoint(Number(decimal)) :
        hex ? String.fromCodePoint(parseInt(hex, 16)) :
          ({'&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>'})[entity.toLowerCase()]);
  }
  return out;
}

/** Check each same-site registry app's rendered docs button on a locale apps page. */
export function appDocsLinks(html, locale, apps) {
  if (isForwardingPage(html)) return {apps: 0, failures: [], skipped: true};
  const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(m => attributes(m[0]));
  const failures = [];
  let asserted = 0;
  for (const app of apps) {
    if (!app.links?.docs || new URL(app.links.docs).hostname !== SITE_HOST) continue;
    asserted++;
    const buttons = anchors.filter(a => a['data-app-id'] === app.appId);
    if (buttons.length !== 1) {
      failures.push(`${app.appId}: expected exactly one docs button, found ${buttons.length}`);
      continue;
    }
    const button = buttons[0];
    const expected = new URL(`/${locale}${sitePath(app.links.docs)}`, `https://${SITE_HOST}`);
    let actual;
    try { actual = new URL(button.href, `https://${SITE_HOST}/${locale}/apps/`); } catch {}
    if (!button.href || !actual || !['http:', 'https:'].includes(actual.protocol) ||
        actual.host !== expected.host || actual.pathname !== expected.pathname ||
        actual.search !== expected.search || actual.hash !== expected.hash || actual.username || actual.password) {
      failures.push(`${app.appId}: expected ${expected.href}, found ${button.href ?? '(missing href)'}`);
    }
    if (button.target !== undefined && button.target !== '_self') {
      failures.push(`${app.appId}: unexpected target=${button.target}`);
    }
    if ((button.rel ?? '').toLowerCase().split(/\s+/).includes('external')) {
      failures.push(`${app.appId}: rel contains external`);
    }
  }
  return {apps: asserted, failures, skipped: false};
}
