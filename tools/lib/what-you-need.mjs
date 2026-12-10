/**
 * "What you need" rows per app in data/apps.json (#280): the outside values an app
 * needs, whose they are, who at the customer gets them and what to ask for.
 *
 * - whatYouNeedErrors(): the rules the JSON Schema cannot express (blank language,
 *   text that looks like a secret or personal data, duplicate value within one app).
 *   Shape, limits, one line and https-only issuerUrl are in data/apps.schema.json.
 * - remarkWhatYouNeed: a remark plugin (same columns for every app, EN or is-IS) for the help instances. The leaf directive
 *   `::what-you-need{app="<route id>"}` on an app's setup help page is replaced at
 *   build time by that app's section from the catalogue, or by nothing when the
 *   app has no rows. A page with catalogue rows must not also keep a hand-written
 *   "What you need" section (the build fails).
 * - pageErrors(): the same rule for validate-apps, plus: an app with rows needs the
 *   directive on an English and an Icelandic help page.
 */
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {APP_ROUTES, appJsonMatches} from './app-routes.mjs';

export const MAX_ROWS = 8;
export const TEXT_FIELDS = ['value', 'whose', 'whoAtCustomer', 'askFor', 'leadTime'];
export const DIRECTIVE = 'what-you-need';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Patterns that suggest a secret or personal data in guidance text. */
export const SENSITIVE_PATTERNS = [
  {name: 'an Icelandic ID number (kennitala)', re: /(?<!\d)\d{6}-?\d{4}(?!\d)/},
  {name: 'a phone number', re: /(?<![\w\d])(?:\+\d{1,3}[ -]?)?\d{3}[ -]?\d{4}(?!\d)/},
  {name: 'a token-like run of 32 or more letters and digits', re: /[A-Za-z0-9]{32,}/},
];

const isBlank = (text) => typeof text !== 'string' || text.trim().length === 0;

/** @returns {string[]} one message per problem */
export function whatYouNeedErrors(apps) {
  const errors = [];
  for (const app of Array.isArray(apps) ? apps : []) {
    const rows = app?.whatYouNeed;
    if (rows === undefined) continue;
    const label = app?.name || app?.appId;
    if (!Array.isArray(rows)) continue; // the schema reports it
    const seen = new Map();
    rows.forEach((row, index) => {
      const at = `"${label}": whatYouNeed[${index}]`;
      for (const field of TEXT_FIELDS) {
        const pair = row?.[field];
        if (pair === undefined && field === 'leadTime') continue;
        for (const lang of ['en', 'is']) {
          const text = pair?.[lang];
          if (isBlank(text)) {
            errors.push(`${at}.${field}.${lang} is missing or blank`);
            continue;
          }
          for (const {name, re} of SENSITIVE_PATTERNS) {
            if (re.test(text)) errors.push(`${at}.${field}.${lang} looks like ${name}; rows are guidance text only`);
          }
        }
      }
      if (typeof row?.issuerUrl === 'string') {
        let decoded = row.issuerUrl;
        try { decoded = decodeURIComponent(row.issuerUrl); } catch { /* keep the raw text */ }
        for (const {name, re} of SENSITIVE_PATTERNS) {
          if (re.test(row.issuerUrl) || re.test(decoded)) errors.push(`${at}.issuerUrl looks like it carries ${name}`);
        }
      }
      for (const lang of ['en', 'is']) {
        const value = row?.value?.[lang];
        if (isBlank(value)) continue;
        const key = `${lang}:${value.trim().toLowerCase()}`;
        if (seen.has(key)) errors.push(`${at}.value.${lang} repeats whatYouNeed[${seen.get(key)}]`);
        else seen.set(key, index);
      }
    });
  }
  return errors;
}

const LABELS = {
  en: {
    heading: 'What you need',
    columns: ['Value', 'Whose it is', 'Who at the customer', 'What to ask for', "Issuer's page"],
    leadTime: 'Lead time',
    link: 'Open',
  },
  is: {
    heading: 'Það sem þú þarft',
    columns: ['Gildi', 'Hvers það er', 'Hver hjá viðskiptavini', 'Hvað á að biðja um', 'Síða útgefanda'],
    leadTime: 'Afgreiðslutími',
    link: 'Opna',
  },
};

const HEADING_TEXT = '(?:What you need|Það sem þú þarft|Það sem þarf)';

/** ATX headings (open or closed, e.g. "## What you need ##") that mark a hand-written "What you need" section. */
export const HAND_WRITTEN_HEADING = new RegExp(`^ {0,3}#{2,6}[ \\t]+${HEADING_TEXT}[ \\t]*#*[ \\t]*$`, 'im');

