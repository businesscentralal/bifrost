import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogueValues, packetErrors} from './lib/setup-guidance-packet.mjs';

const root = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

const en = read('drafts/setup-guidance/iceland/en-US.md');
const is = read('drafts/setup-guidance/iceland/is-IS.md');

test('accepts the confirmed Iceland packet in English and Icelandic', () => {
  assert.deepEqual(packetErrors(en, 'en-US', {confirmed: true}), []);
  assert.deepEqual(packetErrors(is, 'is-IS', {confirmed: true}), []);
});

test('rejects a packet that drops the secrets rule', () => {
  const broken = en.split('Never send secrets by email or chat').join('Send secrets however you like');
  assert.ok(packetErrors(broken, 'en-US', {confirmed: true}).some((error) => error.includes('Never send secrets')));
});

test('rejects a tryFirst value past 120 characters', () => {
  const values = catalogueValues(en);
  const tooLong = en.replace(values.tryFirst, 'A'.repeat(121));
  assert.ok(packetErrors(tooLong, 'en-US', {confirmed: true}).some((error) => error.includes('tryFirst is 121')));
});

test('publishes the confirmed Iceland catalogue values and seven prerequisite rows', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find(a => a.name === 'Bifrost Iceland');
  assert.equal(app.whatYouNeed.length, 7);
  for (const [packet, suffix] of [[en, ''], [is, '_is']]) {
    const values = catalogueValues(packet);
    assert.equal(app['tryFirst' + suffix], values.tryFirst);
    assert.deepEqual(app['examples' + suffix], {everyday: values['examples.everyday'], advanced: values['examples.advanced']});
    assert.equal(app['scenario' + suffix], values.scenario);
  }
  for (const word of ['VAT Password', 'Payroll Password', 'Capital Income Tax Password']) {
    assert.ok(app.whatYouNeed.some(r => r.value.en.includes(word)));
  }
});

test('publishes both setup pages with the full kick-off, three prompts and Skatturinn shared facts', () => {
  for (const [packet, page, guard, fallback, company] of [
    [en, 'help/iceland/iceland-setup.md', 'Start with **Test**', 'the payroll password is used', '**Company Information**'],
    [is, 'i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md', 'Byrjaðu á **Prófun**', 'staðgreiðslulykilorðið notað', '**Fyrirtækjaupplýsingum**'],
  ]) {
    const help = read(page);
    assert.ok(help.includes('::what-you-need{app="iceland"}'));
    assert.ok(!help.includes('UNCONFIRMED'));
    assert.ok(help.includes(packet.match(/```text\n([\s\S]*?)\n```/)[1]));
    for (const fact of [guard, fallback, company]) assert.ok(help.includes(fact), fact);
    const tail = help.split(/## (?:Try this|Prófaðu þetta)/)[1];
    assert.equal((tail.match(/^[123]\. /gm) || []).length, 3);
    for (const line of packet.split('\n').filter(l => /^[123]\. /.test(l))) {
      const prompt = line.match(/[“„]([^“”]+)[“”]/)[1];
      assert.ok(tail.includes(prompt));
    }
  }
});

test('confirmed-packet validation refuses stale draft status and a missing prompt', () => {
  assert.ok(packetErrors(en.replace('CONFIRMED', 'UNCONFIRMED'), 'en-US', {confirmed: true}).length);
  assert.ok(packetErrors(en.replace(/^3\..*$/m, ''), 'en-US', {confirmed: true}).some(e => e.includes('Try this count')));
});

for (const area of ['iceland-docex', 'iceland-treasury']) {
  const enA = read(`drafts/setup-guidance/${area}/en-US.md`);
  const isA = read(`drafts/setup-guidance/${area}/is-IS.md`);
  test(`accepts the ${area} draft in English and Icelandic`, () => {
    assert.deepEqual(packetErrors(enA, 'en-US'), []);
    assert.deepEqual(packetErrors(isA, 'is-IS'), []);
  });
}

test('keeps DocEx catalogue values and What you need out of the live registry and setup pages', () => {
  const apps = JSON.parse(read('data/apps.json')).apps;
  const docex = apps.find((app) => app.name === 'Bifrost Iceland DocEx');
  assert.ok(docex, 'Bifrost Iceland DocEx is in the catalogue');
  for (const field of ['tryFirst', 'tryFirst_is', 'examples', 'examples_is', 'scenario', 'scenario_is', 'whatYouNeed']) {
    assert.equal(docex[field], undefined, field);
  }
  assert.equal(read('help/iceland-docex/docex-setup.md').includes('## What you need'), false);
  assert.equal(read('i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md').includes('## Hvað þú þarft'), false);
});

test('keeps Treasury proposals out of the live catalogue and setup help', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find((app) => app.name === 'Bifrost Iceland Treasury');
  assert.ok(app);
  for (const field of ['tryFirst', 'tryFirst_is', 'examples', 'examples_is', 'scenario', 'scenario_is', 'whatYouNeed']) {
    assert.equal(app[field], undefined, field);
  }
  assert.equal(read('help/iceland-treasury/treasury-setup.md').includes('## What you need'), false);
  assert.equal(read('i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-treasury/current/treasury-setup.md').includes('## Hvað þú þarft'), false);
});

test('Iceland publication retains all unsplit confirmed cells and shared Skatturinn ownership', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find(a => a.name === 'Bifrost Iceland');
  for (const [packet, lang] of [[en, 'en'], [is, 'is']]) {
    const rows = packet.split(/## (?:What you need|Hvað þú þarft)/)[1].split('\n## ')[0].split('\n').filter(l => l.startsWith('| ')).slice(2).map(l => l.split('|').slice(1, -1).map(c => c.trim().replaceAll('**', '')));
    assert.equal(rows.length, 5);
    for (const [source, published] of [[0, 0], [1, 1], [2, 2], [4, 6]]) {
      ['value', 'whose', 'whoAtCustomer', 'askFor'].forEach((field, i) => assert.equal(app.whatYouNeed[published][field][lang], rows[source][i]));
    }
    for (const i of [3, 4, 5]) {
      assert.equal(app.whatYouNeed[i].whose[lang], rows[3][1]);
      assert.equal(app.whatYouNeed[i].whoAtCustomer[lang], rows[3][2]);
    }
  }
});
