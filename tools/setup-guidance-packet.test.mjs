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