/** Removes fenced code blocks (``` or ~~~, an unclosed fence runs to the end) so examples are not read as page content. */
export function stripCodeFences(text) {
  const out = [];
  let fence = null;
  for (const line of String(text ?? '').split(/\r?\n/)) {
    const m = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      if (m && m[1][0] === fence[0] && m[1].length >= fence.length && /^[`~]+\s*$/.test(line.trim())) fence = null;
      out.push('');
    } else if (m) {
      fence = m[1];
      out.push('');
    } else out.push(line);
  }
  return out.join('\n');
}

/** Heading text without emphasis, code ticks, closing hashes, link wrappers and case, for comparing with the generated heading. */
export const normalizeHeadingText = (raw) =>
  String(raw ?? '')
    .replace(/[ \t]+#+[ \t]*$/, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase('is');

const KNOWN_HEADINGS = new Set(['What you need', 'Það sem þú þarft', 'Það sem þarf'].map(normalizeHeadingText));
const ATX_LINE = /^ {0,3}#{1,6}(?:[ \t]+(.*))?$/;
const SETEXT_UNDERLINE = /^ {0,3}(?:=+|-+)[ \t]*$/;

/** True when the page text (outside code fences) has a hand-written "What you need" heading (ATX or setext, emphasis/closing hashes ignored). */
export const hasHandWrittenSection = (text) => {
  const lines = stripCodeFences(text).split(/\r?\n/);
  return lines.some((line, i) => {
    const atx = line.match(ATX_LINE);
    if (atx) return KNOWN_HEADINGS.has(normalizeHeadingText(atx[1]));
    return SETEXT_UNDERLINE.test(lines[i + 1] ?? '') && /^ {0,3}\S/.test(line) && KNOWN_HEADINGS.has(normalizeHeadingText(line));
  });
};

/** The app route a help page belongs to (help/<route>/... or the is-IS help instance folder), or undefined. */
export function ownerRouteForPath(filePath) {
  const p = String(filePath ?? '').replace(/\\/g, '/');
  const known = new Set(Object.values(APP_ROUTES).map((e) => e.route));
  const hits = [...p.matchAll(/docusaurus-plugin-content-docs-help-([a-z][a-z-]*)\//g), ...p.matchAll(/(?:^|\/)help\/([a-z][a-z-]*)\//g)];
  const last = hits.map((h) => ({i: h.index, route: h[1]})).filter((h) => known.has(h.route)).sort((a, b) => a.i - b.i).pop();
  return last?.route;
}

/** Finds the catalogue entry for a route id from the directive (e.g. "iceland-treasury"). */
export function appForRoute(apps, route) {
  const owner = Object.keys(APP_ROUTES).find((key) => APP_ROUTES[key].route === route);
  if (!owner) return undefined;
  return (Array.isArray(apps) ? apps : []).find((app) => appJsonMatches(owner, app?.name));
}

export const langForPath = (filePath, envLocale = process.env.DOCUSAURUS_LOCALE) =>
  /[\\/]i18n[\\/]is-IS[\\/]/.test(filePath ?? '') || /^is/i.test(envLocale ?? '') ? 'is' : 'en';

const loadApps = () => JSON.parse(readFileSync(path.join(root, 'data', 'apps.json'), 'utf8')).apps;

/** Bifröst docs links in the catalogue are en-us; the is-IS render points at the is-is page. Other hosts are unchanged. */
export const localizeIssuerUrl = (url, lang) =>
  lang === 'is' ? String(url).replace(/^(https:\/\/docs\.bifrost\.origo\.is\/)en-us\//, '$1is-is/') : url;

/** mdast nodes for one section: heading and table; lead time column only when a row has one. */
function sectionNodes(rows, lang, depth) {
  const l = LABELS[lang];
  const pick = (pair) => pair?.[lang] ?? '';
  const text = (value) => ({type: 'text', value});
  const tableCell = (children) => ({type: 'tableCell', children});
  const withLeadTime = rows.some((row) => row?.leadTime);
  const columns = withLeadTime ? [...l.columns, l.leadTime] : l.columns;
  const header = {type: 'tableRow', children: columns.map((c) => tableCell([text(c)]))};
  const body = rows.map((row) => {
    const cells = [pick(row.value), pick(row.whose), pick(row.whoAtCustomer), pick(row.askFor)].map((t) => tableCell([text(t)]));
    cells.push(tableCell(row.issuerUrl ? [{type: 'link', url: localizeIssuerUrl(row.issuerUrl, lang), children: [text(l.link)]}] : [text('–')]));
    if (withLeadTime) cells.push(tableCell([text(row.leadTime ? pick(row.leadTime) : '–')]));
    return {type: 'tableRow', children: cells};
  });
  return [
    {type: 'heading', depth, children: [text(l.heading)]},
    {type: 'table', align: columns.map(() => null), children: [header, ...body]},
  ];
}

/**
 * Remark plugin. Options: {apps} to use a fixture instead of data/apps.json, {lang}
 * to force a language (otherwise from the file path or DOCUSAURUS_LOCALE).
 */
export function remarkWhatYouNeed(options = {}) {
  return (tree, file) => {
    let apps;
    const visit = (node, parent) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node.children)) {
        for (let i = 0; i < node.children.length; i++) {
          const child = node.children[i];
          if (child.type === 'leafDirective' && child.name === DIRECTIVE) {
            apps ??= options.apps ?? loadApps();
            const route = child.attributes?.app;
            const app = appForRoute(apps, route);
            if (!app) throw new Error(`${file?.path ?? 'page'}: ::${DIRECTIVE}{app="${route ?? ''}"} names no catalogue app`);
            const owner = ownerRouteForPath(file?.path);
            if (owner && owner !== route) {
              throw new Error(`${file?.path ?? 'page'}: ::${DIRECTIVE}{app="${route}"} is on a page of "${owner}"; a page shows only its own app's rows`);
            }
            const rows = Array.isArray(app.whatYouNeed) ? app.whatYouNeed : [];
            if (rows.length > 0 && hasHandWrittenSection(file?.value)) {
              throw new Error(`${file?.path ?? 'page'}: "${app.name}" has catalogue rows; remove the hand-written "What you need" section`);
            }
            const lang = options.lang ?? langForPath(file?.path);
            const depth = Number(child.attributes?.depth) || 2;
            const nodes = rows.length > 0 ? sectionNodes(rows, lang, depth) : [];
            node.children.splice(i, 1, ...nodes);
            i += nodes.length - 1;
          } else {
            visit(child, node);
          }
        }
      }
    };
    visit(tree);
  };
}

