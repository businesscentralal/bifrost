#!/usr/bin/env node
/** Public reader content only; no operation/parameter catalogue is kept here.
 * --list prints the audit; --built DIR checks rendered HTML; --source-only skips HTML.
 * The baseline is exact per-file/per-identifier counts and may only shrink.
 */
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = 'tools/public-names-baseline.json';
const ALLOWED_NAMES = new Set(['Help.MessageTypes.Get', 'Help.Implementation.Get']);
const ENVELOPE = new Set(['status', 'error', 'code', 'parameter']);
// PR #696 / issue #152: exported file keys, never message request parameters.
const TABLE_DATA_FILE_KEYS = {
  'docs/orchestrator/usage/table-data.md | parameter | PaymentTerms': 1,
  'docs/orchestrator/usage/table-data.md | parameter | RecordSystemId': 1,
  'docs/orchestrator/usage/table-data.md | parameter | PrimaryKeyFields': 1,
  'docs/orchestrator/usage/table-data.md | parameter | Code': 1,
  'docs/orchestrator/usage/table-data.md | parameter | Fields': 1,
  'docs/orchestrator/usage/table-data.md | parameter | Description': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | PaymentTerms': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | RecordSystemId': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | PrimaryKeyFields': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | Code': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | Fields': 1,
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md | parameter | Description': 1,
};
// Start with check-docs.mjs's expression, widened to two or more PascalCase parts.
const MESSAGE_TYPE_NAME = /(?<![\w./-])(?!(?:Origo|Microsoft|System)\.)[A-Z][A-Za-z0-9]*(?:\.[A-Z][A-Za-z0-9]*)+(?![\w-]|\.[A-Za-z0-9_])/g;
const CAMEL_CASE = /(?<![\p{L}\p{N}_])[a-z]+(?:[A-Z][A-Za-z0-9]*)+(?![\p{L}\p{N}_])/gu;
const SOURCE_ROOTS = ['docs', 'help', 'i18n/is-IS', 'src/pages', 'src/data'];
const NAVIGATION = ['apps.ts', 'sidebars.ts', 'docusaurus.config.ts'];

