/**
 * File links in a page that has no Icelandic copy.
 *
 * A page without an Icelandic copy is shown in English on the Icelandic site. A link from it to a
 * file (`./usage/x.md`, `../y.md`, `x.md`) is then resolved against English file paths, while the
 * Icelandic site knows the target by its Icelandic file, so the link is left as written and answers
 * 404 on /is-is/. A site path (`/app/usage/x/`) works in both languages.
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