const DIRECTIVE_LINE = new RegExp(`^::${DIRECTIVE}\\{app="([a-z-]+)"[^}]*\\}\\s*$`, 'gm');

/** Help pages (EN and is-IS) with their text, for pageErrors(). */
export function helpPages(base = root) {
  const pages = [];
  const walk = (dir, lang) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, {withFileTypes: true})) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, lang);
      else if (/\.mdx?$/.test(entry.name)) pages.push({path: path.relative(base, full), lang, text: readFileSync(full, 'utf8')});
    }
  };
  walk(path.join(base, 'help'), 'en');
  const i18n = path.join(base, 'i18n', 'is-IS');
  if (existsSync(i18n)) {
    for (const entry of readdirSync(i18n, {withFileTypes: true})) {
      if (entry.isDirectory() && entry.name.startsWith('docusaurus-plugin-content-docs-help-')) walk(path.join(i18n, entry.name), 'is');
    }
  }
  return pages;
}

/**
 * Page rules: a directive names a catalogue app; a page whose app has rows has no
 * hand-written "What you need" section; an app with rows has the directive on an
 * English and an Icelandic help page.
 * @returns {string[]} one message per problem
 */
export function pageErrors(apps, pages) {
  const errors = [];
  const placed = new Map();
  for (const page of pages) {
    const owner = ownerRouteForPath(page.path);
    for (const match of stripCodeFences(page.text).matchAll(DIRECTIVE_LINE)) {
      const app = appForRoute(apps, match[1]);
      if (!app) {
        errors.push(`${page.path}: ::${DIRECTIVE}{app="${match[1]}"} names no catalogue app`);
        continue;
      }
      if (owner && owner !== match[1]) {
        errors.push(`${page.path}: ::${DIRECTIVE}{app="${match[1]}"} is on a page of "${owner}"; a page shows only its own app's rows`);
        continue;
      }
      const langs = placed.get(app) ?? new Set();
      langs.add(page.lang);
      placed.set(app, langs);
      if (Array.isArray(app.whatYouNeed) && app.whatYouNeed.length > 0 && hasHandWrittenSection(page.text)) {
        errors.push(`${page.path}: "${app.name}" has catalogue rows; remove the hand-written "What you need" section`);
      }
    }
  }
  for (const app of Array.isArray(apps) ? apps : []) {
    if (!Array.isArray(app?.whatYouNeed) || app.whatYouNeed.length === 0) continue;
    for (const lang of ['en', 'is']) {
      if (!placed.get(app)?.has(lang)) {
        errors.push(`"${app.name}": has whatYouNeed rows but no ${lang === 'en' ? 'English' : 'Icelandic'} help page with ::${DIRECTIVE}{app="..."}`);
      }
    }
  }
  return errors;
}
