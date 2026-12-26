import assert from 'node:assert/strict';
import {test} from 'node:test';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {BLOCKED_NAME_HASHES, findBlockedNames, findDuplicateEntries, findRepositoryNames, nameHash} from './check-changelog-repos.mjs';

const hits = text => findRepositoryNames(text).map(hit => hit.value);
const script = fileURLToPath(new URL('./check-changelog-repos.mjs', import.meta.url));

for (const value of [
  'businesscentralal/bifrost', 'OrigoSoftwareSolutions/bc-origo-bifrost-core#1878',
  'https://github.com/example-owner/example-repo/pull/5', 'github.com/example-owner/example-repo',
  'bc-origo-bifrost-odbc', 'bc-origo-bifrost-odbc#91',
  'core#1', 'iceland#457', 'Orchestrator#344', 'bifrost#326', 'bifrost-support#9', 'language-models#168',
  'iceland-docex#3', 'iceland-treasury#4', 'csp#5', 'subscription-billing#6',
]) {
  test(`caught: ${value}`, () => assert.deepEqual(hits(`- Help (Refs ${value}): text.`), [value]));
}

test('each reference is counted once and reported with its line', () => {
  assert.deepEqual(findRepositoryNames('- ok\n- core#1, core#2.'), [{line: 2, value: 'core#1'}, {line: 2, value: 'core#2'}]);
});

test('a Markdown link to a repository is caught', () => {
  assert.deepEqual(hits('[the fix](https://github.com/example-owner/example-repo)'), ['https://github.com/example-owner/example-repo']);
});

for (const text of [
  '', '- Fixed (Refs #123, PR #606).', '- Iceland, Icelandic, Orchestrator, Foundation, Attachments, ODBC and Projects.',
  '- docs/language-models/release-notes.md, drafts/setup-guidance/iceland-docex/ and `bifrost-groups`.',
  '- C# code, order#12, hardcore#1, the #1 choice and core #1.', '- CI fix (main red at 7b19f42).',
  '- https://learn.microsoft.com/dynamics365/business-central/',
]) {
  test(`allowed: ${text || '(empty)'}`, () => assert.deepEqual(hits(text), []));
}

test('the command fails with what to remove, and passes a clean file', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'changelog-repos-'));
  try {
    const file = path.join(dir, 'CHANGELOG.md');
    writeFileSync(file, '# Changelog\n- Help (Refs core#1).\n');
    const failed = spawnSync(process.execPath, [script, file], {encoding: 'utf8'});
    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /CHANGELOG\.md:2: remove "core#1"/);
    assert.match(failed.stderr, /in the pull request/);
    writeFileSync(file, '# Changelog\n- Help (Refs #1).\n');
    assert.equal(spawnSync(process.execPath, [script, file]).status, 0);
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});

// The tests use invented words, so that this public file names nobody.
const blocked = new Set(['Examplename', 'Exampleapp'].map(nameHash));
const names = text => findBlockedNames(text, blocked).map(hit => hit.value);

test('a blocked name is caught in every form it was written in', () => {
  assert.deepEqual(names('- Live on AppSource (confirmed by Examplename, 15.12.2026).'), ['Examplename']);
  assert.deepEqual(names("- Staging only, awaiting EXAMPLENAME's sign-off."), ['EXAMPLENAME']);
  assert.deepEqual(names('- New (examplename 02.12.2026).'), ['examplename']);
  assert.deepEqual(names('- The Exampleapp section is removed.'), ['Exampleapp']);
});

test('a blocked name is reported with its line, and other words pass', () => {
  assert.deepEqual(findBlockedNames('- ok\n- by Examplename.', blocked), [{line: 2, value: 'Examplename'}]);
  assert.deepEqual(names('- Live on AppSource (confirmed 15.12.2026). Examplenames and Exampleapps are other words.'), []);
});

test('the real list is used when none is given, and a clean line passes it', () => {
  assert.equal(BLOCKED_NAME_HASHES.size, 7);
  for (const hash of BLOCKED_NAME_HASHES) assert.match(hash, /^[0-9a-f]{16}$/);
  assert.deepEqual(findBlockedNames('- Foundation 28.0.24 live on AppSource (confirmed 13.12.2026).'), []);
});

test('an entry written twice under one heading is reported at the repeat', () => {
  const text = '# Changelog\n## [Unreleased]\n- One.\n- Two.\n\n- One.\n- One. \n';
  assert.deepEqual(findDuplicateEntries(text), [{line: 6, first: 3}, {line: 7, first: 3}]);
});

test('the same entry under two headings, and repeated sub-headings, are allowed', () => {
  const text = '## [2.0.0]\n### Fixed\n- Typo.\n\n### Fixed\n- Other.\n## [1.0.0]\n### Fixed\n- Typo.\n';
  assert.deepEqual(findDuplicateEntries(text), []);
});

test('the command fails on a duplicate entry and prints a hash', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'changelog-repos-'));
  try {
    const file = path.join(dir, 'CHANGELOG.md');
    writeFileSync(file, '# Changelog\n## [Unreleased]\n- Help.\n- Help.\n');
    const failed = spawnSync(process.execPath, [script, file], {encoding: 'utf8'});
    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /CHANGELOG\.md:4: the same entry is on line 3/);
    const hashed = spawnSync(process.execPath, [script, 'hash', ' Examplename '], {encoding: 'utf8'});
    assert.equal(hashed.stdout.trim(), nameHash('examplename'));
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});
