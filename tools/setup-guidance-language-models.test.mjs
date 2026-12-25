import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogueValues, packetErrors} from './lib/setup-guidance-packet.mjs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('confirmed-packet validation rejects missing confirmation and pending markers', () => {
  for (const locale of ['en-US', 'is-IS']) {
    const packet = read(`drafts/setup-guidance/language-models/${locale}.md`);
    assert.ok(packetErrors(packet.replaceAll('CONFIRMED', ''), locale, {confirmed: true}).includes('missing confirmation or conflicting draft status'));
    assert.ok(packetErrors(packet + '\nUNCONFIRMED', locale, {confirmed: true}).includes('missing confirmation or conflicting draft status'));
    assert.ok(packetErrors(packet, locale).includes('missing UNCONFIRMED marker'), 'draft checks remain the default for other packets');
  }
});

test('confirmed-packet validation retains required sections, prompts, secrets rule and catalogue limits', () => {
  for (const [locale, heading, secrets] of [
    ['en-US', '## What you need', 'Never send secrets by email or chat'],
    ['is-IS', '## Hvað þú þarft', 'Aldrei senda leyndarmál í tölvupósti eða spjalli'],
  ]) {
    const packet = read(`drafts/setup-guidance/language-models/${locale}.md`);
    for (const phrase of [heading, secrets]) {
      assert.ok(packetErrors(packet.replaceAll(phrase, ''), locale, {confirmed: true}).includes('missing: ' + phrase));
    }
    assert.ok(packetErrors(packet.replace(/^3\. .*$/m, ''), locale, {confirmed: true}).includes('Try this count is 2, expected 3'));
    const tooLong = packet.replace(/(\| `tryFirst` \| CONFIRMED \| )[^|]+/, '$1' + 'A'.repeat(121) + ' ');
    assert.ok(packetErrors(tooLong, locale, {confirmed: true}).includes('tryFirst is 121 characters; limit is 120'));
    assert.ok(packetErrors(packet.replace(/^\| `scenario`.*$/m, ''), locale, {confirmed: true}).includes('missing catalogue value scenario'));
    const blank = packet.replace(/(\| `scenario` \| CONFIRMED \| )[^|]+/, '$1 ');
    assert.ok(packetErrors(blank, locale, {confirmed: true}).includes('scenario is blank'));
  }
});

