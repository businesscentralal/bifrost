import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkReleaseOverview} from './check-release-overview.mjs';

const app = {
  name: 'Bifrost CSP', version: '28.0.1.49', released: '2026-12-18',
  releaseNotes: 'https://docs.bifrost.origo.is/en-us/csp/release-notes',
};
const dates = {'en-US': '18 December 2026', 'is-IS': '18. desember 2026'};
const row = (version, date, slug = 'csp') =>
  `| [Bifröst CSP](/${slug}/release-notes/) | ${version} | ${date} |`;

for (const [locale, date] of Object.entries(dates)) {
  test(`${locale}: clean table matches the released app and three-part version`, () => {
    const table = `| App | Version | Released |\n| --- | --- | --- |\n${row('28.0.1', date)}`;
    assert.deepEqual(checkReleaseOverview(table, [app], locale), []);
  });
  test(`${locale}: missing row fails even if another app has the same version and date`, () => {
    assert.match(checkReleaseOverview(row('28.0.1', date, 'other'), [app], locale).join(), /missing overview row/);
  });
  test(`${locale}: not-released row fails`, () => {
    const text = locale === 'en-US' ? 'Not released yet' : 'Ekki komið út';
    assert.match(checkReleaseOverview(row(text, ''), [app], locale).join(), /overview shows not released/);
  });
  test(`${locale}: wrong version fails`, () => {
    assert.match(checkReleaseOverview(row('28.0.0', date), [app], locale).join(), /expected version 28\.0\.1/);
  });
  test(`${locale}: wrong date fails`, () => {
    assert.match(checkReleaseOverview(row('28.0.1', date.replace('18', '17')), [app], locale).join(), /expected release date/);
  });
  test(`${locale}: empty date fails`, () => {
    assert.match(checkReleaseOverview(row('28.0.1', ''), [app], locale).join(), /got \(empty\)/);
  });
  test(`${locale}: DATE placeholder in both places passes`, () => {
    assert.deepEqual(checkReleaseOverview(row('28.0.1', 'DATE'), [{...app, released: 'DATE'}], locale), []);
  });
  test(`${locale}: DATE release with a real overview date fails`, () => {
    assert.deepEqual(checkReleaseOverview(row('28.0.1', date), [{...app, released: 'DATE'}], locale),
      [`${locale}: Bifrost CSP: expected release date DATE, got ${date}`]);
  });
  test(`${locale}: DATE release with an empty overview date fails`, () => {
    assert.deepEqual(checkReleaseOverview(row('28.0.1', ''), [{...app, released: 'DATE'}], locale),
      [`${locale}: Bifrost CSP: expected release date DATE, got (empty)`]);
  });
  test(`${locale}: real release with DATE in the overview fails`, () => {
    assert.deepEqual(checkReleaseOverview(row('28.0.1', 'DATE'), [app], locale),
      [`${locale}: Bifrost CSP: expected release date ${date}, got DATE`]);
  });
  test(`${locale}: unrelated unreleased rows are outside versions.json scope`, () => {
    assert.deepEqual(checkReleaseOverview(`${row('28.0.1', date)}\n${row('Not released yet', '', 'odbc')}`, [app], locale), []);
  });
  test(`${locale}: released apps are matched by link rather than display name or row order`, () => {
    const other = {...app, name: 'Another app', version: '29.1.2.99',
      releaseNotes: 'https://docs.bifrost.origo.is/en-us/other/release-notes/'};
    const table = `${row('29.1.2', date, 'other')}\r\n${row('28.0.1', date)}`;
    assert.deepEqual(checkReleaseOverview(table, [app, other], locale), []);
  });
}
