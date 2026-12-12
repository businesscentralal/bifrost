import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {packetErrors} from './lib/setup-guidance-packet.mjs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('orchestrator draft is complete in both locales and remains unpublished', () => {
  for (const locale of ['en-US', 'is-IS']) {
    assert.deepEqual(packetErrors(read('drafts/setup-guidance/orchestrator/' + locale + '.md'), locale), []);
  }
  const app = JSON.parse(read('data/apps.json')).apps.find((app) => app.name === 'Bifrost Orchestrator');
  assert.ok(app);
  for (const field of ['tryFirst', 'tryFirst_is', 'examples', 'examples_is', 'scenario', 'scenario_is', 'whatYouNeed']) {
    assert.equal(app[field], undefined, field);
  }
  for (const page of ['help/orchestrator/orchestrator-setup.md', 'i18n/is-IS/docusaurus-plugin-content-docs-help-orchestrator/current/orchestrator-setup.md']) {
    assert.equal(read(page).includes('UNCONFIRMED'), false);
    assert.equal(read(page).includes(':::what-you-need'), false);
  }
});
