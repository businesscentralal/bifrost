/**
 * File links in a page that has no Icelandic copy.
 *
 * A page without an Icelandic copy is shown in English on the Icelandic site. A link from it that
 * starts with `./` or `../` is resolved against the folder of the English file only, while the
 * Icelandic site knows a target that has an Icelandic copy by its Icelandic file. The link is then
 * left as written and answers 404 on /is-is/. A bare link (`x.md`, `usage/x.md`) is also tried against
 * the content folders, so it resolves from a page at the top of its instance and can fail from a page
 * in a subfolder. The check asks for a site path (`/app/usage/x/`) in every case: one rule, and it
 * works in both languages wherever the page is.
 */
import path from 'node:path';

/** Relative links to a Markdown file in `text`: no leading `/`, no scheme, target ends in .md or .mdx. */
export function fileLinks(text) {
  const withoutCode = text.replace(/^(```|~~~)[\s\S]*?^\1[^\n]*$/gm, '').replace(/`[^`\n]*`/g, '');
  return [...withoutCode.matchAll(/\]\(\s*<?([^)\s>]+)/g)]
    .map((m) => m[1])
    .filter((link) => !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(link))
    .filter((link) => /\.mdx?$/i.test(link.split(/[?#]/)[0]));
}

/** Where the Icelandic copy of an English page lives; undefined for a file outside docs/ and help/. */
export function icelandicCopy(root, file) {
  const parts = path.relative(root, file).split(path.sep);
  if (parts.length < 3 || (parts[0] !== 'docs' && parts[0] !== 'help')) return undefined;
  const instance = parts[0] === 'help' ? `help-${parts[1]}` : parts[1];
  return path.join(root, 'i18n', 'is-IS', `docusaurus-plugin-content-docs-${instance}`, 'current', ...parts.slice(2));
}
