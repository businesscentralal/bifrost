#!/usr/bin/env node
/**
 * Fails when a usage guide has a "Tell your assistant…" / "Ask the assistant…" step without a matching
 * labelled prompt under "Example prompts", in en-US or is-IS (rule and matching: tools/lib/example-prompts.mjs).
 *
 * Usage guides are every page of an app's docs instance except its listing, user scenarios and release
 * notes. Gaps that existed when the rule came in (10.12.2026) are listed in
 * tools/example-prompts-baseline.json and are being filled by worker issues. The check fails on a new
 * gap, on a page with more gaps than its baseline entry, and on a baseline entry that is now (partly)
 * filled, so the list only shrinks: remove or lower the entry in the same pull request.
 *
 *   npm run check:example-prompts
 *   node tools/check-example-prompts.mjs --list       print every current gap
 */
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';
import {findGaps} from './lib/example-prompts.mjs';

const BASELINE = 'tools/example-prompts-baseline.json';
const NOT_GUIDES = new Set(['listing.md', 'user-scenarios.md', 'release-notes.md']);

function appIds() {
  const source = readFileSync('apps.ts', 'utf8');
  const list = source.slice(source.indexOf('export const apps'), source.indexOf('export const crossAppInstances'));
  return [...list.matchAll(/\{id: '([a-z-]+)'/g)].map((m) => m[1]);
}

function markdownFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return /\.mdx?$/.test(name) && !NOT_GUIDES.has(name) ? [path] : [];
  });
}

export function currentGaps() {
  const gaps = {};
  for (const app of appIds()) {
    const roots = [
      ['en-US', `docs/${app}`],
      ['is-IS', `i18n/is-IS/docusaurus-plugin-content-docs-${app}/current`],
    ];
    for (const [locale, root] of roots) {
      for (const file of markdownFiles(root)) {
        const path = relative('.', file).replace(/\\/g, '/');
        for (const gap of findGaps(readFileSync(file, 'utf8'), locale)) {
          gaps[`${locale} | ${path} | ${gap.heading}`] = {missing: gap.steps - gap.prompts, lines: gap.lines};
        }
      }
    }
  }
  return gaps;
}

const gaps = currentGaps();
if (process.argv.includes('--list')) {
  for (const [key, {missing, lines}] of Object.entries(gaps)) console.log(`${key} | missing ${missing} (lines ${lines.join(', ')})`);
  process.exit(0);
}
if (process.argv.includes('--write-baseline')) {
  const out = Object.fromEntries(Object.entries(gaps).map(([key, {missing}]) => [key, missing]));
  const {writeFileSync} = await import('node:fs');
  writeFileSync(BASELINE, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`Wrote ${Object.keys(out).length} entries to ${BASELINE}.`);
  process.exit(0);
}

const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};
const errors = [];
for (const [key, {missing, lines}] of Object.entries(gaps)) {
  const allowed = baseline[key] ?? 0;
  if (missing > allowed) {
    errors.push(`${key}: ${missing} assistant step(s) without a matching example prompt (lines ${lines.join(', ')}). Add a prompt under "Example prompts" whose bold label contains the section heading.`);
  }
}
for (const [key, allowed] of Object.entries(baseline)) {
  const missing = gaps[key]?.missing ?? 0;
  if (missing < allowed) {
    errors.push(`${key}: baseline allows ${allowed} gap(s) but ${missing} remain. Lower or remove the entry in ${BASELINE}.`);
  }
}
const open = Object.values(gaps).reduce((sum, {missing}) => sum + missing, 0);
if (errors.length) {
  console.error(`check-example-prompts: ${errors.length} error(s)\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-example-prompts: OK (${open} known gap(s) left in ${BASELINE}).`);
