/**
 * Regression tests for #650: the shared not-found page (Icelandic under /is-is/) and the link check
 * (Icelandic pages, query strings, setup redirect pages). Reads build/404.html and build/index.html,
 * so it runs after tools/build-root.mjs, in the full build and in the English-only build.
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const notFound = read('../build/404.html');
const base = JSON.parse(notFound.match(/var base = ("[^"]*");/)[1]);
const icelandicPublished = /var offerIcelandic = true;/.test(notFound);

/** Runs the scripts of a built page as a browser at `url` would, on the few elements they touch. */
function open(html, url) {
  const h1 = {textContent: html.match(/<h1>([^<]*)<\/h1>/)[1]};
  const [, href, text] = html.match(/<a href="([^"]*)">([^<]*)<\/a>/);
  const link = {href, textContent: text, setAttribute(name, value) { this[name] = value; }};
  const document = {
    title: html.match(/<title>([^<]*)<\/title>/)[1],
    documentElement: {lang: html.match(/<html lang="([^"]*)"/)[1]},
    querySelector: (selector) => ({'main h1': h1, 'main a': link})[selector],
  };
  let replaced = null;
  const {pathname, search, hash} = new URL(url, 'https://example.org');
  const context = vm.createContext({document, location: {pathname, search, hash, replace: (to) => { replaced = to; }}});
  for (const [, script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(script, context);
  return {title: document.title, lang: document.documentElement.lang, h1: h1.textContent, href: link.href, text: link.textContent, replaced};
}

const english = {title: 'Bifröst — page not found', lang: 'en', h1: 'Bifröst', href: `${base}en-us/`, text: 'English documentation', replaced: null};

test('not-found page: Icelandic under /is-is/ when Icelandic is published, else forwarded to English', () => {
  const page = open(notFound, `${base}is-is/no-such-page/?a=1#b`);
  if (icelandicPublished) {
    assert.deepEqual(page, {title: 'Bifröst — síða fannst ekki', lang: 'is', h1: 'Síða fannst ekki', href: `${base}is-is/`, text: 'Íslensk forsíða', replaced: null});
  } else {
    assert.deepEqual(page, {...english, replaced: `${base}en-us/no-such-page/?a=1#b`});
  }
});

test('not-found page: English everywhere else', () => {
  for (const url of ['en-us/no-such-page/', 'no-such-page', 'is-island/x/', 'en-us/is-is/x/']) {
    assert.deepEqual(open(notFound, base + url), english, url);
  }
});

test('not-found page: the locale rescue still rewrites unknown and differently cased locales', () => {
  const is = icelandicPublished ? 'is-is' : 'en-us';
  for (const [from, to] of [['da-dk/price/', 'en-us/price/'], ['en-US/price/?q=1#x', 'en-us/price/?q=1#x'], ['is-IS/price/', `${is}/price/`], ['is/price/', `${is}/price/`]]) {
    assert.equal(open(notFound, base + from).replaced, base + to, from);
  }
});

test('the site root page stays English and opens the English site', () => {
  assert.deepEqual(open(read('../build/index.html'), base), {...english, title: 'Bifröst', replaced: `${base}en-us/`});
});

/** Runs the real link check on a small site of its own. */
function checkLinks(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'bifrost-check-links-'));
  try {
    const site = {
      'tools/check-links.mjs': read('./check-links.mjs'),
      'tools/lib/file-links.mjs': read('./lib/file-links.mjs'),
      'apps.ts': "{id: 'setup', title: 'Set it up'}",
      'docusaurus.config.ts': '',
      'docs/setup/index.md': '---\nslug: /\n---\n',
      'docs/setup/company/consent.md': '---\nslug: /consent\n---\n<SetupRedirect step="consent" />\n',
      ...files,
    };
    for (const [file, text] of Object.entries(site)) {
      mkdirSync(path.dirname(path.join(root, file)), {recursive: true});
      writeFileSync(path.join(root, file), text);
    }
    const result = spawnSync(process.execPath, [path.join(root, 'tools/check-links.mjs')], {encoding: 'utf8'});
    return {status: result.status, output: result.stdout + result.stderr};
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
}
const icelandic = 'i18n/is-IS/docusaurus-plugin-content-docs-setup/current/page.md';

test('link check: step links pass, with a query string and an anchor', () => {
  const result = checkLinks({[icelandic]: '[a](/setup/?ai=m365#connect-your-ai) [b](/setup/#consent)', 'src/a.tsx': '<Link to="/setup/?ai=claude#connect-your-ai">'});
  assert.equal(result.status, 0, result.output);
});

test('link check: a missing page fails in an Icelandic page', () => {
  const result = checkLinks({[icelandic]: '[a](/setup/no-such-page/)'});
  assert.equal(result.status, 1);
  assert.match(result.output, /page\.md: \/setup\/no-such-page\/$/m);
});

test('link check: a file link fails in a page with no Icelandic copy, and passes in a page that has one', () => {
  for (const link of ['./company/consent.md', '../setup/index.md', 'company/consent.md#part']) {
    const result = checkLinks({'docs/setup/page.md': `[a](${link})`});
    assert.equal(result.status, 1, link);
    assert.match(result.output, /file link\(s\) in a page with no Icelandic copy/);
    assert.ok(result.output.includes(`page.md: ${link}`), result.output);
  }
  const withCopy = checkLinks({'docs/setup/page.md': '[a](./company/consent.md)', [icelandic]: '[a](./company/consent.md)'});
  assert.equal(withCopy.status, 0, withCopy.output);
  const sitePath = checkLinks({'docs/setup/page.md': '[a](/setup/#consent) and `[b](./x.md)` as text'});
  assert.equal(sitePath.status, 0, sitePath.output);
});

test('link check: a link to a setup redirect page fails in docs, Icelandic pages and components', () => {
  for (const [file, text] of [['docs/setup/page.md', '[a](/setup/consent/#withdraw-it)'], [icelandic, '[a](/setup/consent)'], ['src/a.tsx', '<Link to="/setup/consent/?x=1">'], ['src/b.tsx', "{to: '/setup/consent/'}"]]) {
    const result = checkLinks({[file]: text});
    assert.equal(result.status, 1, file);
    assert.match(result.output, /use \/setup\/#consent/, file);
  }
});
