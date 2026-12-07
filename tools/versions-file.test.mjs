import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSourceLiveError, applyReleasedCopy, missingLiveConfirmations, releasedCopyErrors, versionChanges} from './lib/versions-file.mjs';

const entry = () => ({
  schemaVersion: 1,
  updated: '2026-10-31',
  apps: [
    {
      appId: '7505e808-6e52-4b96-a328-82573391297a',
      name: 'Bifrost Foundation',
      version: '28.0.10.632',
      released: '2026-10-28',
      releaseNotes: 'https://docs.bifrost.origo.is/en-us/foundation/release-notes',
      brief: 'Bifrost bridge foundation for Business Central',
      description: 'Existing description.',
    },
  ],
});

const appJson = {
  id: '7505e808-6e52-4b96-a328-82573391297a',
  brief: 'Bifröst Iceland - Icelandic message types',
  description: 'Copied exactly, including punctuation.',
};

test('a complete entry passes and schemaVersion 1 is required', () => {
  assert.deepEqual(releasedCopyErrors(entry()), []);
  const broken = entry();
  broken.schemaVersion = 2;
  assert.match(releasedCopyErrors(broken).join('\n'), /schemaVersion must stay 1/);
});

test('brief and description must be present and non-empty on every entry', () => {
  const missing = entry();
  delete missing.apps[0].brief;
  missing.apps[0].description = '   ';
  const errors = releasedCopyErrors(missing).join('\n');
  assert.match(errors, /brief must be a non-empty string/);
  assert.match(errors, /description must be a non-empty string/);
});

test('applyReleasedCopy copies app.json text exactly and refuses an unlisted app', () => {
  const data = entry();
  const updated = applyReleasedCopy(data, appJson, {updated: '2026-11-02'});
  assert.equal(updated.brief, appJson.brief);
  assert.equal(updated.description, appJson.description);
  assert.equal(updated.version, '28.0.10.632');
  assert.equal(data.schemaVersion, 1);
  assert.equal(data.updated, '2026-11-02');
  assert.equal(data.apps.length, 1);
  assert.throws(
    () => applyReleasedCopy(data, {...appJson, id: '11111111-1111-1111-1111-111111111111', brief: 'x', description: 'y'}),
    /refusing to add an unreleased app/,
  );
});

test('applyReleasedCopy can set the released package version without adding apps', () => {
  const data = entry();
  applyReleasedCopy(data, appJson, {version: '28.0.11.1', released: '2026-11-02', updated: '2026-11-02'});
  assert.equal(data.apps[0].version, '28.0.11.1');
  assert.equal(data.apps[0].released, '2026-11-02');
  assert.equal(data.apps.length, 1);
  assert.throws(() => applyReleasedCopy(data, appJson, {version: '28.0'}), /four-part/);
});

test('DATE is the only non-date allowed for released and updated', () => {
  const data = entry();
  data.updated = 'DATE';
  data.apps[0].released = 'DATE';
  assert.deepEqual(releasedCopyErrors(data), []);
  applyReleasedCopy(data, appJson, {released: 'DATE', updated: 'DATE'});
  assert.equal(data.apps[0].released, 'DATE');
  assert.equal(data.updated, 'DATE');
  const bad = entry();
  bad.updated = 'SOON';
  bad.apps[0].released = 'SOON';
  const errors = releasedCopyErrors(bad).join('\n');
  assert.match(errors, /updated must be a YYYY-MM-DD date or the placeholder DATE/);
  assert.match(errors, /released "SOON" must be YYYY-MM-DD or the placeholder DATE/);
  assert.throws(() => applyReleasedCopy(entry(), appJson, {released: 'SOON'}), /placeholder DATE/);
});

test('a version change needs the version the AppSource listing shows (#249)', () => {
  const current = entry().apps[0];
  assert.match(appSourceLiveError(current, '28.0.11.700', undefined), /appsource-live-confirmed 28\.0\.11\.700/);
  assert.match(appSourceLiveError(current, '28.0.11.700', '28.0.10.632'), /does not match/);
  assert.equal(appSourceLiveError(current, '28.0.11.700', '28.0.11.700'), '');
  // Copy-only runs and an unchanged version need no confirmation.
  assert.equal(appSourceLiveError(current, undefined, undefined), '');
  assert.equal(appSourceLiveError(current, '28.0.10.632', undefined), '');
});

test('a pull request that changes a version needs an AppSource live line per app (#249)', () => {
  const before = entry();
  const after = entry();
  after.apps[0].version = '28.0.11.700';
  after.apps[0].released = '2026-11-30';
  const changes = versionChanges(before, after);
  assert.deepEqual(changes, [{appId: before.apps[0].appId, name: 'Bifrost Foundation', from: '28.0.10.632', to: '28.0.11.700'}]);
  assert.equal(missingLiveConfirmations(changes, undefined).length, 1);
  assert.equal(missingLiveConfirmations(changes, 'AppSource live: Bifrost Foundation 28.0.10.632').length, 1);
  assert.equal(missingLiveConfirmations(changes, 'AppSource live: Bifrost Foundation 28.0.11.7000').length, 1);
  assert.deepEqual(missingLiveConfirmations(changes, 'Release.\r\n- AppSource live: Bifrost Foundation 28.0.11.700\r\n'), []);
  assert.deepEqual(versionChanges(before, entry()), []);
});
