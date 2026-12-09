import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sitePath} from './lib/site-path.mjs';

test('a site URL maps to the locale-less path', () => {
  assert.equal(sitePath('https://docs.bifrost.origo.is/en-us/foundation/'), '/foundation/');
  assert.equal(sitePath('https://docs.bifrost.origo.is/is-is/foundation/release-notes#x'), '/foundation/release-notes#x');
});
test('another host or an invalid value stays unchanged', () => {
  assert.equal(sitePath('https://appsource.microsoft.com/en-us/product/x'), 'https://appsource.microsoft.com/en-us/product/x');
  assert.equal(sitePath('/already/relative/'), '/already/relative/');
});
test('the locale root maps to /', () => {
  assert.equal(sitePath('https://docs.bifrost.origo.is/en-us'), '/');
});
