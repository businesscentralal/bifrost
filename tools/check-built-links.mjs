/**
 * After `npm run build`: fails when a rendered page of one locale links to the other locale of
 * this site (for example /is-is/apps/ linking to docs.bifrost.origo.is/en-us/). Only <a href> is
 * checked; the language switcher, canonical and hreflang tags are meant to cross locales.
 *
 *   node tools/check-built-links.mjs [buildDir]
 */
import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';

const build = path.resolve(process.argv[2] ?? 'build');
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
for (const [locale, other] of pairs) {
  for (const file of await walk(path.join(build, locale))) {
    pages++;
    // Listing pages are AppSource copy sheets: their absolute URLs are pasted into the marketplace verbatim.
    if (/[\\/]listing[\\/]index\.html$/.test(file)) continue;
    const html = await readFile(file, 'utf8');
    for (const m of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"[^>]*>/g)) {
      const tag = m[0];
      if (/navbar__link--active|dropdown__link/.test(tag) && /hreflang|locale/i.test(tag)) continue;
      if (new RegExp(`^https://docs\\.bifrost\\.origo\\.is/${other}/`).test(m[1]) ||
          new RegExp(`^/${other}/`).test(m[1]) && !/dropdown__link/.test(tag)) {
        failed++;
        console.log(`FAIL ${path.relative(build, file)} -> ${m[1]}`);
      }
    }
  }
}
console.log(`check-built-links: ${pages} pages, ${failed} cross-locale link(s).`);
process.exit(failed ? 1 : 0);
