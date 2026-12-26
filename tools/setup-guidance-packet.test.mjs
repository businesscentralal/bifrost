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

// The setup page and the catalogue are living text. Since the packet was confirmed they have a row for
// Nova, a kick-off message without the consultant line and other vocabulary in Icelandic, so the rows
// and the kick-off message are not compared with the packet word for word. What must stay true is
// checked here.
test('publishes the confirmed Iceland catalogue values and every prerequisite row', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find(a => a.name === 'Bifrost Iceland');
  for (const [packet, suffix] of [[en, ''], [is, '_is']]) {
    const values = catalogueValues(packet);
    assert.equal(app['tryFirst' + suffix], values.tryFirst);
    assert.deepEqual(app['examples' + suffix], {everyday: values['examples.everyday'], advanced: values['examples.advanced']});
    assert.equal(app['scenario' + suffix], values.scenario);
  }
  const skatturinn = [];
  for (const word of ['Licence', 'Umsjá user name', 'Síminn', 'Nova', 'VAT Password', 'Payroll Password', 'Capital Income Tax Password', 'Skilagrein']) {
    const row = app.whatYouNeed.find(r => r.value.en.includes(word));
    assert.ok(row, word);
    if (word.endsWith('Password')) skatturinn.push(row);
  }
  for (const row of app.whatYouNeed) {
    for (const field of ['value', 'whose', 'whoAtCustomer', 'askFor']) {
      assert.ok(row[field].en && row[field].is, field);
    }
  }
  for (const row of skatturinn) {
    assert.deepEqual(row.whose, skatturinn[0].whose);
    assert.deepEqual(row.whoAtCustomer, skatturinn[0].whoAtCustomer);
  }
  assert.ok(skatturinn[0].whose.en.includes('**Test** and **Live**') || skatturinn[0].whose.en.includes('Test and Live'));
});

test('publishes both setup pages with a safe kick-off, the three prompts and the Skatturinn facts', () => {
  for (const [packet, page, guard, fallback, company, secrets, testFirst] of [
    [en, 'help/iceland/iceland-setup.md', 'Start with **Test**', 'the payroll password is used', '**Company Information**',
      'Never send secrets by email or chat.', 'Skatturinn Client Type to Test'],
    [is, 'i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md', 'Byrjaðu á **Prófun**', 'staðgreiðslulykilorðið notað', '**Fyrirtækjaupplýsingum**',
      'Aldrei senda leyndarmál í tölvupósti eða spjalli.', 'Tegund biðlara Skattsins á Prófun'],
  ]) {
    const help = read(page);
    assert.ok(help.includes('::what-you-need{app="iceland"}'));
    assert.ok(!help.includes('UNCONFIRMED'));
    for (const fact of [guard, fallback, company]) assert.ok(help.includes(fact), fact);
    const kickOff = help.match(/```text\n([\s\S]*?)\n```/);
    assert.ok(kickOff, 'kick-off message');
    for (const fact of [secrets, testFirst]) assert.ok(kickOff[1].includes(fact), fact);
    const tail = help.split(/## (?:Try this|Prófaðu þetta)/)[1];
    assert.equal((tail.match(/^[123]\. /gm) || []).length, 3);
    for (const line of packet.split('\n').filter(l => /^[123]\. /.test(l))) {
      const prompt = line.match(/[“„]([^“”]+)[“”]/)[1];
      assert.ok(tail.includes(prompt), prompt);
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
