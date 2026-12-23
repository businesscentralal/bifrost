import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

export const overviewFiles = {
  'en-US': 'docs/release-notes/index.md',
  'is-IS': 'i18n/is-IS/docusaurus-plugin-content-docs-release-notes/current/index.md',
};

export function checkReleaseOverview(markdown, apps, locale) {
  const errors = [];
  const rows = markdown.split(/\r?\n/)
    .filter(line => line.trim().startsWith('|'))
    .map(line => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim()));
  const dateFormat = new Intl.DateTimeFormat(locale === 'en-US' ? 'en-GB' : locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });

  for (const app of apps) {
    const link = new URL(app.releaseNotes).pathname
      .replace(/^\/(?:en-us|is-is)(?=\/)/i, '').replace(/\/?$/, '/');
    const row = rows.find(cells => cells[0].includes(`](${link})`));
    const label = `${locale}: ${app.name}`;
    if (!row) {
      errors.push(`${label}: missing overview row (${link})`);
      continue;
    }
    const version = app.version.split('.').slice(0, 3).join('.');
    // DATE is the release-manager placeholder accepted by tools/lib/versions-file.mjs.
    const released = app.released === 'DATE'
      ? 'DATE' : dateFormat.format(new Date(`${app.released}T00:00:00Z`));
    if (/^(?:Not released yet|Ekki komið út)$/i.test(row[1])) {
      errors.push(`${label}: overview shows not released`);
    } else if (row[1] !== version) {
      errors.push(`${label}: expected version ${version}, got ${row[1] || '(empty)'}`);
    }
    if (row[2] !== released) {
      errors.push(`${label}: expected release date ${released}, got ${row[2] || '(empty)'}`);
    }
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const {apps} = JSON.parse(readFileSync(path.join(root, 'data/versions.json'), 'utf8'));
  const errors = Object.entries(overviewFiles).flatMap(([locale, file]) =>
    checkReleaseOverview(readFileSync(path.join(root, file), 'utf8'), apps, locale)
      .map(error => `${file}: ${error}`));
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Release overview: ${apps.length} released apps match in both locales.`);
  }
}
