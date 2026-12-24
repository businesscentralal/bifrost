#!/usr/bin/env node
/**
 * Guards the site structure agreed on 07.10.2026 (see bifrost-support/DOCUMENTATION-RULES.md):
 *
 *   Menu:      Set it up · Try it out · How it works · Price · Licensing | Apps
 *   Set it up: Overview · For your company (steps 1–5) · For each user (steps 1–3)
 *   How it works: How Bifröst works · Users · Administrators (+ its topics) · Developers
 *
 * It fails (exit 1) when the structure changes: a menu item added, removed or moved, a page of the
 * agreed structure missing in English or Icelandic, the "By role" level or the Guides overview
 * coming back, "message type" on a customer page, "licence" spelled the British way, or the price
 * page saying anything other than what was decided on 08.10.2026. It warns
 * (exit 0) when a fact that has one owner page is written out somewhere else, so drift is visible
 * before it is a problem.
 *
 * Changing the structure on purpose is fine: change it here in the same pull request, so the change
 * is visible and reviewed. Run: npm run check:structure
 */
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';

const errors = [];
const warnings = [];
const read = (p) => readFileSync(p, 'utf8');
const IS = (section) => `i18n/is-IS/docusaurus-plugin-content-docs-${section}/current`;

// 1. The menu, left to right.
// FAQ added after Licensing, then Support after FAQ (11.11.2026); Release notes between FAQ and Support (09.12.2026).
// Redesign 21.12.2026 (pending review): Product, Playbooks, Demos, Apps, Set it up, Docs (a dropdown with Try it out,
// How it works, Control and safety, FAQ, Release notes, MCP release notes, Support, Licensing, Privacy, Terms of Use), Pricing.
const menu = ['Product', 'Playbooks', 'Demos', 'Apps', 'Set it up', 'Docs', 'Security', 'Pricing'];
const config = read('docusaurus.config.ts');
const navbar = config.slice(config.indexOf('navbar:'), config.indexOf('footer:'));
const leftLabels = [...navbar.matchAll(/label:\s*buildLocale === 'is-IS' \? '[^']*' : '([^']+)'[^}]*position: 'left'/g)].map((m) => m[1]);
if (leftLabels.join(' | ') !== menu.join(' | ')) {
  errors.push(`Menu (left) is "${leftLabels.join(' | ')}", agreed: "${menu.join(' | ')}" (docusaurus.config.ts navbar).`);
}

