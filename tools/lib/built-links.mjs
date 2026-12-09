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
