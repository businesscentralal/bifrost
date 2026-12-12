#!/usr/bin/env node
/**
 * Fails when a usage guide has a "Tell your assistant…" / "Ask the assistant…" step without a matching
 * labelled prompt under "Example prompts", in en-US or is-IS (rule and matching: tools/lib/example-prompts.mjs).
 *
 * Usage guides are every page of an app's docs instance except its listing, user scenarios and release
 * notes. Gaps that existed when the rule came in (10.12.2026) are listed in
 * tools/example-prompts-baseline.json and are being filled by worker issues. The check fails on a new
 * gap, on a page with more gaps than its baseline entry, and on a baseline entry that is now (partly)
 * filled, so the list only shrinks: remove or lower the entry in the same pull request. It also fails
 * when the baseline gains an entry or raises an allowance compared with the base branch copy.
 *
 *   npm run check:example-prompts
 *   node tools/check-example-prompts.mjs --list       print every current gap
 */
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {baselineGrowthViolations, findGaps} from './lib/example-prompts.mjs';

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

function refExists(ref) {
  try {
    execFileSync('git', ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {stdio: 'ignore'});
    return true;
  } catch {
    return false;
  }
}

/** Base branch for the shrink-only check. EXAMPLE_PROMPTS_BASE_REF overrides discovery. */
export function resolveBaselineBaseRef() {
  if (process.env.EXAMPLE_PROMPTS_BASE_REF) return process.env.EXAMPLE_PROMPTS_BASE_REF;
  const isPullRequest = Boolean(process.env.GITHUB_BASE_REF) || process.env.GITHUB_EVENT_NAME === 'pull_request';
  const name = isPullRequest ? process.env.GITHUB_BASE_REF : process.env.GITHUB_REF_NAME;
  if (name) {
    for (const ref of [`origin/${name}`, name]) if (refExists(ref)) return ref;
  }
  // actions/checkout on pull_request leaves HEAD as the merge commit; parent 1 is the base tip.
  if (isPullRequest) {
    try {
      const line = execFileSync('git', ['rev-list', '--parents', '-n', '1', 'HEAD'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      }).trim();
      const parents = line.split(/\s+/).slice(1);
      if (parents.length >= 2 && refExists('HEAD^1')) return 'HEAD^1';
    } catch {
      /* not a merge checkout */
    }
  }
  if (!isPullRequest && !name && process.env.GITHUB_ACTIONS !== 'true') {
    try {
      const upstream = execFileSync('git', ['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{upstream}'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      }).trim();
      if (refExists(upstream)) return upstream;
    } catch {
      /* no local upstream */
    }
  }
  return null;
}

/**
 * Read the base branch's baseline. status `absent` means the commit exists and the file does not
 * (the initial snapshot). status `unreadable` means the revision could not be read; CI fails
 * explicitly, while local checks compare with nothing rather than pass silently.
 */
export function loadBaseBaseline(ref = resolveBaselineBaseRef()) {
  if (!ref || !refExists(ref)) {
    const detail = ref ? `revision ${ref} is not available` : 'no base revision';
    return {status: 'unreadable', ref: ref || '(none)', baseline: {}, detail};
  }
  try {
    const text = execFileSync('git', ['show', `${ref}:${BASELINE}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return {status: 'ok', ref, baseline: JSON.parse(text), detail: ''};
  } catch (error) {
    const stderr = `${error.stderr || error.message}`.trim().split('\n')[0];
    if (/exists on disk, but not in|does not exist in|did not match/i.test(stderr)) {
      return {status: 'absent', ref, baseline: {}, detail: stderr};
    }
    return {status: 'unreadable', ref, baseline: {}, detail: stderr || 'unreadable'};
  }
}

function main() {
  const gaps = currentGaps();
  if (process.argv.includes('--list')) {
    for (const [key, {missing, lines}] of Object.entries(gaps)) console.log(`${key} | missing ${missing} (lines ${lines.join(', ')})`);
    return;
  }
  if (process.argv.includes('--write-baseline')) {
    const out = Object.fromEntries(Object.entries(gaps).map(([key, {missing}]) => [key, missing]));
    writeFileSync(BASELINE, `${JSON.stringify(out, null, 2)}\n`);
    console.log(`Wrote ${Object.keys(out).length} entries to ${BASELINE}.`);
    return;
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
  const baseLoad = loadBaseBaseline();
  if (baseLoad.status === 'absent') {
    console.log(`check-example-prompts: no ${BASELINE} on ${baseLoad.ref}. Comparing with nothing: this is the initial baseline, not a gain against a previous list.`);
  } else if (baseLoad.status === 'unreadable') {
    const detail = `base copy cannot be read (${baseLoad.ref}: ${baseLoad.detail})`;
    if (process.env.GITHUB_ACTIONS === 'true') {
      errors.push(`${detail}. Set EXAMPLE_PROMPTS_BASE_REF or fetch the branch being built or targeted.`);
    } else {
      console.log(`check-example-prompts: ${detail}. Comparing with nothing.`);
    }
  } else {
    console.log(`check-example-prompts: baseline compared with ${baseLoad.ref}:${BASELINE} (${Object.keys(baseLoad.baseline).length} prior entries).`);
  }
  errors.push(...baselineGrowthViolations(baseLoad, baseline));
  const open = Object.values(gaps).reduce((sum, {missing}) => sum + missing, 0);
  if (errors.length) {
    console.error(`check-example-prompts: ${errors.length} error(s)\n- ${errors.join('\n- ')}`);
    process.exitCode = 1;
    return;
  }
  console.log(`check-example-prompts: OK (${open} known gap(s) left in ${BASELINE}).`);
}

function invokedDirectly() {
  if (!process.argv[1]) return false;
  return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
}

if (invokedDirectly()) main();
