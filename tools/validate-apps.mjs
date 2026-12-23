/**
 * Validates data/apps.json against data/apps.schema.json and a handful of
 * rules the JSON Schema itself cannot express: appId uniqueness, that every
 * referenced logo file exists on disk and is actually a 250x250 PNG, and that
 * every summary reads as prose rather than being empty/whitespace.
 *
 * Also checks the optional per-app `signals` detection rules (caps, uniqueness, both
 * languages; see tools/lib/signals.mjs).
 *
 * Also checks the optional setup-guidance fields tryFirst, examples and
 * scenario (#242): each needs its is-IS twin and no value is blank (lengths and
 * the one-line rule are in the schema; see tools/lib/guidance.mjs).
 *
 * Also checks the optional "What you need" rows (#280): no blank language, no text
 * that looks like a secret or personal data, no duplicate value within an app, and
 * the help pages: an app with rows has ::what-you-need on an EN and an is-IS help
 * page, and that page has no hand-written "What you need" section (see
 * tools/lib/what-you-need.mjs; shape and limits are in the schema).
 *
 * Also checks data/versions.json: schemaVersion stays 1, and every released
 * entry has a non-empty brief and description (copied from that version's
 * app.json by tools/update-released-version.mjs).
 *
 * In a pull request run it also compares data/versions.json with the base
 * branch: every app whose version or released date changes needs the line
 * "AppSource live: <name> <version>" in the pull request body (#249). The
 * body and base commit come from GITHUB_EVENT_PATH, so the workflow is not
 * changed. Editing the body later does not rerun the check; push a commit.
 *
 * Run standalone:  node tools/validate-apps.mjs
 * Wired into CI:   .github/workflows/validate-apps.yml (runs this, then the
 *                   site build, on any PR/push touching data/** or
 *                   static/img/apps/**).
 */
import {readFile, access} from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {missingLiveConfirmations, releasedCopyErrors, versionChanges} from './lib/versions-file.mjs';
import {signalErrors} from './lib/signals.mjs';
import {guidanceErrors} from './lib/guidance.mjs';
import {whatYouNeedErrors, pageErrors, helpPages} from './lib/what-you-need.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'data', 'apps.json');
const schemaPath = path.join(root, 'data', 'apps.schema.json');
const versionsPath = path.join(root, 'data', 'versions.json');

/** Collects problems instead of throwing on the first one, so a PR sees every fix it needs at once. */
const errors = [];
const fail = (message) => errors.push(message);

const [dataRaw, schemaRaw, versionsRaw] = await Promise.all([
  readFile(dataPath, 'utf8'),
  readFile(schemaPath, 'utf8'),
  readFile(versionsPath, 'utf8'),
]);

let data;
try {
  data = JSON.parse(dataRaw);
} catch (err) {
  console.error(`data/apps.json is not valid JSON: ${err.message}`);
  process.exit(1);
}

let schema;
try {
  schema = JSON.parse(schemaRaw);
} catch (err) {
  console.error(`data/apps.schema.json is not valid JSON: ${err.message}`);
  process.exit(1);
}

// --- 1. JSON Schema (draft 2020-12) -----------------------------------------------------------
const ajv = new Ajv2020({allErrors: true, strict: true});
addFormats(ajv);
const validate = ajv.compile(schema);
if (!validate(data)) {
  for (const e of validate.errors ?? []) {
    fail(`schema: ${e.instancePath || '(root)'} ${e.message}`);
  }
}

// --- 2. Cross-field / filesystem checks the schema cannot express -----------------------------
const apps = Array.isArray(data.apps) ? data.apps : [];

const seenIds = new Map();
for (const app of apps) {
  if (!app.appId) continue;
  const key = app.appId.toLowerCase();
  if (seenIds.has(key)) {
    fail(`duplicate appId "${app.appId}" used by both "${seenIds.get(key)}" and "${app.name}"`);
  } else {
    seenIds.set(key, app.name);
  }
}

const isPngWithSize = async (filePath, expectedSize) => {
  const buf = await readFile(filePath);
  const isPng = buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a;
  if (!isPng) return {ok: false, reason: 'not a PNG file (bad signature)'};
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (width !== expectedSize || height !== expectedSize) {
    return {ok: false, reason: `is ${width}x${height}, expected ${expectedSize}x${expectedSize}`};
  }
  return {ok: true};
};

for (const app of apps) {
  const logo = app.links?.logo;
  if (!logo) continue;
  const abs = path.join(root, logo);
  const exists = await access(abs, constants.F_OK).then(() => true).catch(() => false);
  if (!exists) {
    fail(`"${app.name}": logo "${logo}" does not exist`);
    continue;
  }
  if (!logo.toLowerCase().endsWith('.png')) {
    fail(`"${app.name}": logo "${logo}" must be a .png file`);
    continue;
  }
  const check = await isPngWithSize(abs, 250);
  if (!check.ok) {
    fail(`"${app.name}": logo "${logo}" ${check.reason}`);
  }
}