// 1b. The apps: one Apps menu built from apps.ts, never a button per app on the bar (with more
//     than a few apps the buttons no longer fit and are drawn over the menu, 21.10.2026).
const rightAppLinks = [...navbar.matchAll(/to: ['`]\/([a-z-]+)\/['`][^}]*position: 'right'/g)].map((m) => m[1]);
if (rightAppLinks.length) {
  errors.push(`Navbar: app links on the bar outside the Apps menu (${rightAppLinks.join(', ')}). Add a new app to apps.ts; the Apps menu lists it.`);
}
// Since the redesign (21.12.2026) the Apps menu is a panel grouped by area of work (type custom-appsMenu),
// built from apps.ts in src/components/Site/AppsMenu.tsx.
if (!/type: 'custom-appsMenu'/.test(navbar)) {
  errors.push('Navbar: the Apps menu must be the panel menu (type custom-appsMenu).');
}
if (!/from '@site\/apps'/.test(read('src/components/Site/AppsMenu.tsx'))) {
  errors.push('src/components/Site/AppsMenu.tsx must build the Apps menu from apps.ts.');
}
const appsTs = read('apps.ts');
const appsSource = appsTs.slice(appsTs.indexOf('export const apps'), appsTs.indexOf('export const crossAppInstances'));
for (const m of appsSource.matchAll(/\{id: '([a-z-]+)', title: '([^']+)', appName: '[^']+'(, titleIs: '[^']+')?/g)) {
  if (!m[3] && m[1] !== 'foundation') warnings.push(`apps.ts: ${m[1]} has no titleIs, so the Icelandic Apps menu shows "${m[2]}".`);
}

// 2. The pages of the agreed structure, in both languages.
const pages = {
  setup: ['index.md', 'company/_category_.json', 'company/get-the-app.md', 'company/business-central.md',
    'company/consent.md', 'company/data-setup.md', 'company/first-call.md', 'users/_category_.json',
    'users/pick-your-assistant.md', 'users/connect-your-ai.md', 'users/first-question.md'],
  documentation: ['how-it-works.md', 'users.md', 'developers.md', 'administrators/_category_.json',
    'administrators/administrators.md', 'administrators/permissions.md', 'administrators/data-access.md'],
};
for (const [section, files] of Object.entries(pages)) {
  for (const file of files) {
    if (!existsSync(`docs/${section}/${file}`)) errors.push(`Missing page: docs/${section}/${file}`);
    if (file.endsWith('.md') && !existsSync(`${IS(section)}/${file}`)) {
      errors.push(`Missing Icelandic page: ${IS(section)}/${file}`);
    }
  }
}
const label = (p) => (existsSync(p) ? JSON.parse(read(p)).label : undefined);
if (label('docs/setup/company/_category_.json') !== 'For your company') errors.push('Set it up: the first group must be "For your company".');
if (label('docs/setup/users/_category_.json') !== 'For each user') errors.push('Set it up: the second group must be "For each user".');
if (label('docs/documentation/administrators/_category_.json') !== 'Administrators') errors.push('How it works: the Administrators group is missing or renamed.');

// 3. What must not come back.
for (const gone of ['docs/documentation/index.md', 'docs/documentation/end-customers', 'docs/setup/connect-your-ai.md']) {
  if (existsSync(gone)) errors.push(`Removed on purpose, now back: ${gone} (the "By role" level, the Guides overview or the mixed setup page).`);
}

// 4. Words. Customer pages say "domain" and "operation"; "message type" is for developers.
function mdFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? mdFiles(p) : p.endsWith('.md') ? [p] : [];
  });
}
const customerPages = [...mdFiles('docs/setup'), ...mdFiles('docs/try-it-out'),
  'docs/documentation/users.md', ...mdFiles('docs/documentation/administrators')];
for (const p of customerPages) {
  const lines = read(p).split('\n');
  lines.forEach((line, i) => {
    if (/message types?\b/i.test(line) && !/`[A-Z][\w.]+`/.test(line)) {
      warnings.push(`${p}:${i + 1}: "message type" on a customer page; say "operation" (developers excepted).`);
    }
  });
}
for (const p of mdFiles('docs').filter((f) => !f.endsWith('eula.md'))) {
  read(p).split('\n').forEach((line, i) => {
    const text = line.replace(/\{#[^}]+\}/g, '');
    if (/\blicence\b/i.test(text)) errors.push(`${p}:${i + 1}: "licence"; write "license".`);
  });
}

// 5. The price page says exactly what was decided on 08.10.2026 (bifrost-support DOCUMENTATION-RULES), in both languages:
//    no price, customers go to their partner, partners go to The App Channel. It flipped four times
//    between 03.10 and 07.10; changing it now means changing these lines in the same pull request.
const priceAgreed = {
  'docs/price/index.md': [
    'Contact your Business Central partner.',
    '**Business Central partners:** contact [The App Channel](https://www.theappchannel.com/).',
  ],
  [`${IS('price')}/index.md`]: [
    'Hafðu samband við Business Central samstarfsaðilann þinn.',
    '**Business Central samstarfsaðilar:** hafið samband við [The App Channel](https://www.theappchannel.com/).',
  ],
};
for (const [p, lines] of Object.entries(priceAgreed)) {
  if (!existsSync(p)) { errors.push(`Missing price page: ${p}`); continue; }
  const body = read(p);
  for (const line of lines) if (!body.includes(line)) errors.push(`${p}: the agreed price line is missing or changed: "${line}"`);
  if (/origo\.is|\b\d[\d.,]*\s*(kr|ISK|EUR|USD|\$|€)/i.test(body.replace(/^---[\s\S]*?---/, ''))) {
    errors.push(`${p}: names Origo as seller or a price; the agreed page names neither.`);
  }
}
for (const p of mdFiles('docs').filter((f) => !/price|licensing/.test(f.replace(/\\/g, '/')))) {
  read(p).split('\n').forEach((line, i) => {
    if (/(contact|buy from|prices?)[^.]*\[Origo\]/i.test(line)) {
      errors.push(`${p}:${i + 1}: sends readers to Origo for prices or buying; the price page owns this.`);
    }
  });
}

// 6. One owner per fact: warn when an owned fact is written out on another page.
const owned = [
  // Since the redesign (21.12.2026) the trial size is stated in src/components/Site/setupSteps.tsx, so no docs page owns it.
  {fact: 'trial size', re: /1,000 user messages and 1,000 app/i, owner: 'src/components/Site/setupSteps.tsx'},
  {fact: 'the posting gate list', re: /BIFROST FA Post ori.*BIFROST Job Post ori/, owner: 'docs/documentation/administrators/permissions.md'},
  {fact: 'Field Access types None and Bypass', re: /\*\*Bypass\*\*/, owner: 'docs/documentation/administrators/data-access.md'},
];
for (const {fact, re, owner} of owned) {
  for (const p of mdFiles('docs')) {
    if (p.replace(/\\/g, '/') === owner) continue;
    read(p).split('\n').forEach((line, i) => {
      if (re.test(line)) warnings.push(`${p}:${i + 1}: ${fact} is owned by ${owner}; link there instead.`);
    });
  }
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);
console.log(`check-structure: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
