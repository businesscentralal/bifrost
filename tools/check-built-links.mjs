/**
 * After `npm run build`: fails when a rendered page of one locale links to the other locale of
 * this site (for example /is-is/apps/ linking to docs.bifrost.origo.is/en-us/). Only <a href> is
 * checked; the language switcher, canonical and hreflang tags are meant to cross locales.
 * Also asserts every same-site registry docs button on each built locale apps page.
 *
 *   node tools/check-built-links.mjs [buildDir]
 */
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {crossLocaleLinks, appDocsLinks, isForwardingPage} from './lib/built-links.mjs';

const build = path.resolve(process.argv[2] ?? 'build');
const {apps} = JSON.parse(await readFile(new URL('../data/apps.json', import.meta.url), 'utf8'));
const pairs = [['is-is', 'en-us'], ['en-us', 'is-is']];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, {withFileTypes: true}).catch(() => [])) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

let failed = 0;
let pages = 0;
let appPages = 0;
let appsAsserted = 0;
let appFailures = 0;
for (const [locale, other] of pairs) {
  const files = await walk(path.join(build, locale));
  const appsFile = path.join(build, locale, 'apps', 'index.html');
  if (files.length && !files.includes(appsFile)) {
    appFailures++;
    console.log(`FAIL ${locale}/apps/index.html: missing apps page`);
  }
  for (const file of files) {
    pages++;
    // Listing pages are AppSource copy sheets: their absolute URLs are pasted into the marketplace verbatim.
    if (/[\\/]listing[\\/]index\.html$/.test(file)) continue;
    const html = await readFile(file, 'utf8');
    // Generated English-only fallback pages (build-root.mjs) intentionally link to /en-us/.
    if (isForwardingPage(html)) continue;
    if (file === appsFile) {
      const result = appDocsLinks(html, locale, apps);
      appPages++;
      appsAsserted += result.apps;
      appFailures += result.failures.length;
      for (const failure of result.failures) console.log(`FAIL ${locale}/apps/index.html: ${failure}`);
    }
    for (const href of crossLocaleLinks(html, other)) {
      failed++;
      console.log(`FAIL ${path.relative(build, file)} -> ${href}`);
    }
  }
}
console.log(`check-built-links: ${pages} pages, ${failed} cross-locale link(s).`);
console.log(`check-apps-links: ${appPages} pages, ${appsAsserted} apps asserted, ${appFailures} failures.`);
process.exit(failed || appFailures ? 1 : 0);
