/**
 * Single source of truth for the apps documented on this site: published apps and apps being prepared for AppSource.
 *
 * Every entry produces:
 *   - a docs plugin instance  `<id>`        served at  /{locale}/<id>/
 *   - a help plugin instance  `help-<id>`   served at  /{locale}/help/<id>/ (only when help/<id>/ has pages)
 *
 * The help route is a contract with Business Central: an app sets
 *   contextSensitiveHelpUrl = https://docs.bifrost.origo.is/{0}/help/<id>/
 * and BC appends the page's ContextSensitiveHelpPage slug.
 */
export type BifrostApp = {
  /**
   * Route segment and plugin instance id. Kebab-case; treat as stable.
   */
  id: string;
  /** Display name used in the navbar and sidebar headings. */
  title: string;
  /** Icelandic name in the Apps menu; leave out when the name is the same in Icelandic (Foundation). */
  titleIs?: string;
  /** AppSource / app.json name of the extension. */
  appName: string;
};

export const apps: BifrostApp[] = [
  {id: 'foundation', title: 'Foundation', appName: 'Bifrost Foundation'},
  {id: 'language-models', title: 'Language Models', appName: 'Bifrost Language Models', titleIs: 'Mállíkön'},
  {id: 'attachments', title: 'Attachments', appName: 'Bifrost Attachments', titleIs: 'Viðhengi'},
  {id: 'inventory', title: 'Inventory', appName: 'Bifrost Inventory', titleIs: 'Birgðir'},
  {id: 'subscription-billing', title: 'Subscription Billing', appName: 'Bifrost Subscription Billing', titleIs: 'Áskriftarreikningagerð'},
  {id: 'orchestrator', title: 'Orchestrator', appName: 'Bifrost Orchestrator', titleIs: 'Stjórnandi'},
  {id: 'quality-management', title: 'Quality Management', appName: 'Bifrost Quality Management', titleIs: 'Gæðastjórnun'},
  {id: 'manufacturing', title: 'Manufacturing', appName: 'Bifrost Manufacturing', titleIs: 'Framleiðsla'},
  {id: 'warehouse', title: 'Warehouse', appName: 'Bifrost Warehouse', titleIs: 'Vöruhús'},
  {id: 'iceland', title: 'Iceland', appName: 'Bifrost Iceland', titleIs: 'Ísland'},
  {id: 'iceland-docex', title: 'Iceland DocEx', appName: 'Bifrost Iceland DocEx', titleIs: 'Ísland DocEx'},
  {id: 'iceland-treasury', title: 'Iceland Treasury', appName: 'Bifrost Iceland Treasury', titleIs: 'Ísland Fjárstýring'},
  {id: 'projects', title: 'Projects', appName: 'Bifrost Projects', titleIs: 'Verkefni'},
  {id: 'odbc', title: 'ODBC', appName: 'Bifrost ODBC', titleIs: 'ODBC'},
  {id: 'shopify', title: 'Shopify', appName: 'Bifrost Shopify', titleIs: 'Shopify'},
  {id: 'service-management', title: 'Service Management', appName: 'Bifrost Service Management', titleIs: 'Þjónustustjórnun'},
  {id: 'sustainability', title: 'Sustainability', appName: 'Bifrost Sustainability', titleIs: 'Sjálfbærni'},
  {id: 'dimensions', title: 'Dimensions', appName: 'Bifrost Dimensions', titleIs: 'Víddir'},
  {id: 'csp', title: 'CSP', appName: 'Bifrost CSP', titleIs: 'CSP'},
  {id: 'subcontracting', title: 'Subcontracting', appName: 'Bifrost Subcontracting', titleIs: 'Undirverktakar'},
  {id: 'maventa', title: 'Maventa', appName: 'Bifrost Maventa', titleIs: 'Maventa'},
];

/**
 * Cross-app documentation instances that are not tied to a single extension,
 * in the order a reader meets them: set it up, read the documentation, try it,
 * see the cost, then the apps.
 */
export const crossAppInstances = [
  {id: 'setup', title: 'Set it up'},
  {id: 'documentation', title: 'Documentation'},
  {id: 'try-it-out', title: 'Try it out'},
  {id: 'price', title: 'Price'},
  {id: 'licensing', title: 'Licensing'},
  {id: 'faq', title: 'FAQ'},
  {id: 'release-notes', title: 'Release notes'},
  {id: 'support', title: 'Support'},
  {id: 'mcp', title: 'MCP'},
  {id: 'apps', title: 'Apps'},
];
