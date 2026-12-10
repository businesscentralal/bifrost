import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, rm, readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {appDocsLinks} from './lib/built-links.mjs';

const apps = [
  {appId: 'foundation', links: {docs: 'https://docs.bifrost.origo.is/en-us/foundation/'}},
  {appId: 'treasury', links: {docs: 'https://docs.bifrost.origo.is/en-us/treasury/'}},
  {appId: 'external', links: {docs: 'https://example.invalid/docs/'}},
];
const button = (id, href, extra = '') => `<a data-app-id="${id}" href="${href}" ${extra}>Docs</a>`;
const page = locale => button('foundation', `/${locale}/foundation/`) +
  button('treasury', `https://docs.bifrost.origo.is/${locale}/treasury/`, 'target="_self"') +
  button('external', 'https://example.invalid/docs/', 'target="_blank" rel="external"') +
  '<a href="https://marketplace.microsoft.com/" target="_blank">AppSource</a>';

function invalid(html, pattern) {
  assert.match(appDocsLinks(html, 'is-is', apps).failures.join('\n'), pattern);
}

test('valid bilingual pair checks each same-site app and leaves external/AppSource links alone', () => {
  for (const locale of ['en-us', 'is-is']) {
    assert.deepEqual(appDocsLinks(page(locale), locale, apps), {apps: 2, failures: [], skipped: false});
  }
});
test('wrong same-locale app fails', () => {
  invalid(page('is-is').replace('/is-is/foundation/', '/is-is/treasury/'), /foundation: expected https:/);
});
test('off-site docs button fails', () => {
  invalid(page('is-is').replace('/is-is/foundation/', 'https://example.invalid/is-is/foundation/'), /foundation: expected https:/);
});
test('new-tab docs button fails', () => {
  invalid(page('is-is').replace('data-app-id="foundation"', 'data-app-id="foundation" target="_blank"'), /unexpected target=_blank/);
});
test('missing docs button fails', () => {
  invalid(button('treasury', '/is-is/treasury/'), /foundation: expected exactly one docs button, found 0/);
});
test('duplicate docs button fails', () => {
  invalid(page('is-is') + button('foundation', '/is-is/foundation/'), /found 2/);
});
test('external rel token fails even with a same-site href', () => {
  invalid(page('is-is').replace('data-app-id="foundation"', 'data-app-id="foundation" rel="noopener ExTeRnAl"'), /rel contains external/);
});
test('wrong locale fails', () => {
  invalid(page('is-is').replace('/is-is/foundation/', '/en-us/foundation/'), /foundation: expected https:/);
});
test('relative links resolve from the apps page; attribute order and quotes do not matter', () => {
  const html = page('is-is').replace(button('foundation', '/is-is/foundation/'),
    "<a target='_self' href='../foundation/' data-app-id='foundation'>Skjölun</a>");
  assert.deepEqual(appDocsLinks(html, 'is-is', apps).failures, []);
});
test('missing href and non-self named targets fail', () => {
  invalid(page('is-is').replace('href="/is-is/foundation/"', 'target="other"'), /missing href/);
  invalid(page('is-is').replace('href="/is-is/foundation/"', 'target="other"'), /unexpected target=other/);
});
test('marked forwarding page is skipped', () => {
  assert.deepEqual(appDocsLinks('<meta name="bifrost-forward" content="en-us">' + page('en-us'), 'is-is', apps),
    {apps: 0, failures: [], skipped: true});
});

test('scanner asserts built locales, rejects regressions and missing pages, and skips forwarders/listings', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'bifrost-apps-links-'));
  const {apps: registry} = JSON.parse(await readFile(new URL('../data/apps.json', import.meta.url), 'utf8'));
  const sameSite = registry.filter(a => a.links?.docs && new URL(a.links.docs).hostname === 'docs.bifrost.origo.is');
  const rendered = locale => sameSite.map(a => button(a.appId,
    `/${locale}${new URL(a.links.docs).pathname.replace(/^\/(en-us|is-is)/, '')}`)).join('');
  const scanner = fileURLToPath(new URL('./check-built-links.mjs', import.meta.url));
  const run = () => spawnSync(process.execPath, [scanner, root], {encoding: 'utf8'});
  const put = async (file, html) => {const full = path.join(root, file); await mkdir(path.dirname(full), {recursive: true}); await writeFile(full, html);};
  try {
    await put('en-us/apps/index.html', rendered('en-us'));
    let result = run();
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.ok(result.stdout.includes(`1 pages, ${sameSite.length} apps asserted, 0 failures`));
    await put('is-is/apps/index.html', rendered('is-is'));
    result = run();
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.ok(result.stdout.includes(`2 pages, ${sameSite.length * 2} apps asserted, 0 failures`));
    const firstHref = new URL(sameSite[0].links.docs).pathname.replace('/en-us/', '/is-is/');
    for (const bad of [
      rendered('is-is').replace(firstHref, '/is-is/wrong-app/'),
      rendered('is-is').replace(firstHref, 'https://example.invalid/docs/'),
      rendered('is-is').replace('<a ', '<a target="_blank" '),
      '',
    ]) {
      await put('is-is/apps/index.html', bad);
      result = run();
      assert.equal(result.status, 1, result.stdout + result.stderr);
      assert.match(result.stdout, /FAIL is-is\/apps\/index.html/);
    }
    await put('is-is/apps/index.html', '<meta name="bifrost-forward" content="en-us">' + rendered('en-us'));
    await put('is-is/foundation/listing/index.html', '<a href="/en-us/foundation/">Listing</a>');
    result = run();
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.ok(result.stdout.includes(`1 pages, ${sameSite.length} apps asserted, 0 failures`));
    await rm(path.join(root, 'is-is/apps'), {recursive: true});
    result = run();
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stdout, /missing apps page/);
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});
