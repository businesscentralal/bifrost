import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkStringify from 'remark-stringify';
import {whatYouNeedErrors, remarkWhatYouNeed, pageErrors, langForPath, ownerRouteForPath, localizeIssuerUrl} from './lib/what-you-need.mjs';

const schema = JSON.parse(readFileSync(new URL('../data/apps.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv2020({allErrors: true, strict: true});
addFormats(ajv);
const validate = ajv.compile(schema);

// Placeholder text only, no real content: rows come from confirmed area drafts (#242, #280 AC05).
const app = (whatYouNeed, name = 'Bifrost Warehouse') => ({
  appId: '47acac54-3873-496f-9e88-157f36413e89', name, publisher: 'Origo', summary: 'A test app.',
  domains: ['inventory'], foundationMinVersion: '28.0.0.0', status: 'available',
  links: {appSource: null, docs: null, repository: null, support: null, logo: 'static/img/apps/warehouse.png'},
  ...(whatYouNeed === undefined ? {} : {whatYouNeed}),
});
const doc = (rows) => ({$schema: 'x', apps: [app(rows)]});
const pair = (en, is) => ({en, is});
const row = (fields = {}) => ({
  value: pair('Test value', 'Prófunargildi'),
  whose: pair('The issuer', 'Útgefandans'),
  whoAtCustomer: pair('Finance manager', 'Fjármálastjóri'),
  askFor: pair('Ask the issuer for a test value', 'Biðjið útgefanda um prófunargildi'),
  ...fields,
});
const ok = (rows) => {
  assert.equal(validate(doc(rows)), true, JSON.stringify(validate.errors));
  assert.deepEqual(whatYouNeedErrors([app(rows)]), []);
};
const schemaBad = (rows) => assert.equal(validate(doc(rows)), false);
const ruleBad = (rows, pattern) => {
  const errors = whatYouNeedErrors([app(rows)]);
  assert.ok(errors.some((e) => pattern.test(e)), `expected ${pattern} in ${JSON.stringify(errors)}`);
};

test('AC01 schema: an app without rows and a full valid row', () => {
  ok(undefined);
  ok([row()]);
  ok([row({issuerUrl: 'https://example.com/issuer', leadTime: pair('Two working days', 'Tveir virkir dagar')})]);
});

test('AC01 schema: required fields, {en, is} pairs, unknown properties', () => {
  for (const field of ['value', 'whose', 'whoAtCustomer', 'askFor']) {
    const r = row();
    delete r[field];
    schemaBad([r]);
  }
  schemaBad([row({value: 'Plain string'})]);
  schemaBad([row({value: {en: 'Only English'}})]);
  schemaBad([row({value: {...pair('A', 'B'), de: 'C'}})]);
  schemaBad([row({note: pair('Unknown', 'Óþekkt')})]);
  schemaBad([]);
});

test('AC01 schema: one line, https only, at most 8 rows', () => {
  schemaBad([row({askFor: pair('Line one\nline two', 'Lína')})]);
  schemaBad([row({whose: pair('Issuer', 'Útgefandi\r')})]);
  for (const sep of ['\u0085', '\u2028', '\u2029']) schemaBad([row({askFor: pair(`Line one${sep}line two`, 'Lína')})]);
  for (const bad of ['https://?issuer', 'https:///path', 'https://#x', 'https://user@']) schemaBad([row({issuerUrl: bad})]);
  ok([row({issuerUrl: 'https://example.com'}), row({value: pair('B', 'B'), issuerUrl: 'https://example.com?x=1'})]);
  schemaBad([row({issuerUrl: 'http://example.com'})]);
  schemaBad([row({issuerUrl: 'mailto:someone@example.com'})]);
  schemaBad([row({issuerUrl: `https://example.com/${'a/'.repeat(1030)}`})]);
  const rows = Array.from({length: 8}, (_, i) => row({value: pair(`Value ${'x'.repeat(i)}`, `Gildi ${'x'.repeat(i)}`)}));
  ok(rows);
  schemaBad([...rows, row({value: pair('Ninth', 'Níunda')})]);
});

test('AC01/AC02 limits: the longest valid EN and is-IS texts with Icelandic letters', () => {
  const at = (n) => 'Þæö'.repeat(Math.ceil(n / 3)).slice(0, n);
  const limits = {value: 100, whose: 120, whoAtCustomer: 100, askFor: 240, leadTime: 120};
  const longest = row(Object.fromEntries(Object.entries(limits).map(([f, n]) => [f, pair(`Á${'a b'.repeat(n)}`.slice(0, n), at(n))])));
  ok([longest]);
  for (const [field, n] of Object.entries(limits)) {
    schemaBad([row({[field]: pair('ok', at(n + 1))})]);
    schemaBad([row({[field]: pair(`É${'e'.repeat(n)}`, 'í lagi')})]);
  }
});

test('AC02 validator: a blank language', () => {
  ruleBad([row({value: pair('   ', 'Gildi')})], /value\.en is missing or blank/);
  ruleBad([row({leadTime: pair('Soon', ' ')})], /leadTime\.is is missing or blank/);
});

test('AC02 validator: text that looks like a kennitala, a phone number or a token', () => {
  ruleBad([row({askFor: pair('Use 120174-3389 as the ID', 'Kennitala')})], /kennitala/);
  ruleBad([row({askFor: pair('Use 1201743389 as the ID', 'Kennitala')})], /kennitala/);
  ruleBad([row({whoAtCustomer: pair('Call 555 1234', 'Hringið')})], /phone number/);
  ruleBad([row({whoAtCustomer: pair('Call +354 555-1234', 'Hringið')})], /phone number/);
  ruleBad([row({value: pair('Key', `Lykill ${'a1B2'.repeat(8)}`)})], /token-like/);
  ruleBad([row({issuerUrl: `https://example.com/?key=${'Z9'.repeat(16)}`})], /issuerUrl/);
  ruleBad([row({issuerUrl: 'https://example.com/?id=0101901234'})], /issuerUrl.*kennitala/);
  ruleBad([row({issuerUrl: 'https://example.com/?phone=5551234'})], /issuerUrl.*phone/);
  // A 31-character run and short numbers such as a year or a page id stay valid.
  ok([row({value: pair(`Code ${'a'.repeat(31)}`, 'Kóði 2026, síða 10077914')})]);
});

test('AC02 validator: a duplicate value within one app, not across apps', () => {
  ruleBad([row(), row({value: pair('test VALUE', 'Annað gildi')})], /value\.en repeats whatYouNeed\[0\]/);
  ruleBad([row(), row({value: pair('Other value', 'Prófunargildi')})], /value\.is repeats/);
  assert.deepEqual(whatYouNeedErrors([app([row()]), app([row()], 'Bifrost Inventory')]), []);
});

test('AC07: the current data/apps.json is valid with the new optional field', () => {
  const current = JSON.parse(readFileSync(new URL('../data/apps.json', import.meta.url), 'utf8'));
  assert.equal(validate(current), true, JSON.stringify(validate.errors));
  assert.deepEqual(whatYouNeedErrors(current.apps), []);
});

const render = (markdown, apps, lang) =>
  unified().use(remarkParse).use(remarkDirective).use(remarkGfm).use(remarkWhatYouNeed, {apps, lang}).use(remarkStringify)
    .process({value: markdown, path: 'help/warehouse/setup.md'}).then(String);

const page = '# Setup\n\nIntro text.\n\n::what-you-need{app="warehouse"}\n\nEnter secrets on the Business Central page, never by email or chat.\n';
const fixture = [row({issuerUrl: 'https://example.com/issuer', leadTime: pair('Two working days', 'Tveir virkir dagar')}),
  row({value: pair('Second value', 'Annað gildi')})];

test('AC04 render: a page with rows, in English and Icelandic', async () => {
  const en = await render(page, [app(fixture)], 'en');
  assert.match(en, /## What you need/);
  assert.match(en, /\| Value +\| Whose it is +\| Who at the customer +\| What to ask for +\| Issuer's page +\| Lead time +\|/);
  assert.match(en, /\| Test value +\| The issuer +\| Finance manager +\| Ask the issuer for a test value +\| \[Open\]\(https:\/\/example\.com\/issuer\) +\| Two working days +\|/);
  assert.match(en, /\| Second value .*\| – +\| – +\|/);
  assert.match(en, /never by email or chat/);
  assert.doesNotMatch(en, /what-you-need/);
  const is = await render(page, [app(fixture)], 'is');
  assert.match(is, /## Það sem þú þarft/);
  assert.match(is, /\| Gildi +\| Hvers það er +\| Hver hjá viðskiptavini +\| Hvað á að biðja um +\| Síða útgefanda +\| Afgreiðslutími +\|/);
  assert.match(is, /\| Prófunargildi +\| Útgefandans +\| Fjármálastjóri .*\[Opna\]\(https:\/\/example\.com\/issuer\) +\| Tveir virkir dagar +\|/);
});

test('AC04/AC05 render: an app without rows shows no table; page text stays', async () => {
  const out = await render(page, [app(undefined)], 'en');
  assert.doesNotMatch(out, /What you need|\|/);
  assert.match(out, /Intro text\.[\s\S]*never by email or chat/);
  const noLeadTime = await render(page, [app([row()])], 'en');
  assert.doesNotMatch(noLeadTime, /Lead time/);
});

test('AC04 build check: rows plus a hand-written section, or an unknown app, fail', async () => {
  const handWritten = `${page}\n## What you need\n\n| Value | Whose |\n| --- | --- |\n| A | B |\n`;
  await assert.rejects(render(handWritten, [app(fixture)], 'en'), /remove the hand-written/);
  await render(handWritten, [app(undefined)], 'en'); // no rows yet: the page may keep its own text
  await assert.rejects(render(page.replace('warehouse"', 'nope"'), [app(fixture)], 'en'), /names no catalogue app/);
});

test('AC04 page check: directive placement and hand-written sections', () => {
  const apps = [app(fixture)];
  const en = {path: 'help/warehouse/setup.md', lang: 'en', text: page};
  const is = {path: 'i18n/is-IS/docusaurus-plugin-content-docs-help-warehouse/current/setup.md', lang: 'is', text: page};
  assert.deepEqual(pageErrors(apps, [en, is]), []);
  assert.ok(pageErrors(apps, [en]).some((e) => /no Icelandic help page/.test(e)));
  assert.ok(pageErrors(apps, [{...is, text: `${page}\n### Það sem þú þarft\n`}, en]).some((e) => /hand-written/.test(e)));
  assert.deepEqual(pageErrors([app(undefined)], []), []);
  assert.ok(pageErrors(apps, [{...en, text: '::what-you-need{app="nope"}\n'}]).some((e) => /names no catalogue app/.test(e)));
});

test('AC04 duplicate guard: closed ATX and setext headings; code fences are not content', async () => {
  for (const h of ['## What you need ##', '### Það sem þú þarft ###', 'What you need\n-------', '## **What you need**', '## **What you need** ##', '## **Það sem þú þarft** ##', '### _Það sem þú þarft_', '## `What you need`', '## WHAT YOU NEED', '**What you need**\n=====']) {
    await assert.rejects(render(`${page}\n${h}\n\n| A | B |\n`, [app(fixture)], 'en'), /remove the hand-written/);
  }
  const fenced = '# Setup\n\n```md\n::what-you-need{app="warehouse"}\n## What you need\n```\n';
  const apps = [app(fixture)];
  const en = {path: 'help/warehouse/setup.md', lang: 'en', text: fenced};
  assert.ok(pageErrors(apps, [en]).some((e) => /no English help page/.test(e)));
  assert.ok(!pageErrors(apps, [{...en, text: `${fenced}\n## Other\n`}]).some((e) => /hand-written/.test(e)));
  const tilde = '~~~\n::what-you-need{app="warehouse"}\n~~~\n';
  assert.ok(pageErrors(apps, [{...en, text: tilde}]).some((e) => /no English help page/.test(e)));
  await render(`${fenced}\n`, [app(fixture)], 'en'); // an example heading in a fence is not a hand-written section
});

test('AC04/AC05 page ownership: a directive for another app fails', async () => {
  const other = {...app(fixture), name: 'Bifröst Inventory'};
  const inv = (p) => unified().use(remarkParse).use(remarkGfm).use(remarkDirective).use(remarkWhatYouNeed, {apps: [app(fixture), other], lang: 'en'}).use(remarkStringify).process({value: page, path: p});
  await assert.rejects(inv('help/inventory/setup.md'), /page of "inventory"/);
  await assert.rejects(inv('i18n/is-IS/docusaurus-plugin-content-docs-help-inventory/current/setup.md'), /page of "inventory"/);
  await inv('help/warehouse/setup.md');
  assert.ok(pageErrors([app(fixture), other], [{path: 'help/inventory/setup.md', lang: 'en', text: page}]).some((e) => /page of "inventory"/.test(e)));
  assert.equal(ownerRouteForPath('/repo/i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/a.md'), 'iceland-docex');
});

test('language from the file path or the build locale', () => {
  assert.equal(langForPath('/r/i18n/is-IS/docusaurus-plugin-content-docs-help-warehouse/current/a.md', undefined), 'is');
  assert.equal(langForPath('/r/help/warehouse/a.md', 'is-IS'), 'is');
  assert.equal(langForPath('/r/help/warehouse/a.md', 'en-US'), 'en');
});

test('AC05 render: Bifröst docs links are localized in is-IS only; other hosts unchanged', () => {
  const b = 'https://docs.bifrost.origo.is/en-us/help/foundation/bifrost-setup/';
  assert.equal(localizeIssuerUrl(b, 'is'), 'https://docs.bifrost.origo.is/is-is/help/foundation/bifrost-setup/');
  assert.equal(localizeIssuerUrl(b, 'en'), b);
  const m = 'https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent';
  assert.equal(localizeIssuerUrl(m, 'is'), m);
});
