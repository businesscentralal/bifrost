/**
 * App -> docs route mapping for the source-based tools (tools/check-context-help.mjs).
 *
 * Matches apps.ts: published apps and apps being prepared for AppSource.
 */

/** Owner id -> docs route id (the apps.ts plugin id) and display title. */
export const APP_ROUTES = {
  'foundation': {route: 'foundation', title: 'Foundation'},
  'language-models': {route: 'language-models', title: 'Language Models'},
  'attachments': {route: 'attachments', title: 'Attachments'},
  'inventory': {route: 'inventory', title: 'Inventory'},
  'subscription-billing': {route: 'subscription-billing', title: 'Subscription Billing'},
  'orchestrator': {route: 'orchestrator', title: 'Orchestrator'},
  'quality-management': {route: 'quality-management', title: 'Quality Management'},
  'manufacturing': {route: 'manufacturing', title: 'Manufacturing'},
  'warehouse': {route: 'warehouse', title: 'Warehouse'},
  'iceland': {route: 'iceland', title: 'Iceland'},
  'iceland-docex': {route: 'iceland-docex', title: 'Iceland DocEx'},
  'iceland-treasury': {route: 'iceland-treasury', title: 'Iceland Treasury'},
  'projects': {route: 'projects', title: 'Projects'},
  'odbc': {route: 'odbc', title: 'ODBC'},
  'shopify': {route: 'shopify', title: 'Shopify'},
  'service-management': {route: 'service-management', title: 'Service Management'},
  'sustainability': {route: 'sustainability', title: 'Sustainability'},
  'dimensions': {route: 'dimensions', title: 'Dimensions'},
  'csp': {route: 'csp', title: 'CSP'},
  'subcontracting': {route: 'subcontracting', title: 'Subcontracting'},
};

/**
 * Resolves an --app value (codename, route id, title, or "Bifrost <title>") to its owner
 * id, case-insensitively. Throws with the valid choices on an unknown value.
 */
export function resolveApp(name) {
  const wanted = name.trim().replace(/^Bifr(ö|o)st\s+/i, '').toLowerCase();
  for (const [owner, entry] of Object.entries(APP_ROUTES)) {
    if (wanted === owner || wanted === entry.route || wanted === entry.title.toLowerCase()) return owner;
  }
  const valid = Object.entries(APP_ROUTES).map(([owner, e]) => (owner === e.route ? `${e.route} (${e.title})` : `${e.route} (${e.title}, formerly ${owner})`));
  throw new Error(`Unknown app '${name}'. Use one of: ${valid.join('; ')}.`);
}

/** True when an app.json name belongs to the owner (Bifrost/Bifröst <Title>). */
export function appJsonMatches(owner, appJsonName) {
  const title = APP_ROUTES[owner].title.toLowerCase();
  const n = (appJsonName ?? '').trim().replace(/^Bifr(ö|o)st\s+/i, '').toLowerCase();
  return n === title || n === owner;
}

/** Parses a small `--flag value` / `--flag` command line; repeated flags collect. */
export function parseArgs(argv, spec) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const m = /^--?([A-Za-z][\w-]*)(?:=(.*))?$/.exec(arg);
    if (!m) throw new Error(`Unexpected argument '${arg}'. Run with --help.`);
    const key = Object.keys(spec).find((k) => k.toLowerCase() === m[1].toLowerCase() || (spec[k].alias ?? []).some((a) => a.toLowerCase() === m[1].toLowerCase()));
    if (!key) throw new Error(`Unknown option '${arg}'. Run with --help.`);
    const kind = spec[key].type;
    if (kind === 'boolean') { out[key] = true; continue; }
    const value = m[2] ?? argv[++i];
    if (value === undefined) throw new Error(`Option --${key} needs a value.`);
    if (kind === 'list') (out[key] ??= []).push(value);
    else out[key] = value;
  }
  return out;
}
