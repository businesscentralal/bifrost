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

export function releaseNotesLabel(locale) {
  return locale === 'is-IS' ? 'Útgáfuskýringar' : undefined;
}

export function orderAppSidebar(items, locale, routeBasePath) {
  const docWithId = (id) => items.filter((item) => item.type === 'doc' && item.id === id);
  const overview = docWithId('index');
  const capabilities = docWithId('capabilities');
  const setupMode = docWithId('setup-mode');
  // The doc item takes its label from front matter (sidebar_label wins over item.label), and the release notes pages are
  // English-only by design. For is-IS the entry is therefore a link to the same page with the Icelandic label.
  const releaseNotesLabelText = releaseNotesLabel(locale);
  const releaseNotes = docWithId('release-notes').map((item) =>
    releaseNotesLabelText && routeBasePath ? {type: 'link', label: releaseNotesLabelText, href: `/${routeBasePath}/release-notes/`} : item);
  const placed = new Set([...overview, ...capabilities, ...setupMode, ...docWithId('release-notes')]);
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
