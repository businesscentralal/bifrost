/**
 * Cross-field rules for the optional setup-guidance catalogue fields in
 * data/apps.json (#242) that the JSON Schema cannot express: every English
 * field has its Icelandic twin and the other way round, and no value is blank.
 * Lengths and the one-line rule are in the schema, so the apps overview stays
 * one line per app.
 */
export const GUIDANCE_FIELDS = ['tryFirst', 'examples', 'scenario'];
export const EXAMPLE_KINDS = ['everyday', 'advanced'];

const blank = (value) => typeof value === 'string' && value.trim().length === 0;

/** @returns {string[]} one message per problem */
export function guidanceErrors(apps) {
  const errors = [];
  for (const app of Array.isArray(apps) ? apps : []) {
    const label = app?.name || app?.appId;
    for (const field of GUIDANCE_FIELDS) {
      const twin = `${field}_is`;
      const hasEn = app?.[field] !== undefined;
      const hasIs = app?.[twin] !== undefined;
      if (hasEn && !hasIs) errors.push(`"${label}": ${field} is set but ${twin} is missing`);
      if (hasIs && !hasEn) errors.push(`"${label}": ${twin} is set but ${field} is missing`);
      for (const key of [field, twin]) {
        const value = app?.[key];
        if (field === 'examples') {
          for (const kind of EXAMPLE_KINDS) {
            if (blank(value?.[kind])) errors.push(`"${label}": ${key}.${kind} is blank`);
          }
        } else if (blank(value)) {
          errors.push(`"${label}": ${key} is blank`);
        }
      }
    }
  }
  return errors;
}
