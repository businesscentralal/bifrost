// The changelog is public and names no repository. This check fails on a qualified repository name, a GitHub link,
// an app repository slug or a short form such as `core#1`. A plain `#123` points at this repository and may stay,
// as may product words (Iceland, Orchestrator) and paths without `#`.
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const aliases = [
  'attachments', 'bifrost', 'bifrost-support', 'core', 'csp', 'dimensions', 'docex', 'foundation', 'iceland',
  'iceland-docex', 'iceland-treasury', 'inventory', 'language-models', 'manufacturing', 'maventa', 'odbc',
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

export function failureText(file, hits) {
  return [
    `${file} names a repository ${hits.length} time(s). The changelog is public and names no repository.`,
    ...hits.map(hit => `  ${file}:${hit.line}: remove "${hit.value}"`),
    'Remove the name, link or short form and the words left empty around it (Refs, source, merged PR).',
    'Put the reference to the app issue in the pull request. A plain #123 for this repository may stay.',
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const file = process.argv[2] ?? path.join(root, 'CHANGELOG.md');
  const hits = findRepositoryNames(readFileSync(file, 'utf8'));
  if (hits.length) {
    console.error(failureText(path.basename(file), hits));
    process.exit(1);
  }
  console.log(`${path.basename(file)}: no repository names.`);
}
