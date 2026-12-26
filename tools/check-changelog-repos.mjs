// The changelog is public and names no repository. This check fails on a qualified repository name, a GitHub link,
// an app repository slug or a short form such as `core#1`. A plain `#123` points at this repository and may stay,
// as may product words (Iceland, Orchestrator) and paths without `#`.
// It also fails on a name on its list (people, and apps that are not on the site), and on an entry that is
// written twice under the same heading (a leftover of a merge).
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const aliases = [
  'attachments', 'bifrost', 'bifrost-support', 'core', 'csp', 'dimensions', 'docex', 'foundation', 'iceland',
  'iceland-docex', 'iceland-treasury', 'inventory', 'language-models', 'manufacturing', 'odbc',
  'orchestrator', 'projects', 'quality-management', 'service-management', 'shopify', 'subcontracting',
  'subscription-billing', 'sustainability', 'treasury', 'warehouse',
];
const pattern = new RegExp([
  String.raw`(?:https?://)?(?:www\.)?github\.com/[^\s()<>\[\]"'\x60]+`,
  String.raw`\b(?:businesscentralal|OrigoSoftwareSolutions)/[\w.-]*\w(?:#\d+)?`,
  String.raw`\bbc-origo-bifrost-[a-z0-9-]*[a-z0-9](?:#\d+)?`,
  String.raw`(?<![\w/-])(?:${aliases.join('|')})#\d+`,
].join('|'), 'gi');

export function findRepositoryNames(text) {
  return text.split('\n').flatMap((line, index) =>
    [...line.matchAll(pattern)].map(match => ({line: index + 1, value: match[0]})));
}

// Names the changelog does not carry: people, and apps that are not on the site. This file is public too, so they
// are kept as hashes: the first 16 hex digits of SHA-256 over the lower-cased word.
// A name is one word; add each form it is written in. A short form of a repository of such an app (`name#1`) is
// caught here too. `node tools/check-changelog-repos.mjs hash "<word>"` prints the value to add.
export const BLOCKED_NAME_HASHES = new Set([
  'ceebe4612a1cd805', '01b266b07ccb3016',
  'f932711440a71301', '76543e2359385d88', 'cbc62794911ff31b', 'dc0d200aaebbf548', '96dd98d8b3acd3ca',
]);
export const nameHash = value => createHash('sha256').update(value.trim().toLowerCase()).digest('hex').slice(0, 16);

export function findBlockedNames(text, hashes = BLOCKED_NAME_HASHES) {
  return text.split('\n').flatMap((line, index) =>
    (line.match(/\p{L}+/gu) ?? []).filter(word => hashes.has(nameHash(word))).map(value => ({line: index + 1, value})));
}

// An entry is a line that starts with "- ". The same entry twice under one "## " heading is reported at the repeat.
export function findDuplicateEntries(text) {
  const hits = [];
  let seen = new Map();
  text.split('\n').forEach((raw, index) => {
    const line = raw.trimEnd();
    if (line.startsWith('## ')) seen = new Map();
    if (!line.startsWith('- ')) return;
    if (seen.has(line)) hits.push({line: index + 1, first: seen.get(line)});
    else seen.set(line, index + 1);
  });
  return hits;
}

export function nameFailureText(file, hits) {
  return [
    `${file} has a name that the changelog does not carry (a person, or an app that is not on the site) ${hits.length} time(s).`,
    ...hits.map(hit => `  ${file}:${hit.line}: remove "${hit.value}"`),
    'Write "confirmed DD.MM.YYYY" without the name, or leave the confirmation out when there is no date.',
    'Leave out an entry that is only about an app that is not on the site.',
  ].join('\n');
}

export function duplicateFailureText(file, hits) {
  return [
    `${file} has ${hits.length} entry or entries written twice.`,
    ...hits.map(hit => `  ${file}:${hit.line}: the same entry is on line ${hit.first}; remove this one`),
  ].join('\n');
}

export function failureText(file, hits) {
  return [
    `${file} names a repository ${hits.length} time(s). The changelog is public and names no repository.`,
    ...hits.map(hit => `  ${file}:${hit.line}: remove "${hit.value}"`),
    'Remove the name, link or short form and the words left empty around it (Refs, source, merged PR).',
    'Put the reference to the app issue in the pull request. A plain #123 for this repository may stay.',
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === 'hash') {
    console.log(nameHash(process.argv[3] ?? ''));
    process.exit(0);
  }
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const file = process.argv[2] ?? path.join(root, 'CHANGELOG.md');
  const text = readFileSync(file, 'utf8');
  const name = path.basename(file);
  const failures = [
    [findRepositoryNames(text), failureText],
    [findBlockedNames(text), nameFailureText],
    [findDuplicateEntries(text), duplicateFailureText],
  ].filter(([hits]) => hits.length).map(([hits, describe]) => describe(name, hits));
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log(`${name}: no repository names, no name on the list of people and apps that are not on the site, no entry twice.`);
}
