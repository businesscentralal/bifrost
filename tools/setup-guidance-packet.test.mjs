import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogueValues, packetErrors} from './lib/setup-guidance-packet.mjs';

const root = new URL('..', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

const en = read('drafts/setup-guidance/iceland/en-US.md');
const is = read('drafts/setup-guidance/iceland/is-IS.md');

test('accepts the Iceland draft in English and Icelandic', () => {
  assert.deepEqual(packetErrors(en, 'en-US'), []);
  assert.deepEqual(packetErrors(is, 'is-IS'), []);
});

test('rejects a packet that drops the secrets rule', () => {
  const broken = en.split('Never send secrets by email or chat').join('Send secrets however you like');
  assert.ok(packetErrors(broken, 'en-US').some((error) => error.includes('Never send secrets')));
});

test('rejects a tryFirst value past 120 characters', () => {
  const values = catalogueValues(en);
  const tooLong = en.replace(values.tryFirst, 'A'.repeat(121));
  assert.ok(packetErrors(tooLong, 'en-US').some((error) => error.includes('tryFirst is 121')));
});

test('keeps Iceland catalogue values out of the live registry', () => {
  const apps = JSON.parse(read('data/apps.json')).apps;
  const iceland = apps.find((app) => app.name === 'Bifrost Iceland');
  assert.ok(iceland, 'Bifrost Iceland is in the catalogue');
  for (const field of ['tryFirst', 'tryFirst_is', 'examples', 'examples_is', 'scenario', 'scenario_is', 'whatYouNeed']) {
    assert.equal(iceland[field], undefined, field);
  }
});

test('does not publish the What you need section on the setup help page yet', () => {
  const page = read('help/iceland/iceland-setup.md');
  const pageIs = read('i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md');
  assert.equal(page.includes('## What you need'), false);
  assert.equal(pageIs.includes('## Hvað þú þarft'), false);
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
