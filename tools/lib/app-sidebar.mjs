/**
 * Orders an app's generated sidebar (used by groupAppSidebar in docusaurus.config.ts).
 *
 *   Overview · Capabilities (if present) · Setup Mode · Standard processes · Release notes · Reference
 *
 * Everything that is not Overview, Capabilities, Setup Mode, Release notes or Reference stays in the
 * "Standard processes" slot in its generated (sidebar_position) order: Foundation's
 * standard-processes folder, an app's usage guide and any other guide page. Reference is one
 * collapsed category with only the listing, the generated reference and the validation texts (user
 * scenarios); `sidebar_custom_props: {reference: true}` adds a page to it, `{top: true}` keeps a page
 * out of it. Only the order changes, never a page address.
 */
const referenceDocIds = new Set(['listing', 'user-scenarios']);

export function isReferenceDocId(id) {
  return referenceDocIds.has(id) || id === 'reference' || id.startsWith('reference/');
}

export function isReferenceItem(item) {
  if (item.customProps?.top === true) return false;
  if (item.customProps?.reference === true) return true;
  if (item.type === 'doc') return isReferenceDocId(item.id);
  if (item.type === 'category') return item.items.length > 0 && item.items.every(isReferenceItem);
  return false;
}

export function referenceLabel(locale) {
  return locale === 'is-IS' ? 'Tilvísanir' : 'Reference';
}

export function orderAppSidebar(items, locale) {
  const docWithId = (id) => items.filter((item) => item.type === 'doc' && item.id === id);
  const overview = docWithId('index');
  const capabilities = docWithId('capabilities');
  const setupMode = docWithId('setup-mode');
  const releaseNotes = docWithId('release-notes');
  const placed = new Set([...overview, ...capabilities, ...setupMode, ...releaseNotes]);
  const reference = items.filter((item) => !placed.has(item) && isReferenceItem(item));
  const processes = items.filter((item) => !placed.has(item) && !reference.includes(item));
  return [
    ...overview,
    ...capabilities,
    ...setupMode,
    ...processes,
    ...releaseNotes,
    ...(reference.length
      ? [{type: 'category', label: referenceLabel(locale), collapsed: true, collapsible: true, items: reference}]
      : []),
  ];
}
