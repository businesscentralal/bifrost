import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const source = readFileSync(new URL('./check-docs.mjs', import.meta.url), 'utf8');
const hash = (value) => createHash('sha256').update(value).digest('hex').slice(0, 16);
const protectedNames = [
  'a046c4f0a310ac2f', '17214a07d5b7578b',
  '2756636f5ac88609', '90a45c6dcbb66d38',
  '9a91356d3b648e62',
];
const protectedRoutes = [
  '3930e671c9e40dee',
  'dc0d200aaebbf548',
];

// Run the actual CLI against isolated content; fixtures never enter the public docs tree.
function check(content, file = 'docs/attachments/fixture.md', checker = source) {
  const root = mkdtempSync(path.join(tmpdir(), 'bifrost-ip-boundary-'));
  try {
    mkdirSync(path.join(root, 'tools'), {recursive: true});
    writeFileSync(path.join(root, 'tools/check-docs.mjs'), checker);
    mkdirSync(path.dirname(path.join(root, file)), {recursive: true});
    writeFileSync(path.join(root, file), content);
    const result = spawnSync(process.execPath, [path.join(root, 'tools/check-docs.mjs')], {encoding: 'utf8'});
    assert.equal(result.error, undefined);
    return {status: result.status, output: result.stdout + result.stderr};
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
}

test('Attachments names are allowed in English and Icelandic content, case insensitively', () => {
  for (const file of ['docs/attachments/fixture.md', 'help/attachments/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-attachments/current/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/fixture.md']) {
    assert.equal(check('Bifrost Attachments · Bifröst Attachments · ATTACHMENTS', file).status, 0, file);
  }
});

test('Attachments docs and help links are allowed', () => {
  assert.equal(check('[Overview](/attachments/) [Setup](/help/attachments/storage-setup/)').status, 0);
});

test('Sustainability names and routes are allowed on the first-release chapter', () => {
  for (const file of ['docs/sustainability/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-sustainability/current/fixture.md']) {
    assert.equal(check('Bifrost Sustainability · Bifröst Sustainability [Overview](/sustainability/)', file).status, 0, file);
  }
});

test('Dimensions names and routes are allowed on the first-release chapter', () => {
  for (const file of ['docs/dimensions/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-dimensions/current/fixture.md']) {
    assert.equal(check('Bifrost Dimensions · Bifröst Dimensions [Overview](/dimensions/)', file).status, 0, file);
  }
});

test('CSP names and routes are allowed on the first-release chapter', () => {
  for (const file of ['docs/csp/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-csp/current/fixture.md']) {
    assert.equal(check('Bifrost CSP · Bifröst CSP [Overview](/csp/)', file).status, 0, file);
  }
});

test('Subcontracting names and routes are allowed on the first-release chapter', () => {
  for (const file of ['docs/subcontracting/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-subcontracting/current/fixture.md']) {
    assert.equal(check('Bifrost Subcontracting · Bifröst Subcontracting [Overview](/subcontracting/)', file).status, 0, file);
  }
});

test('published Orchestrator names and routes are allowed', () => {
  for (const file of ['docs/orchestrator/fixture.md', 'help/orchestrator/fixture.md']) {
    assert.equal(check('Bifrost Orchestrator · Bifröst Orchestrator [Overview](/orchestrator/) [Help](/help/orchestrator/playbooks/)', file).status, 0, file);
  }
});

test('Inventory, Subscription Billing, Warehouse and Iceland publication changes coexist', () => {
  for (const app of ['inventory', 'subscription-billing', 'warehouse', 'iceland']) {
    for (const file of [`docs/${app}/fixture.md`, `help/${app}/fixture.md`,
      `i18n/is-IS/docusaurus-plugin-content-docs-${app}/current/fixture.md`]) {
      const name = {'inventory': 'Bifrost Inventory', 'subscription-billing': 'Bifrost Subscription Billing', 'warehouse': 'Bifrost Warehouse', 'iceland': 'Bifrost Iceland'}[app];
      assert.equal(check(`${name} [Overview](/${app}/) [Help](/help/${app}/setup/)`, file).status, 0, file);
    }
  }
});

test('Iceland overview and actual context-help routes are permitted in both languages', () => {
  for (const file of ['docs/iceland-docex/fixture.md', 'help/iceland-docex/docex-setup.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md']) {
    assert.equal(check('Bifrost Iceland DocEx · Bifröst Ísland DocEx · DocEx [Overview](/iceland-docex/) [Setup](/help/iceland-docex/docex-setup/)', file).status, 0, file);
  }
  for (const file of ['docs/iceland/fixture.md', 'help/iceland/iceland-setup.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-iceland/current/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md']) {
    assert.equal(check('Bifrost Iceland · Bifröst Iceland [Overview](/iceland/) [Setup](/help/iceland/iceland-setup/)', file).status, 0, file);
  }
});

test('published Iceland Treasury names and routes are allowed, including its banks and agencies', () => {
  assert.equal(check('Bifröst Iceland Treasury connects Kvika banki. [Kvika banki](/iceland-treasury/banks/kvika/)', 'docs/iceland-treasury/fixture.md').status, 0, 'Kvika banki');
  for (const file of ['docs/iceland-treasury/fixture.md', 'help/iceland-treasury/treasury-setup.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-iceland-treasury/current/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-treasury/current/treasury-setup.md']) {
    assert.equal(check('Bifrost Iceland Treasury · Bifröst Ísland Fjárstýring · Iceland Treasury [Overview](/iceland-treasury/) [Setup](/help/iceland-treasury/treasury-setup/)', file).status, 0, file);
  }
  for (const name of ['Sparisjóðir', 'Sparisjodir', 'Gjaldskil', 'InKasso']) {
    assert.equal(check(`Bifröst Iceland Treasury connects ${name}.`, 'docs/iceland-treasury/fixture.md').status, 0, name);
  }
});

test('the complete unpublished hash inventory is retained', () => {
  const values = (name) => [...source.match(new RegExp('const ' + name + ' = new Set\\((\\[[\\s\\S]*?\\])\\);'))[1].matchAll(/'([a-f0-9]{16})'/g)].map((m) => m[1]);
  assert.deepEqual(values('UNPUBLISHED_NAME_HASHES'), protectedNames);
  assert.deepEqual(values('UNPUBLISHED_ROUTE_HASHES'), protectedRoutes);
});


test('the documentation exception is limited to Attachments and ODBC names and routes', () => {
  const names = source.match(/const DOCUMENTATION_NAME_EXCEPTIONS = new Set\(\s*(\[[\s\S]*?\])\.map\(shortHash\),?\s*\);/)[1];
  const routes = source.match(/const DOCUMENTATION_ROUTE_EXCEPTIONS = new Set\((\[[^\n]+\])\);/)[1];
  assert.deepEqual([...names.matchAll(/'([^']+)'/g)].map((m) => m[1]), ['attachments', 'bifrost attachments', 'odbc', 'bifrost odbc']);
  assert.deepEqual([...routes.matchAll(/shortHash\('([^']+)'\)/g)].map((m) => m[1]), ['attachments', 'odbc']);
});

test('every other unpublished name still blocks a line that also mentions Attachments', () => {
  const exceptions = new Set(['attachments', 'bifrost attachments', 'odbc', 'bifrost odbc'].map(hash));
  for (const protectedHash of protectedNames.filter((h) => !exceptions.has(h))) {
    // Substitute a synthetic name to exercise hashed matching without disclosing private app names.
    const checker = source.replace("'" + protectedHash + "'", "'" + hash('unpublished fixture') + "'");
    const result = check('Bifröst Attachments and Unpublished Fixture', undefined, checker);
    assert.equal(result.status, 1, protectedHash);
    assert.match(result.output, /\[unpublished app\]/);
  }
});

test('every other unpublished route still blocks docs and help links alongside Attachments', () => {
  for (const protectedHash of protectedRoutes.filter((h) => ![hash('attachments'), hash('odbc')].includes(h))) {
    const checker = source.replace("'" + protectedHash + "'", "'" + hash('unpublished-fixture') + "'");
    for (const prefix of ['', 'help/']) {
      const result = check('[Attachments](/attachments/) [Other](/' + prefix + 'unpublished-fixture/page/)', undefined, checker);
      assert.equal(result.status, 1, protectedHash + prefix);
      assert.match(result.output, /\[unpublished app\]/);
    }
  }
});

test('Attachments pages still reject infrastructure vocabulary', () => {
  const result = check('Bifröst Attachments uses Key Vault');
  assert.equal(result.status, 1);
  assert.match(result.output, /\[Key Vault\]/);
});

test('Attachments pages still reject message-type names', () => {
  const result = check('Bifröst Attachments: Private.Entity.Read');
  assert.equal(result.status, 1);
  assert.match(result.output, /\[message type name\]/);
});

test('Attachments help must not acquire an index page', () => {
  const result = check('Bifröst Attachments', 'help/attachments/index.md');
  assert.equal(result.status, 1);
  assert.match(result.output, /\[help index page\]/);
});


test('ODBC documentation permission applies in both languages without relaxing other boundaries', () => {
  for (const file of ['docs/odbc/fixture.md', 'help/odbc/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-odbc/current/fixture.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-odbc/current/fixture.md']) {
    assert.equal(check('Bifrost ODBC · Bifröst ODBC · ODBC [Overview](/odbc/) [Help](/help/odbc/odbc-source/)', file).status, 0, file);
    for (const forbidden of ['Key Vault', 'Private.Entity.Read']) {
      assert.equal(check('Bifröst ODBC ' + forbidden, file).status, 1, file + forbidden);
    }
  }
  assert.equal(check('Bifröst ODBC', 'help/odbc/index.md').status, 1);
});
