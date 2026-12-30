/**
 * Fails when a page links to a site path that no page has: `[text](/setup/x/)` or `to: '/x/'`.
 * Fast, and runs without a build, so it catches a moved or renamed page before the preview does.
 * Covers docs/ and help/ pages, their Icelandic versions in i18n/is-IS, src/ components and the
 * navbar/footer in docusaurus.config.ts. The query string and anchor of a link are ignored.
 * Also fails on a link to a setup redirect page (<SetupRedirect step="x" />): link to /setup/#x (#650).
 * Also fails on a file link (`./x.md`, `../x.md`, `x.md`) in a page that has no Icelandic copy: the
 * page is shown in English on the Icelandic site, where `./x.md` and `../x.md` answer 404 when the
 * target has an Icelandic copy, and `x.md` can too, depending on the folder. Use a site path.
 *
 *   node tools/check-links.mjs
 */
import {access, readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fileLinks, icelandicCopy} from './lib/file-links.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function walk(dir, test) {
  const out = [];
  for (const entry of await readdir(dir, {withFileTypes: true}).catch(() => [])) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, test)));
    else if (test(entry.name)) out.push(full);
  }
  return out;
}

const appsTs = await readFile(path.join(root, 'apps.ts'), 'utf8');
const appIds = [...appsTs.matchAll(/\{id: '([a-z-]+)', title: '[^']+', appName:/g)].map((m) => m[1]);
const sectionIds = [...appsTs.matchAll(/\{id: '([a-z-]+)', title: '[^']+'\}/g)].map((m) => m[1]);

/** route prefix -> folder */
const instances = new Map();
for (const id of [...appIds, ...sectionIds]) instances.set(`/${id}`, path.join(root, 'docs', id));
for (const id of appIds) instances.set(`/help/${id}`, path.join(root, 'help', id));

const routes = new Set(['/', '/apps', '/help']);
/** route of a setup redirect page -> its step on /setup/ */
const redirects = new Map();
for (const [prefix, dir] of instances) {
  for (const file of await walk(dir, (name) => /\.mdx?$/.test(name))) {
    const text = await readFile(file, 'utf8');
    const rel = path.relative(dir, file).split(path.sep).join('/').replace(/\.mdx?$/, '');
    const parts = rel.split('/');
    const slug = text.match(/^slug:\s*"?([^"\r\n]+)"?/m)?.[1]?.trim();
    let route;
    if (slug) route = slug.startsWith('/') ? slug : `/${[...parts.slice(0, -1), slug].join('/')}`;
    else route = `/${(parts.at(-1) === 'index' ? parts.slice(0, -1) : parts).join('/')}`;
    const full = `${prefix}${route === '/' ? '' : route.replace(/\/$/, '')}`;
    routes.add(full);
    const step = text.match(/<SetupRedirect\s+step=["']([a-z-]+)["']/)?.[1];
    if (step) redirects.set(full, step);
  }
  for (const file of await walk(dir, (name) => name === '_category_.json')) {
    const slug = JSON.parse(await readFile(file, 'utf8')).link?.slug;
    if (slug) routes.add(`${prefix}${slug.replace(/\/$/, '')}`);
  }
}

// Pages in src/pages are routes too: products/playbooks.tsx -> /products/playbooks (redesign 21.12.2026).
for (const file of await walk(path.join(root, 'src', 'pages'), (name) => /\.(tsx|mdx?)$/.test(name))) {
  const rel = path.relative(path.join(root, 'src', 'pages'), file).split(path.sep).join('/').replace(/\.(tsx|mdx?)$/, '');
  routes.add(`/${rel.replace(/(^|\/)index$/, '')}`.replace(/\/$/, '') || '/');
}

const sources = [
  ...(await walk(path.join(root, 'docs'), (name) => /\.mdx?$/.test(name))),
  ...(await walk(path.join(root, 'help'), (name) => /\.mdx?$/.test(name))),
  ...(await walk(path.join(root, 'i18n', 'is-IS'), (name) => /\.mdx?$/.test(name))),
  ...(await walk(path.join(root, 'src'), (name) => name.endsWith('.tsx'))),
  path.join(root, 'docusaurus.config.ts'),
];
const skip = /^\/(img|skills|certificates|apps\.json|llms)/;
const broken = [];
const redirected = [];
const fileLinked = [];
for (const file of sources) {
  const text = await readFile(file, 'utf8');
  const copy = icelandicCopy(root, file);
  if (copy && !(await access(copy).then(() => true, () => false))) {
    for (const link of fileLinks(text)) fileLinked.push(`${path.relative(root, file)}: ${link}`);
  }
  const links = [
    ...[...text.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1]),
    ...[...text.matchAll(/\bto[=:]\s*['"`{]+(\/[^'"`}#?\s$]*)/g)].map((m) => m[1]),
  ];
  for (const link of links) {
    if (link.startsWith('//') || skip.test(link)) continue;
    const normal = link.replace(/\/$/, '') || '/';
    if (!routes.has(normal)) broken.push(`${path.relative(root, file)}: ${link}`);
    else if (redirects.has(normal)) redirected.push(`${path.relative(root, file)}: ${link} (use /setup/#${redirects.get(normal)})`);
  }
}

if (broken.length) {
  console.error(`check-links: ${broken.length} link(s) to pages that do not exist:\n  ${broken.join('\n  ')}`);
}
if (redirected.length) {
  console.error(`check-links: ${redirected.length} link(s) to setup redirect pages:\n  ${redirected.join('\n  ')}`);
}
if (fileLinked.length) {
  console.error(`check-links: ${fileLinked.length} file link(s) in a page with no Icelandic copy (use a site path such as /app/page/):\n  ${fileLinked.join('\n  ')}`);
}
if (broken.length || redirected.length || fileLinked.length) process.exit(1);
console.log(`check-links: all site links resolve (${routes.size} pages).`);
