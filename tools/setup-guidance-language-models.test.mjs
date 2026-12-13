import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {packetErrors} from './lib/setup-guidance-packet.mjs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('language-models draft is complete in both locales and remains unpublished', () => {
  for (const locale of ['en-US', 'is-IS']) {
    assert.deepEqual(packetErrors(read('drafts/setup-guidance/language-models/' + locale + '.md'), locale), []);
  }
  const app = JSON.parse(read('data/apps.json')).apps.find((app) => app.name === 'Bifrost Language Models');
  assert.ok(app);
  for (const field of ['tryFirst', 'tryFirst_is', 'examples', 'examples_is', 'scenario', 'scenario_is', 'whatYouNeed']) {
    assert.equal(app[field], undefined, field);
  }
  for (const page of ['help/language-models/language-models-setup.md', 'i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md']) {
    assert.equal(read(page).includes('UNCONFIRMED'), false);
    assert.equal(read(page).includes(':::what-you-need'), false);
  }
});

test('language-models kick-offs include the documented chat permissions and action captions', () => {
  for (const [locale, source, captions] of [
    ['en-US', 'help/language-models/bifrost-lang-model-card.md', ['Test Connection', 'Try It']],
    ['is-IS', 'i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md', ['Prófa tengingu', 'Prófa']],
  ]) {
    const packet = read('drafts/setup-guidance/language-models/' + locale + '.md');
    const kickoff = packet.match(/```text\n([\s\S]*?)\n```/)[1];
    for (const permission of ['BIFROST Chat ori', 'BIFROST LLM Rd ori', 'BIFROST LLM Chat ori']) {
      assert.ok(kickoff.includes(permission), locale + ': missing ' + permission);
    }
    const actionLine = kickoff.split('\n').find((line) => line.includes(captions[0]));
    assert.ok(actionLine, locale + ': missing connection action');
    for (const caption of captions) {
      assert.ok(read(source).includes('**' + caption + '**'), locale + ': unpublished caption ' + caption);
      assert.match(actionLine, new RegExp('\\b' + caption + '(?= and | og |;|$)'), locale + ': missing action ' + caption);
    }
  }
});

for (const [locale, overview, card, administrator, contextField, contextWindow, selfHosted] of [
  ['en-US', 'docs/language-models/index.md', 'help/language-models/bifrost-lang-model-card.md',
    'Business Central administrator', 'Context Tokens', "model’s context window", 'self-hosted'],
  ['is-IS', 'i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/index.md',
    'i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md',
    'Kerfisstjóri', 'Samhengistákn', 'samhengisglugga líkansins', 'sjálfhýst'],
]) {
  test(locale + ': kick-off assigns the published language-model administrator permission', () => {
    const packet = read('drafts/setup-guidance/language-models/' + locale + '.md');
    const kickoff = packet.match(/```text\n([\s\S]*?)\n```/)[1];
    const adminLine = kickoff.split('\n').find((line) => line.startsWith(administrator));
    assert.ok(adminLine, 'missing administrator responsibility');
    assert.ok(adminLine.includes('BIFROST LLM ori'), 'administrator must have BIFROST LLM ori');
    const role = locale === 'en-US' ? 'create and change language models' : 'búa til og breyta mállíkönum';
    assert.ok(adminLine.includes(role), 'permission must cover creating and changing models');
    const publishedPermission = read(overview).split('\n').find((line) => line.includes('`BIFROST LLM ori`'));
    assert.ok(publishedPermission.includes(role), 'administrator role must match the published permission table');
  });

  test(locale + ': self-hosted prerequisite asks for the context window in the published field', () => {
    const packet = read('drafts/setup-guidance/language-models/' + locale + '.md');
    const prerequisites = packet.split('\n## ')[1];
    const row = prerequisites.split('\n').find((line) => line.startsWith('| ') && line.includes(contextField));
    assert.ok(row, 'missing self-hosted context-window prerequisite');
    const cells = row.split('|').slice(1, -1).map((cell) => cell.trim());
    assert.equal(cells.length, 5, 'prerequisite must have five columns');
    for (const cell of cells) assert.ok(cell.startsWith('**UNCONFIRMED:**'), 'each cell must be UNCONFIRMED');
    assert.ok(cells[0].includes(selfHosted), 'prerequisite must identify the self-hosted model');
    assert.ok(cells[3].includes(contextWindow), 'ask for the model context window');
    assert.ok(cells[3].includes(contextField), 'name the field used to enter the context window');
    assert.ok(cells[4].includes(card), 'cite the published model-card help for this locale');
    assert.ok(read(card).includes('**' + contextField + '**'), 'field caption must be published');
  });
}

test('revised draft covers every enabled provider and preserves the Copilot boundary in both languages', () => {
  for (const [locale, providers, copilot, online, capability] of [
    ['en-US', ['Copilot', 'OpenAI', 'Azure OpenAI', 'Custom LLM', 'Anthropic', 'xAI (Grok)', 'Google (Gemini)'], 'no outside key or configuration needed', 'Business Central online', 'Bifrost Copilot'],
    ['is-IS', ['Copilot', 'OpenAI', 'Azure OpenAI', 'Sérsniðið LLM', 'Anthropic', 'xAI (Grok)', 'Google (Gemini)'], 'enginn utanaðkomandi lykill eða uppsetning nauðsynleg', 'Business Central í skýinu', 'Bifröst Copilot'],
  ]) {
    const packet = read(`drafts/setup-guidance/language-models/${locale}.md`);
    const rows = packet.split('\n').filter(l => l.startsWith('| **UNCONFIRMED:**'));
    assert.equal(rows.length, 8);
    for (const provider of providers) assert.ok(rows.some(l => l.startsWith(`| **UNCONFIRMED:** ${provider}`)), provider);
    const scenario = packet.split('\n').find(l => l.startsWith('| `scenario`'));
    assert.ok(scenario.includes('Copilot'));
    const third = packet.split('\n').find(l => l.startsWith('3. **UNCONFIRMED:**'));
    assert.ok(third.includes(locale === 'en-US' ? 'provider and model' : 'veitanda'));
    const row = rows[0];
    for (const fact of [copilot, online, capability]) assert.ok(row.includes(fact), fact);
    for (const row of rows) {
      const cells = row.split('|').slice(1, -1).map(c => c.trim());
      assert.equal(cells.length, 5);
      cells.forEach(c => assert.ok(c.startsWith('**UNCONFIRMED:**')));
      [100, 120, 100, 240].forEach((limit, i) => assert.ok(cells[i].replace('**UNCONFIRMED:** ', '').length <= limit, `${locale}: cell ${i} exceeds ${limit}`));
    }
  }
});