/** Preserve offsets/lines while masking URLs, domains, filenames, paths and namespaces. */
export function withoutReferences(text) {
  const mask = value => value.replace(/[^\n]/g, ' ');
  return text
    .replace(/https?:\/\/[^\s<>"'`]+|(?:[\w.-]+\.)+[a-z]{2,}\b(?:[/:][^\s<>"'`]*)?|(?:[A-Za-z0-9_.@{}-]+\/)+[A-Za-z0-9_.@{}/-]*|(?<![\w.])(?:Origo|Microsoft|System)(?:\.[A-Za-z0-9_]+)+/g, mask)
    .replace(/\b[A-Za-z0-9_.-]+\.(?:mdx?|json|ya?ml|tsx?|jsx?|mjs|cjs|html?|css|s[ac]ss|app|al|dll|exe|pdf|docx?|xlsx?|csv|txt|zip|png|jpe?g|svg|webp|gif|sha256)\b/gi, mask);
}

export function findPublicNames(content, file = '(text)') {
  const hits = [];
  const add = (kind, value, offset) => hits.push({file, line: content.slice(0, offset).split('\n').length, kind, value});
  const names = withoutReferences(content);
  for (const match of names.matchAll(MESSAGE_TYPE_NAME)) {
    if (!ALLOWED_NAMES.has(match[0])) add('message type', match[0], match.index);
  }
  // Markdown fences, including tildes and longer fences; frontmatter is not an example.
  const lines = content.split('\n');
  let fence = null;
  let offset = 0;
  let parameterColumn = -1;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const boundary = line.match(/^\s*(`{3,}|~{3,})\s*([^\s]*)/);
    if (boundary && !fence) {
      fence = {char: boundary[1][0], length: boundary[1].length, code: /^(?:json|ya?ml)$/i.test(boundary[2])};
      parameterColumn = -1;
    } else if (boundary && boundary[1][0] === fence?.char && boundary[1].length >= fence.length) {
      fence = null;
    } else if (fence?.code) {
      for (const match of line.matchAll(/(?:^|[{,])\s*(?:-\s*)?(?:"([^"\n]+)"|'([^'\n]+)'|([A-Za-z_][\w-]*))\s*:/g)) {
        const value = match[1] ?? match[2] ?? match[3];
        if (!ENVELOPE.has(value)) add('parameter', value, offset + match.index);
      }
    } else if (!fence) {
      for (const code of line.matchAll(/(`+)([^`]+)\1/g)) {
        for (const match of withoutReferences(code[2]).matchAll(CAMEL_CASE)) {
          if (!ENVELOPE.has(match[0])) add('parameter', match[0], offset + code.index + code[1].length + match.index);
        }
      }
      const cells = line.trim().startsWith('|') ? line.trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim()) : null;
      const header = cells?.findIndex(cell => /^(?:Parameter|Færibreyta)$/i.test(cell.replace(/[`*_]/g, '')));
      if (header >= 0) parameterColumn = header;
      else if (cells && parameterColumn >= 0 && !cells.every(cell => /^:?-+:?$/.test(cell))) {
        const value = (cells[parameterColumn] ?? '').replace(/[`*_]/g, '').trim();
        if (value && !ENVELOPE.has(value) && !hits.some(hit => hit.line === index + 1 && hit.kind === 'parameter' && hit.value === value)) {
          add('parameter', value, offset + line.indexOf(cells[parameterColumn]));
        }
      } else if (!cells) parameterColumn = -1;
    }
    offset += line.length + 1;
  }
  return hits;
}

function decode(text) {
  const named = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', colon: ':', period: '.', sol: '/', bsol: '\\', tab: '\t', newline: '\n'};
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, entity) => {
    if (entity.startsWith('#')) return String.fromCodePoint(entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
    return named[entity.toLowerCase()] ?? whole;
  });
}
function plain(html) {
  return decode(html.replace(/<br\s*\/?\s*>|<\/?(?:div|p|h[1-6]|li|button)\b[^>]*>/gi, '\n').replace(/<[^>]*>/g, ''));
}

/** Reconstruct reader code/table contexts after syntax highlighting splits identifiers into spans. */
export function htmlReaderContent(html) {
  const protectedCode = [];
  const protect = code => `\uE000${protectedCode.push(code) - 1}\uE001`;
  const readerHtml = html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<!--[^]*?-->/g, '');
  const labels = [...readerHtml.matchAll(/<(?!meta\b)[^>]*>/gi)].flatMap(tag =>
    [...tag[0].matchAll(/\b(?:alt|title|aria-label)\s*=\s*(["'])(.*?)\1/gi)].map(attribute => decode(attribute[2])));
  return readerHtml
    .replace(/<!--[^]*?-->/g, '')
    .replace(/<meta\b[^>]*\bcontent=["']([^"']*)["'][^>]*>/gi, (_, text) => `\n${decode(text)}\n`)
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (whole, inner) => {
      const language = whole.match(/language-(json|ya?ml)\b/i)?.[1] ?? 'text';
      // Docusaurus adds a copy button; it is not part of the example.
      const code = inner.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, '');
      return protect(`\n\n\`\`\`${language}\n${plain(code)}\n\`\`\`\n\n`);
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => protect(`\`${plain(inner)}\``))
    .replace(/<table\b[^>]*>/gi, '\n')
    .replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => `| ${[...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(m => plain(m[1])).join(' | ')} |\n`)
    .replace(/<\/?(?:p|h[1-6]|li|div|section|table|button|summary|details|article|header|footer|nav|figure|figcaption|dt|dd)\b[^>]*>|<br\s*\/?\s*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    // Decode last: escaped < and > in code must survive tag stripping.
    .replace(/&(?:#x[\da-f]+|#\d+|[a-z]+);/gi, value => decode(value))
    .replace(/\uE000(\d+)\uE001/g, (_, index) => protectedCode[Number(index)]) + `\n${labels.join('\n')}`;
}

function walk(dir, extensions) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).sort().flatMap(name => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return walk(full, extensions);
    return extensions.test(name) ? [full] : [];
  });
}

/** Data keys and implementation code are not reader content; inspect their string values. */
export function sourceReaderContent(content, file) {
  if (/\.json$/.test(file)) {
    const values = [];
    const visit = value => {
      if (typeof value === 'string') values.push(value);
      else if (value && typeof value === 'object') Object.values(value).forEach(visit);
    };
    visit(JSON.parse(content));
    return values.join('\n');
  }
  if (/\.[jt]sx?$/.test(file)) {
    const tree = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true);
    const chunks = [];
    const visit = node => {
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isJsxText(node)
        || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
        chunks.push({start: node.getStart(tree), end: node.end, text: node.text});
      } else ts.forEachChild(node, visit);
    };
    visit(tree);
    // Keep source line numbers for review; implementation expressions are blanked.
    let result = '', end = 0;
    for (const chunk of chunks.sort((a, b) => a.start - b.start)) {
      result += content.slice(end, chunk.start).replace(/[^\n]/g, ' ') + chunk.text;
      end = chunk.end;
    }
    return result + content.slice(end).replace(/[^\n]/g, ' ');
  }
  return content;
}

