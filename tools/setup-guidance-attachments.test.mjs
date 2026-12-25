import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalogueValues} from './lib/setup-guidance-packet.mjs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('confirmed Attachments guidance preserves both packet languages and catalogue values', () => {
  const app = JSON.parse(read('data/apps.json')).apps.find(a => a.name === 'Bifrost Attachments');
  assert.equal(app.whatYouNeed.length, 3);
  for (const [locale, lang, suffix, page] of [
    ['en-US', 'en', '', 'help/attachments/attachments-setup.md'],
    ['is-IS', 'is', '_is', 'i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/attachments-setup.md'],
  ]) {
    // The Icelandic page and catalogue name the action Storage Setup Wizard by its caption in Business Central
    // (Uppsetningarleiðsögn geymslu); the confirmed packet has the caption the action had when it was confirmed.
    // The new caption is feminine, so "er notað" before it becomes "er notuð".
    // Apart from that the packet is published word for word.
    const confirmed = read(`drafts/setup-guidance/attachments/${locale}.md`);
    const packet = lang === 'is'
      ? confirmed
        .replaceAll('er notað Leiðsagnarforrit geymsluuppsetningar', 'er notuð Uppsetningarleiðsögn geymslu')
        .replaceAll('Leiðsagnarforrit geymsluuppsetningar', 'Uppsetningarleiðsögn geymslu')
      : confirmed;
    const help = read(page);
    assert.ok(packet.includes('CONFIRMED'));
    assert.ok(!packet.includes('UNCONFIRMED'));
    assert.ok(!help.includes('UNCONFIRMED'));
    assert.ok(help.includes('::what-you-need{app="attachments"}'));
    assert.ok(help.includes(packet.match(/```text\n([\s\S]*?)\n```/)[1]));
    const prompts = packet.split('\n').filter(line => /^[123]\. /.test(line));
    assert.equal(prompts.length, 3);
    // The Icelandic page writes the prompts in Icelandic quotation marks („ “), the packet in English ones.
    // Apart from the marks, the page must still end with the three confirmed prompts, in order.
    const plain = (text) => text.replace(/[„“”]/g, '"');
    assert.ok(plain(help.trimEnd()).endsWith(plain(prompts.join('\n'))), 'three confirmed prompts must end the page');
    const values = catalogueValues(packet);
    assert.equal(app['tryFirst' + suffix], values.tryFirst);
    assert.deepEqual(app['examples' + suffix], {everyday: values['examples.everyday'], advanced: values['examples.advanced']});
    assert.equal(app['scenario' + suffix], values.scenario);
    for (const row of app.whatYouNeed) {
      for (const field of ['value', 'whose', 'whoAtCustomer', 'askFor']) assert.ok(packet.includes(row[field][lang]));
      assert.equal(row.issuerUrl, undefined, 'do not invent an issuer URL');
    }
    for (const provider of ['Azure Blob', 'Azure File Share', 'SharePoint']) assert.ok(help.includes(provider));
    assert.ok(!help.includes('Confirm'));
    assert.ok(help.includes(locale === 'en-US' ? 'Never send secrets by email or chat.' : 'Aldrei senda leyndarmál í tölvupósti eða spjalli.'));
  }
});
