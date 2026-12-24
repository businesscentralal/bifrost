import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {guidanceErrors} from './lib/guidance.mjs';

const schema = JSON.parse(readFileSync(new URL('../data/apps.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv2020({allErrors: true, strict: true});
addFormats(ajv);
const validate = ajv.compile(schema);

// Placeholder text only: real values come from the confirmed setup guidance (#242 AC06).
const app = (fields = {}) => ({
  appId: '47acac54-3873-496f-9e88-157f36413e89', name: 'Bifrost Test', publisher: 'Origo', summary: 'A test app.',
  domains: ['inventory'], foundationMinVersion: '28.0.0.0', status: 'available',
  links: {appSource: null, docs: null, repository: null, support: null, logo: 'static/img/apps/warehouse.png'},
  ...fields,
});
const doc = (fields) => ({$schema: 'x', apps: [app(fields)]});
const ok = (fields) => {
  assert.equal(validate(doc(fields)), true, JSON.stringify(validate.errors));
  assert.deepEqual(guidanceErrors([app(fields)]), []);
};
const schemaBad = (fields) => assert.equal(validate(doc(fields)), false);
const full = {
  tryFirst: 'Test try first', tryFirst_is: 'Prófun fyrst',
  examples: {everyday: 'Everyday test', advanced: 'Advanced test'},
  examples_is: {everyday: 'Dagleg prófun', advanced: 'Ítarleg prófun'},
  scenario: 'Test scenario', scenario_is: 'Prófunardæmi',
};

test('accepts an app without guidance fields and with all of them', () => {
  ok({});
  ok(full);
});

test('accepts values at the length limits, EN and is-IS', () => {
  const a = 'a'.repeat(120);
  const s = 'þ'.repeat(160);
  ok({tryFirst: a, tryFirst_is: 'ð'.repeat(120), examples: {everyday: a, advanced: a}, examples_is: {everyday: 'æ'.repeat(120), advanced: 'ö'.repeat(120)}, scenario: 'b'.repeat(160), scenario_is: s});
});

test('refuses values over the limits, multi-line, empty or of the wrong shape', () => {
  schemaBad({...full, tryFirst: 'a'.repeat(121)});
  schemaBad({...full, scenario_is: 'a'.repeat(161)});
  schemaBad({...full, examples: {everyday: 'a'.repeat(121), advanced: 'b'}});
  schemaBad({...full, tryFirst: 'line one\nline two'});
  schemaBad({...full, scenario: ''});
  schemaBad({...full, examples: {everyday: 'only one'}});
  schemaBad({...full, examples_is: {everyday: 'a', advanced: 'b', extra: 'c'}});
  schemaBad({...full, tryFirst: 42});
  schemaBad({...full, tryFirstIs: 'misspelt twin'});
});

test('every English field needs its Icelandic twin and the other way round', () => {
  assert.deepEqual(guidanceErrors([app({tryFirst: 'x'})]), ['"Bifrost Test": tryFirst is set but tryFirst_is is missing']);
  assert.deepEqual(guidanceErrors([app({scenario_is: 'x'})]), ['"Bifrost Test": scenario_is is set but scenario is missing']);
  const {examples_is: _drop, ...noTwin} = full;
  assert.deepEqual(guidanceErrors([app(noTwin)]), ['"Bifrost Test": examples is set but examples_is is missing']);
});

test('refuses blank (whitespace-only) values', () => {
  assert.deepEqual(guidanceErrors([app({...full, tryFirst_is: '   '})]), ['"Bifrost Test": tryFirst_is is blank']);
  assert.deepEqual(guidanceErrors([app({...full, examples: {everyday: ' ', advanced: 'x'}})]), ['"Bifrost Test": examples.everyday is blank']);
});

test('the current catalogue passes', () => {
  const data = JSON.parse(readFileSync(new URL('../data/apps.json', import.meta.url), 'utf8'));
  assert.equal(validate(data), true, JSON.stringify(validate.errors));
  assert.deepEqual(guidanceErrors(data.apps), []);
});
