/**
 * Checks an off-site setup-guidance draft (#242).
 * Catalogue limits match the 5 December 2026 ruling: 120 / 160.
 * The status marker is not part of the proposed value.
 */

export const CATALOGUE_LIMITS = {
  tryFirst: 120,
  'examples.everyday': 120,
  'examples.advanced': 120,
  scenario: 160,
};

const REQUIRED = {
  'en-US': [
    '## What you need',
    '## Kick-off message',
    '## Try this',
    'Never send secrets by email or chat',
  ],
  'is-IS': [
    '## Hvað þú þarft',
    '## Ræsingarskilaboð',
    '## Prófaðu þetta',
    'Aldrei senda leyndarmál í tölvupósti eða spjalli',
  ],
};

export function catalogueValues(markdown) {
  const values = {};
  for (const line of markdown.split('\n')) {
    const match = line.match(/^\| `([^`]+)` \| [^|]* \| ([^|]*) \|/);
    if (match) values[match[1]] = match[2].trim();
  }
  return values;
}

export function packetErrors(markdown, locale, {confirmed = false} = {}) {
  const errors = [];
  const required = REQUIRED[locale];
  if (!required) {
    errors.push(`unknown locale ${locale}`);
    return errors;
  }
  if (confirmed) {
    if (!/\bCONFIRMED\b/.test(markdown) || markdown.includes('UNCONFIRMED')) errors.push('missing confirmation or conflicting draft status');
  } else if (!markdown.includes('UNCONFIRMED')) errors.push('missing UNCONFIRMED marker');
  for (const phrase of required) {
    if (!markdown.includes(phrase)) errors.push(`missing: ${phrase}`);
  }
  const prompts = markdown.match(confirmed ? /^\d+\. /gm : /^\d+\. \*\*UNCONFIRMED:\*\*/gm) || [];
  if (prompts.length !== 3) errors.push(`Try this count is ${prompts.length}, expected 3`);
  const values = catalogueValues(markdown);
  for (const [field, limit] of Object.entries(CATALOGUE_LIMITS)) {
    if (!(field in values)) {
      errors.push(`missing catalogue value ${field}`);
      continue;
    }
    if (values[field].length === 0) errors.push(`${field} is blank`);
    if (values[field].length > limit) errors.push(`${field} is ${values[field].length} characters; limit is ${limit}`);
  }
  return errors;
}
