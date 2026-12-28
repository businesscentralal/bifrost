import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {sitePath} from './lib/site-path.mjs';
import {fileLinks, icelandicCopy} from './lib/file-links.mjs';

test('a site URL maps to the locale-less path', () => {
  assert.equal(sitePath('https://docs.bifrost.origo.is/en-us/foundation/'), '/foundation/');
  assert.equal(sitePath('https://docs.bifrost.origo.is/is-is/foundation/release-notes#x'), '/foundation/release-notes#x');
});
test('another host or an invalid value stays unchanged', () => {
  assert.equal(sitePath('https://appsource.microsoft.com/en-us/product/x'), 'https://appsource.microsoft.com/en-us/product/x');
  assert.equal(sitePath('/already/relative/'), '/already/relative/');
});
test('the locale root maps to /', () => {
  assert.equal(sitePath('https://docs.bifrost.origo.is/en-us'), '/');
});

import {crossLocaleLinks, isLanguageSwitcher} from './lib/built-links.mjs';

const switcher = '<a href="https://docs.bifrost.origo.is/en-us/" target="_self" rel="noopener noreferrer" class="dropdown__link">English</a>';
const mobileSwitcher = '<a href="/en-us/apps/" target="_self" rel="noopener noreferrer" class="menu__link">English</a>';
const appLink = '<a class="button" href="https://docs.bifrost.origo.is/en-us/foundation/">Docs</a>';
const relativeAppLink = '<a href="/en-us/foundation/">Docs</a>';
const ownLocale = '<a href="/is-is/foundation/">Skjölun</a>';

test('the language switcher may cross locales', () => {
  assert.ok(isLanguageSwitcher(switcher));
  assert.ok(isLanguageSwitcher(mobileSwitcher));
  assert.deepEqual(crossLocaleLinks(switcher + mobileSwitcher, 'en-us'), []);
});
test('an ordinary link to the other locale is reported', () => {
  assert.equal(isLanguageSwitcher(appLink), false);
  assert.deepEqual(crossLocaleLinks(appLink + relativeAppLink + ownLocale, 'en-us'),
    ['https://docs.bifrost.origo.is/en-us/foundation/', '/en-us/foundation/']);
});
test('a dropdown link without the switcher markers is still reported', () => {
  const other = '<a href="/en-us/apps/" class="dropdown__link">Apps</a>' +
    '<a href="https://docs.bifrost.origo.is/en-us/apps/" target="_blank" class="dropdown__link">Apps</a>';
  assert.deepEqual(crossLocaleLinks(other, 'en-us'), ['/en-us/apps/', 'https://docs.bifrost.origo.is/en-us/apps/']);
});

test('relative links to a Markdown file are file links', () => {
  const text = 'See [a](./usage/a.md), [b](../b.mdx#part), [c](usage/c.md) and [d](<./d.md>).';
  assert.deepEqual(fileLinks(text), ['./usage/a.md', '../b.mdx#part', 'usage/c.md', './d.md']);
});
test('a title, a query string, an anchor and an upper-case extension do not hide a file link', () => {
  const text = '[a](./a.md "Title") [b](b.MD?x=1#part) [c](../c.mdx#part)';
  assert.deepEqual(fileLinks(text), ['./a.md', 'b.MD?x=1#part', '../c.mdx#part']);
});
test('site paths, outside addresses, anchors, images and code are not file links', () => {
  const text = [
    '[a](/csp/usage/a/) [b](https://example.com/x.md) [c](#part) ![d](./d.png) [e](mailto:x@example.com)',
    'Write `[f](./f.md)` in the page.',
    '```md',
    '[g](./g.md)',
    '```',
  ].join('\n');
  assert.deepEqual(fileLinks(text), []);
});
test('the Icelandic copy of a docs or help page', () => {
  const at = (...p) => path.join('/site', ...p);
  assert.equal(
    icelandicCopy('/site', at('docs', 'csp', 'usage', 'a.md')),
    at('i18n', 'is-IS', 'docusaurus-plugin-content-docs-csp', 'current', 'usage', 'a.md'),
  );
  assert.equal(
    icelandicCopy('/site', at('help', 'csp', 'a.md')),
    at('i18n', 'is-IS', 'docusaurus-plugin-content-docs-help-csp', 'current', 'a.md'),
  );
  assert.equal(icelandicCopy('/site', at('i18n', 'is-IS', 'x', 'current', 'a.md')), undefined);
  assert.equal(icelandicCopy('/site', at('src', 'pages', 'index.tsx')), undefined);
});