for (const app of apps) {
  if (typeof app.summary === 'string' && app.summary.trim().length === 0) {
    fail(`"${app.name || app.appId}": summary is blank`);
  }
  if (typeof app.summary === 'string' && app.summary.length > 200) {
    fail(`"${app.name}": summary is ${app.summary.length} chars, over the 200 limit`);
  }
}

// URL well-formedness beyond the schema's `format: uri` (which accepts things
// like `mailto:` already via the pattern alternative, so this only re-checks
// http(s) links resolve to a URL object without throwing).
for (const app of apps) {
  for (const [key, value] of Object.entries(app.links ?? {})) {
    if (key === 'logo' || value === null || value === undefined) continue;
    if (value.startsWith('mailto:')) continue;
    try {
      // eslint-disable-next-line no-new
      new URL(value);
    } catch {
      fail(`"${app.name}": links.${key} "${value}" is not a well-formed URL`);
    }
  }
}

// --- signals: per-app and total caps, uniqueness, both languages -----------------------
for (const message of signalErrors(apps)) fail(message);

const signalTests = spawnSync(process.execPath, ['--test', path.join(root, 'tools/signals.test.mjs')], {encoding: 'utf8'});
if (signalTests.status !== 0) {
  fail(`signals tests failed:\n${signalTests.stdout}${signalTests.stderr}`);
}

// --- setup guidance (#242): is-IS twins, no blank values ---------------------------------
for (const message of guidanceErrors(apps)) fail(message);

const guidanceTests = spawnSync(process.execPath, ['--test', path.join(root, 'tools/guidance.test.mjs')], {encoding: 'utf8'});
if (guidanceTests.status !== 0) {
  fail(`guidance tests failed:\n${guidanceTests.stdout}${guidanceTests.stderr}`);
}

// --- What you need (#280): text rules and help-page placement ---------------------------
for (const message of whatYouNeedErrors(apps)) fail(message);
for (const message of pageErrors(apps, helpPages(root))) fail(message);

const whatYouNeedTests = spawnSync(process.execPath, ['--test', path.join(root, 'tools/what-you-need.test.mjs')], {encoding: 'utf8'});
if (whatYouNeedTests.status !== 0) {
  fail(`what-you-need tests failed:\n${whatYouNeedTests.stdout}${whatYouNeedTests.stderr}`);
}

// --- versions.json: brief and description on every released entry ----------------------
// validate-apps.yml runs this script for data/**. The check lives here because
// the workflow file itself is not edited.
let versions;
try {
  versions = JSON.parse(versionsRaw);
} catch (err) {
  console.error(`data/versions.json is not valid JSON: ${err.message}`);
  process.exit(1);
}
for (const message of releasedCopyErrors(versions)) fail(message);

// --- versions.json: a version change in a pull request needs AppSource-live lines (#249) --
if (process.env.GITHUB_EVENT_NAME === 'pull_request' && process.env.GITHUB_EVENT_PATH) {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const base = event.pull_request && event.pull_request.base && event.pull_request.base.sha;
  const git = (args) => spawnSync('git', args, {cwd: root, encoding: 'utf8'});
  if (base) git(['fetch', '--no-tags', '--depth=1', 'origin', base]);
  const shown = base ? git(['show', `${base}:data/versions.json`]) : {status: 1};
  if (shown.status !== 0) {
    fail(`could not read data/versions.json at the base commit ${base || '(none)'} to check AppSource-live confirmations`);
  } else {
    const changes = versionChanges(JSON.parse(shown.stdout), versions);
    for (const message of missingLiveConfirmations(changes, event.pull_request.body)) fail(message);
    if (changes.length > 0) console.log(`data/versions.json changes ${changes.length} app version${changes.length === 1 ? '' : 's'}; AppSource-live lines checked.`);
  }
}

const versionTests = spawnSync(process.execPath, ['--test', path.join(root, 'tools/versions-file.test.mjs')], {encoding: 'utf8'});
if (versionTests.status !== 0) {
  fail(`versions-file tests failed:\n${versionTests.stdout}${versionTests.stderr}`);
}

// --- Report ------------------------------------------------------------------------------------
if (errors.length > 0) {
  console.error(`app catalogue failed validation (${errors.length} issue${errors.length === 1 ? '' : 's'}):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const released = Array.isArray(versions.apps) ? versions.apps.length : 0;
console.log(`data/apps.json is valid — ${apps.length} app${apps.length === 1 ? '' : 's'} checked.`);
console.log(`data/versions.json is valid — ${released} released entr${released === 1 ? 'y' : 'ies'} with brief and description; schemaVersion ${versions.schemaVersion}.`);
