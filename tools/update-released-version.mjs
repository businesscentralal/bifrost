/**
 * Release step for data/versions.json.
 *
 * Copies brief and description exactly from the released app.json onto the
 * app's existing entry. Does not add apps. Pass --version and --released
 * when the AppSource package version changes.
 *
 * Release rule (#249): change --version only after the public AppSource listing
 * shows that version ("Version" under Details + support). Not at GitHub release,
 * not at submission. Foundation tells customers a newer version is available on
 * AppSource as soon as this file names it. The tool refuses a version change
 * without --appsource-live-confirmed set to the version the listing shows.
 *
 *   node tools/update-released-version.mjs --app-json path/to/app.json --version 28.0.10.632 --released 2026-10-28 --appsource-live-confirmed 28.0.10.632
 */
import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {appSourceLiveError, applyReleasedCopy, releasedCopyErrors} from './lib/versions-file.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const {values} = parseArgs({
  options: {
    'app-json': {type: 'string'},
    version: {type: 'string'},
    released: {type: 'string'},
    updated: {type: 'string'},
    file: {type: 'string'},
    'appsource-live-confirmed': {type: 'string'},
  },
});

if (!values['app-json']) {
  console.error('Usage: node tools/update-released-version.mjs --app-json path/to/app.json [--version 28.0.0.0 --appsource-live-confirmed 28.0.0.0] [--released YYYY-MM-DD] [--updated YYYY-MM-DD]');
  console.error('Change --version only after the public AppSource listing shows that version. A GitHub release or an AppSource submission is not enough.');
  process.exit(1);
}

const versionsPath = path.resolve(root, values.file || path.join('data', 'versions.json'));
const appJson = JSON.parse(await readFile(path.resolve(values['app-json']), 'utf8'));
const data = JSON.parse(await readFile(versionsPath, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
const current = (data.apps || []).find((app) => String(app.appId || '').toLowerCase() === String(appJson.id || '').toLowerCase());
const liveError = appSourceLiveError(current, values.version, values['appsource-live-confirmed']);
if (liveError) {
  console.error(`Refused: ${liveError}`);
  process.exit(1);
}
const entry = applyReleasedCopy(data, appJson, {
  version: values.version,
  released: values.released,
  updated: values.updated || today,
});
const errors = releasedCopyErrors(data);
if (errors.length > 0) {
  console.error(errors.map((error) => `  - ${error}`).join('\n'));
  process.exit(1);
}
await writeFile(versionsPath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated "${entry.name}" (${entry.appId}): brief and description copied from app.json.`);
if (current && values.version !== undefined) {
  console.log(`Add this line to the pull request body: AppSource live: ${entry.name} ${entry.version}`);
}