test('confirmed language-models packet is complete in both locales and published verbatim', () => {
  for (const locale of ['en-US', 'is-IS']) {
    const packet = read('drafts/setup-guidance/language-models/' + locale + '.md');
    assert.deepEqual(packetErrors(packet, locale, {confirmed: true}), []);
    assert.doesNotMatch(packet, /\b(?:UNCONFIRMED|draft|drög)\b/i, 'pending status markers must be removed');
    assert.ok(packet.includes('**CONFIRMED —'));
    for (const line of packet.split('\n').filter(line => line.startsWith('| `'))) {
      assert.ok(line.includes('| CONFIRMED |'), 'catalogue value must be confirmed');
    }
    assert.ok(packet.includes('https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7697066056'));
  }
  const app = JSON.parse(read('data/apps.json')).apps.find((app) => app.name === 'Bifrost Language Models');
  assert.ok(app);
  assert.equal(app.whatYouNeed.length, 8);
  for (const [locale, lang, suffix, pagePath] of [
    ['en-US', 'en', '', 'help/language-models/language-models-setup.md'],
    ['is-IS', 'is', '_is', 'i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md'],
  ]) {
    const packet = read(`drafts/setup-guidance/language-models/${locale}.md`);
    const page = read(pagePath);
    const rows = packet.split('\n').filter(line => line.startsWith('| ')).slice(2, 10)
      .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
    for (const [i, row] of rows.entries()) {
      for (const [j, field] of ['value', 'whose', 'whoAtCustomer', 'askFor'].entries()) {
        assert.equal(app.whatYouNeed[i][field][lang], row[j], `${locale}: row ${i} ${field}`);
      }
    }
    const values = catalogueValues(packet);
    assert.equal(app['tryFirst' + suffix], values.tryFirst);
    assert.equal(app['scenario' + suffix], values.scenario);
    for (const kind of ['everyday', 'advanced']) {
      assert.equal(app['examples' + suffix][kind], values['examples.' + kind]);
    }
    assert.equal(page.includes('UNCONFIRMED'), false);
    assert.equal(page.split('::what-you-need{app="language-models"}').length, 2);
    assert.ok(page.includes(packet.match(/```text\n[\s\S]*?\n```/)[0]), 'copyable kick-off must match confirmation');
    const prompts = packet.match(/^[123]\. .*$/gm);
    assert.equal(prompts.length, 3);
    // The page is living text: the Icelandic page writes the prompts in Icelandic quotation marks. The
    // words of each confirmed prompt must still be there, as the three numbered lines under Try this.
    const tail = page.split(/## (?:Try this|Prófaðu þetta)/)[1];
    assert.ok(tail, 'Try this section');
    assert.equal((tail.match(/^[123]\. /gm) || []).length, 3, 'three prompts under Try this');
    for (const line of prompts) {
      const prompt = line.match(/[“„]([^“”]+)[“”]/)[1];
      assert.ok(tail.includes(prompt), prompt);
    }
    // The Icelandic page names the two key actions by their captions in Business Central, which differ from
    // the words of the packet, so the paragraph is checked for its facts and not word for word.
    const lead = lang === 'en' ? 'For providers other than Copilot' : 'Fyrir aðrar veitur en Copilot';
    assert.ok(packet.split('\n\n').some(paragraph => paragraph.startsWith(lead)));
    const shared = page.split('\n\n').find(paragraph => paragraph.startsWith(lead));
    assert.ok(shared, 'shared key and endpoint instructions must be preserved');
    for (const fact of lang === 'en'
      ? ['Set Shared API Key (BIFROST ChatSvc ori)', 'Set Personal API Key', 'A personal key takes priority', 'only whether a key is stored', 'Azure OpenAI and Custom LLM', 'Base URL, Chat Path and Models Path', 'not by an AI agent']
      : ['Setja inn sameiginlegan API-lykil (BIFROST ChatSvc ori)', 'Setja inn persónulegan API-lykil', 'Persónulegur lykill hefur forgang', 'aðeins hvort lykill sé skráður', 'Azure OpenAI og Sérsniðið LLM', 'Grunnslóð, Spjallslóð og Líkanaslóð', 'ekki af gervigreindarfulltrúa']) {
      assert.ok(shared.includes(fact), `${locale}: ${fact}`);
    }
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
    for (const cell of cells) assert.ok(cell.length > 0, 'each prerequisite cell must have content');
    assert.ok(cells[0].includes(selfHosted), 'prerequisite must identify the self-hosted model');
    assert.ok(cells[3].includes(contextWindow), 'ask for the model context window');
    assert.ok(cells[3].includes(contextField), 'name the field used to enter the context window');
    assert.ok(cells[4].includes(card), 'cite the published model-card help for this locale');
    assert.ok(read(card).includes('**' + contextField + '**'), 'field caption must be published');
  });
}

test('confirmed packet covers every enabled provider and preserves the Copilot boundary in both languages', () => {
  for (const [locale, providers, copilot, online, capability] of [
    ['en-US', ['Copilot', 'OpenAI', 'Azure OpenAI', 'Custom LLM', 'Anthropic', 'xAI (Grok)', 'Google (Gemini)'], 'no outside key or configuration needed', 'Business Central online', 'Bifrost Copilot'],
    ['is-IS', ['Copilot', 'OpenAI', 'Azure OpenAI', 'Sérsniðið LLM', 'Anthropic', 'xAI (Grok)', 'Google (Gemini)'], 'enginn utanaðkomandi lykill eða uppsetning nauðsynleg', 'Business Central í skýinu', 'Bifröst Copilot'],
  ]) {
    const packet = read(`drafts/setup-guidance/language-models/${locale}.md`);
    const rows = packet.split('\n## ')[1].split('\n').filter(l => l.startsWith('| ')).slice(2);
    assert.equal(rows.length, 8);
    for (const provider of providers) assert.ok(rows.some(l => l.startsWith(`| ${provider}`)), provider);
    const scenario = packet.split('\n').find(l => l.startsWith('| `scenario`'));
    assert.ok(scenario.includes('Copilot'));
    const third = packet.split('\n').find(l => l.startsWith('3. '));
    assert.ok(third.includes(locale === 'en-US' ? 'provider and model' : 'veitanda'));
    const row = rows[0];
    for (const fact of [copilot, online, capability]) assert.ok(row.includes(fact), fact);
    for (const row of rows) {
      const cells = row.split('|').slice(1, -1).map(c => c.trim());
      assert.equal(cells.length, 5);
      cells.forEach(c => assert.ok(c.length > 0));
      [100, 120, 100, 240].forEach((limit, i) => assert.ok(cells[i].length <= limit, `${locale}: cell ${i} exceeds ${limit}`));
    }
  }
});
