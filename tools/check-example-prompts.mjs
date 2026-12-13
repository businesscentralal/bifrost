#!/usr/bin/env node
/**
 * Fails when a usage guide has a "Tell your assistant…" / "Ask the assistant…" step without an inline example
 * prompt callout (`:::tip[Example prompt]` / `:::tip[Dæmi um fyrirmæli]`) under it, or a bottom "Example
 * prompts" section whose prompts are not also inline, in en-US or is-IS (rule and matching: tools/lib/example-prompts.mjs).
 *
 * Usage guides are every page of an app's docs instance except its listing, user scenarios and release
 * notes. Gaps that existed when the inline rule came in (13.12.2026) are listed in
 * tools/example-prompts-baseline.json (one list: steps without an inline prompt per section, and a
 * "(bottom-only prompts)" count per page) and are being filled by worker issues. The check fails on a new
 * gap, on a page with more gaps than its baseline entry, and on a baseline entry that is now (partly)
 * filled, so the list only shrinks: remove or lower the entry in the same pull request. It also fails
 * when the baseline gains an entry or raises an allowance compared with the base branch copy.
 *
 *   npm run check:example-prompts
 *   node tools/check-example-prompts.mjs --list              print every current gap (page, section, line, kind)
 *   node tools/check-example-prompts.mjs --write-baseline    write today's gaps to the baseline
 */
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {baselineGrowthViolations, findGaps} from './lib/example-prompts.mjs';

const BASELINE = 'tools/example-prompts-baseline.json';
// Marker in the baseline file for the rule it was written under. A base copy without it is the old
// label-matching list: its keys are folded into this one, so it is not a previous list to grow from.
const RULE_KEY = '_rule';
const RULE = 'inline-callout-2026-12-13';
const STEP_KIND = 'step without inline prompt';
const BOTTOM_KIND = 'bottom-only prompt';
const BOTTOM_SECTION = '(bottom-only prompts)';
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
        const {stepGaps, bottomOnly} = findGaps(readFileSync(file, 'utf8'), locale);
        for (const gap of stepGaps) {
          gaps[`${locale} | ${path} | ${gap.heading}`] = {missing: gap.missing, lines: gap.lines, kind: STEP_KIND, section: gap.heading};
        }
        if (bottomOnly.length) {
          gaps[`${locale} | ${path} | ${BOTTOM_SECTION}`] = {
            missing: bottomOnly.length,
            lines: bottomOnly.map((entry) => entry.line),
            kind: BOTTOM_KIND,
            section: 'Example prompts',
            texts: bottomOnly.map((entry) => entry.text),
          };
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

function promptSnippet(text) {
  const flat = `${text}`.replace(/\s+/g, ' ').trim();
  return flat.length > 160 ? `${flat.slice(0, 157)}...` : flat;
}

function main() {
  const gaps = currentGaps();
  if (process.argv.includes('--list')) {
    for (const [key, {lines, kind, section, texts}] of Object.entries(gaps)) {
      const [locale, path] = key.split(' | ');
      lines.forEach((line, index) => console.log(`${locale} | ${path} | ${section} | line ${line} | ${kind}${texts?.[index] ? ` | ${promptSnippet(texts[index])}` : ''}`));
    }
    return;
  }
  if (process.argv.includes('--write-baseline')) {
    const out = {[RULE_KEY]: RULE, ...Object.fromEntries(Object.entries(gaps).map(([key, {missing}]) => [key, missing]))};
    writeFileSync(BASELINE, `${JSON.stringify(out, null, 2)}\n`);
    console.log(`Wrote ${Object.keys(out).length - 1} entries to ${BASELINE}.`);
    return;
  }

  const {[RULE_KEY]: rule, ...baseline} = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};
  const errors = [];
  if (existsSync(BASELINE) && rule !== RULE) errors.push(`${BASELINE}: missing "${RULE_KEY}": "${RULE}". Regenerate with --write-baseline.`);
  for (const [key, {missing, lines, kind, texts}] of Object.entries(gaps)) {
    const allowed = baseline[key] ?? 0;
    if (missing > allowed) {
      errors.push(kind === BOTTOM_KIND
        ? `${key}: ${missing} prompt(s) under "Example prompts" are not also inline (lines ${lines.join(', ')}: ${texts.map(promptSnippet).join(' || ')}). Put each prompt in a :::tip[Example prompt] callout under its step.`
        : `${key}: ${missing} assistant step(s) without an inline example prompt (lines ${lines.join(', ')}). Add a :::tip[Example prompt] callout (is-IS: :::tip[Dæmi um fyrirmæli]) after each step, inside its section.`);
    }
  }
  for (const [key, allowed] of Object.entries(baseline)) {
    const missing = gaps[key]?.missing ?? 0;
    if (missing < allowed) {
      errors.push(`${key}: baseline allows ${allowed} gap(s) but ${missing} remain. Lower or remove the entry in ${BASELINE}.`);
    }
  }
  let baseLoad = loadBaseBaseline();
  if (baseLoad.status === 'ok' && baseLoad.baseline[RULE_KEY] !== RULE) {
    baseLoad = {status: 'absent', ref: baseLoad.ref, baseline: {}, detail: 'base copy was written under the previous label-matching rule'};
  } else if (baseLoad.status === 'ok') {
    const {[RULE_KEY]: ignored, ...entries} = baseLoad.baseline;
    baseLoad = {...baseLoad, baseline: entries};
  }
  if (baseLoad.status === 'absent') {
    console.log(`check-example-prompts: ${baseLoad.ref}:${BASELINE} is absent or from the previous label-matching rule. Comparing with nothing: this is the initial inline-rule baseline, not a gain against a previous list.`);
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
