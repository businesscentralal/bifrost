import {test} from 'node:test';
import assert from 'node:assert/strict';
import {orderAppSidebar} from './lib/app-sidebar.mjs';

const doc = (id, customProps) => ({type: 'doc', id, ...(customProps ? {customProps} : {})});
const cat = (label, items) => ({type: 'category', label, items});
const names = (items) => items.map((item) => (item.type === 'doc' ? item.id : `[${item.label}: ${item.items.map((i) => i.id ?? i.label).join(', ')}]`));

test('Foundation order: Overview, Setup Mode, Standard processes, Release notes, Reference', () => {
  // Generated order follows sidebar_position: index 1, setup-mode 3, standard-processes 3, listing 9, release-notes 90.
  const items = [doc('index'), cat('Standard processes', [doc('standard-processes/index'), doc('standard-processes/journals')]), doc('setup-mode'), doc('listing'), doc('release-notes')];
  assert.deepEqual(names(orderAppSidebar(items, 'en-US')), [
    'index', 'setup-mode', '[Standard processes: standard-processes/index, standard-processes/journals]', 'release-notes', '[Reference: listing]',
  ]);
});

test('a feature app keeps its usage guide among the processes and folds listing and scenarios into Reference', () => {
  const items = [doc('index'), doc('user-scenarios'), cat('Usage guide', [doc('usage/orders')]), doc('listing'), doc('release-notes')];
  assert.deepEqual(names(orderAppSidebar(items, 'en-US')), ['index', '[Usage guide: usage/orders]', 'release-notes', '[Reference: user-scenarios, listing]']);
});

test('Capabilities follows Overview, and the generated reference goes to Reference', () => {
  const items = [doc('capabilities'), doc('index'), cat('Message types', [doc('reference/a'), doc('reference/b')]), doc('chat', {top: true}), doc('release-notes')];
  assert.deepEqual(names(orderAppSidebar(items, 'en-US')), ['index', 'capabilities', 'chat', 'release-notes', '[Reference: Message types]']);
});

test('front matter can put a page in Reference', () => {
  const items = [doc('index'), doc('validation', {reference: true}), doc('release-notes')];
  assert.deepEqual(names(orderAppSidebar(items, 'en-US')), ['index', 'release-notes', '[Reference: validation]']);
});

test('is-IS uses the same order with the Icelandic group label', () => {
  const items = [doc('index'), doc('listing'), doc('release-notes')];
  const ordered = orderAppSidebar(items, 'is-IS');
  assert.equal(ordered.at(-1).label, 'Tilvísanir');
  assert.equal(ordered.at(-1).collapsed, true);
});

test('no Reference group when there is nothing to put in it', () => {
  const items = [doc('index'), doc('release-notes')];
  assert.deepEqual(names(orderAppSidebar(items, 'en-US')), ['index', 'release-notes']);
});

test('is-IS labels the Release notes entry in Icelandic and en-US keeps the page label', () => {
  const items = [doc('index'), doc('release-notes')];
  const is = orderAppSidebar(items, 'is-IS', 'inventory')[1];
  assert.deepEqual([is.type, is.label, is.href], ['link', 'Útgáfuskýringar', '/inventory/release-notes/']);
  assert.equal(orderAppSidebar(items, 'en-US', 'inventory')[1].type, 'doc');
});