export function sourceFiles(root = ROOT) {
  return [...new Set([...SOURCE_ROOTS.flatMap(dir => walk(path.join(root, dir), /\.(?:mdx?|json|[jt]sx?)$/)),
    ...NAVIGATION.filter(file => existsSync(path.join(root, file))).map(file => path.join(root, file)),
    ...readdirSync(root).filter(file => /^sidebars.*\.[jt]s$/.test(file)).map(file => path.join(root, file))])];
}

export function countHits(hits) {
  const counts = {};
  for (const hit of hits) {
    const key = `${hit.file} | ${hit.kind} | ${hit.value}`;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}
export function baselineErrors(current, baseline, base = null) {
  const errors = [];
  for (const key of new Set([...Object.keys(current), ...Object.keys(baseline)])) {
    if ((current[key] ?? 0) > (baseline[key] ?? 0)) errors.push(`${key}: ${current[key]} occurrence(s), ${baseline[key] ?? 0} allowed`);
    if ((current[key] ?? 0) < (baseline[key] ?? 0)) errors.push(`${key}: stale baseline; reduce ${baseline[key]} to ${current[key] ?? 0}`);
  }
  for (const [key, count] of Object.entries(baseline)) {
    if (!Number.isInteger(count) || count < 1) errors.push(`${key}: baseline count must be a positive integer`);
    if (base && count > (base[key] ?? 0)) errors.push(`${key}: baseline must not grow`);
    if (!/^(?:docs\/(?:iceland|iceland-docex|iceland-treasury)\/|help\/(?:iceland|iceland-docex|iceland-treasury)\/|i18n\/is-IS\/docusaurus-plugin-content-docs-(?:help-)?(?:iceland|iceland-docex|iceland-treasury)\/)/.test(key)) errors.push(`${key}: only held-app sources may have a baseline`);
  }
  return errors;
}
export function resolveBaselineBaseRef() {
  if (process.env.PUBLIC_NAMES_BASE_REF) return process.env.PUBLIC_NAMES_BASE_REF;
  // GitHub sets GITHUB_BASE_REF to an empty string on push events, so empty values must fall through.
  const name = process.env.GITHUB_BASE_REF || process.env.GITHUB_REF_NAME || 'staging';
  for (const ref of [`origin/${name}`, name]) {
    try { execFileSync('git', ['rev-parse', '--verify', `${ref}^{commit}`], {cwd: ROOT, stdio: 'ignore'}); return ref; } catch { /* try next ref */ }
  }
  // A shallow PR merge checkout may have neither remote branch: parent 1 is its base.
  if (process.env.GITHUB_EVENT_NAME === 'pull_request' || process.env.GITHUB_BASE_REF) {
    try {
      const parents = execFileSync('git', ['rev-list', '--parents', '-n', '1', 'HEAD'], {cwd: ROOT, encoding: 'utf8'}).trim().split(/\s+/);
      if (parents.length >= 3) return 'HEAD^1';
    } catch { /* report unavailable base below */ }
  }
  return `origin/${name}`;
}
function baseBaseline() {
  const ref = resolveBaselineBaseRef();
  try {
    execFileSync('git', ['rev-parse', '--verify', `${ref}^{commit}`], {cwd: ROOT, stdio: 'ignore'});
    const files = execFileSync('git', ['ls-tree', '--name-only', ref, '--', BASELINE], {cwd: ROOT, encoding: 'utf8'}).trim();
    if (!files) return null; // initial introduction only
    return JSON.parse(execFileSync('git', ['show', `${ref}:${BASELINE}`], {cwd: ROOT, encoding: 'utf8'}));
  } catch (error) {
    if (process.env.GITHUB_ACTIONS === 'true') throw new Error(`Cannot read public-names baseline at ${ref}: ${error.message}`);
    console.warn(`check-public-names: base ${ref} unavailable; local growth check not run.`);
    return null;
  }
}
export function auditSources(root = ROOT) {
  return sourceFiles(root).flatMap(file => findPublicNames(sourceReaderContent(readFileSync(file, 'utf8'), file), path.relative(root, file).replaceAll('\\', '/')));
}
export function auditBuilt(dir) {
  const files = walk(dir, /\.html$/);
  if (!files.length) throw new Error(`No built reader HTML found in ${dir}`);
  const hits = files.flatMap(file => findPublicNames(htmlReaderContent(readFileSync(file, 'utf8')), path.relative(dir, file).replaceAll('\\', '/')));
  return {pages: files.length, hits};
}

/** Map a reader source to its locale and route, including docs frontmatter slugs. */
export function sourceRoute(file, content = '') {
  let locale = 'en-us', app, page, help = false;
  const translated = file.match(/^i18n\/is-IS\/docusaurus-plugin-content-docs-(help-)?([^/]+)\/current\/(.+)$/);
  if (translated) { locale = 'is-is'; help = Boolean(translated[1]); app = translated[2]; page = translated[3]; }
  else {
    const english = file.match(/^(docs|help)\/([^/]+)\/(.+)$/);
    if (!english) return null;
    help = english[1] === 'help'; app = english[2]; page = english[3];
  }
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const slug = frontmatter?.[1].match(/^slug:\s*["']?([^\s"']+)/m)?.[1];
  page = slug ?? page.replace(/\.mdx?$/, '').replace(/(?:^|\/)index$/, '');
  const route = `${locale}/${help ? 'help/' : ''}${app}/${page.replace(/^\//, '')}`.replace(/\/+$/, '');
  return `${route}/index.html`;
}

export function builtBaselineErrors(hits, baseline, root = ROOT) {
  const allowed = {};
  for (const [key, count] of Object.entries(baseline)) {
    const [file, kind, value] = key.split(' | ');
    const route = sourceRoute(file, readFileSync(path.join(root, file), 'utf8'));
    if (route) allowed[`${route} | ${kind} | ${value}`] = count;
  }
  return Object.entries(countHits(hits)).flatMap(([key, count]) => count > (allowed[key] ?? 0)
    ? [`${key}: ${count} rendered occurrence(s), ${allowed[key] ?? 0} held occurrences allowed`] : []);
}
/** Exact exported-file allowances stay separate from the shrinking held-app baseline. */
export function publicNameErrors(hits, baseline, {base = null, root = ROOT, built = false} = {}) {
  const allowed = {};
  for (const [key, count] of Object.entries(TABLE_DATA_FILE_KEYS)) {
    const [file, kind, value] = key.split(' | ');
    const target = built ? sourceRoute(file, readFileSync(path.join(root, file), 'utf8')) : file;
    allowed[`${target} | ${kind} | ${value}`] = count;
  }
  const current = countHits(hits);
  const errors = [];
  for (const [key, count] of Object.entries(allowed)) {
    const actual = current[key] ?? 0;
    if (actual > count) errors.push(`${key}: ${actual} occurrence(s), ${count} exported-file occurrence(s) allowed`);
    if (actual < count) errors.push(`${key}: stale exported-file allowance; expected ${count}, found ${actual}`);
  }
  const remaining = hits.filter(hit => !Object.hasOwn(allowed, `${hit.file} | ${hit.kind} | ${hit.value}`));
  return errors.concat(built ? builtBaselineErrors(remaining, baseline, root) : baselineErrors(countHits(remaining), baseline, base));
}

function main() {
  const hits = auditSources();
  if (process.argv.includes('--list')) { for (const hit of hits) console.log(JSON.stringify(hit)); return; }
  const baseline = JSON.parse(readFileSync(path.join(ROOT, BASELINE), 'utf8'));
  const errors = publicNameErrors(hits, baseline, {base: baseBaseline()});
  if (!process.argv.includes('--source-only')) {
    const option = process.argv.indexOf('--built');
    const built = auditBuilt(path.resolve(option >= 0 ? process.argv[option + 1] : path.join(ROOT, 'build')));
    errors.push(...publicNameErrors(built.hits, baseline, {built: true}));
    console.log(`check-public-names: inspected ${built.pages} built HTML pages.`);
  }
  if (errors.length) {
    console.error(`check-public-names: ${errors.length} error(s)\n${errors.join('\n')}`);
    process.exitCode = 1;
  } else console.log(`check-public-names: OK (${sourceFiles().length} reader sources; ${hits.length} audited source occurrence(s)).`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
