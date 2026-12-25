import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogueValues} from './lib/setup-guidance-packet.mjs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('confirmed Telegram guidance preserves both packet languages and catalogue values', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find(a => a.name === 'Bifrost Orchestrator');
  assert.equal(app.whatYouNeed.length, 2);
  for (const [locale, lang, suffix, page] of [
    ['en-US', 'en', '', 'help/orchestrator/orchestrator-setup.md'],
    ['is-IS', 'is', '_is', 'i18n/is-IS/docusaurus-plugin-content-docs-help-orchestrator/current/orchestrator-setup.md'],
  ]) {
    const packet = read(`drafts/setup-guidance/orchestrator/${locale}.md`);
    const help = read(page);
    assert.ok(packet.includes('CONFIRMED'));
    assert.ok(!packet.includes('UNCONFIRMED'));
    assert.ok(!help.includes('UNCONFIRMED'));
    assert.ok(help.includes('::what-you-need{app="orchestrator"}'));
    assert.ok(help.includes(packet.match(/```text\n([\s\S]*?)\n```/)[1]));
    const prompts = packet.split('\n').filter(line => /^[123]\. /.test(line));
    assert.equal(prompts.length, 3);
    // The page is living text: the Icelandic page writes the prompts in Icelandic quotation marks. The
    // words of each confirmed prompt must still be there, as the three numbered lines under Try this.
    const tail = help.split(/## (?:Try this|Prófaðu þetta)/)[1];
    assert.ok(tail, 'Try this section');
    assert.equal((tail.match(/^[123]\. /gm) || []).length, 3);
    for (const line of prompts) {
      const prompt = line.match(/[“„]([^“”]+)[“”]/)[1];
      assert.ok(tail.includes(prompt), prompt);
    }
    const values = catalogueValues(packet);
    assert.equal(app['tryFirst' + suffix], values.tryFirst);
    assert.deepEqual(app['examples' + suffix], {everyday: values['examples.everyday'], advanced: values['examples.advanced']});
    assert.equal(app['scenario' + suffix], values.scenario);
    for (const row of app.whatYouNeed) {
      for (const field of ['value', 'whose', 'whoAtCustomer', 'askFor']) assert.ok(packet.includes(row[field][lang]));
      assert.equal(row.issuerUrl, undefined, 'do not invent an issuer URL');
    }
    assert.ok(help.includes(locale === 'en-US' ? 'Never send secrets by email or chat.' : 'Aldrei senda leyndarmál í tölvupósti eða spjalli.'));
    assert.ok(help.includes(locale === 'en-US' ? 'Prompt 2 sends a real notification' : 'Spurning 2 sendir raunverulega tilkynningu'));
  }
});
