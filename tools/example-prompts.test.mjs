import {test} from 'node:test';
import assert from 'node:assert/strict';
import {findGaps, parseGuide} from './lib/example-prompts.mjs';

const page = (body) => `---\ntitle: "Document approvals"\n---\n\n${body}`;

test('a "Tell your assistant" step without a prompt is a gap', () => {
  const source = page('## Request approval\n\n1. Open the document.\n2. Tell your assistant which document needs approval.\n\n## Example prompts\n\n- **Read:** “Show the approval history.”\n');
  assert.deepEqual(findGaps(source, 'en-US').map(({heading, steps, prompts, lines}) => ({heading, steps, prompts, lines})), [
    {heading: 'Request approval', steps: 1, prompts: 0, lines: [8]},
  ]);
});

test('a prompt whose label names the section heading matches the step', () => {
  const source = page('## Request approval {#request-approval}\n\n2. Tell your assistant which document needs approval.\n\n## Example prompts {#example-prompts}\n\n- **Request approval:** “Send invoice W8A299-REQ to W8A299-A for approval.”\n');
  assert.deepEqual(findGaps(source, 'en-US'), []);
});

test('two steps in one section need two labelled prompts', () => {
  const source = page('## Correct entries\n\n1. Ask your assistant to find the entries.\n2. Ask the assistant to preview the change.\n\n## Example prompts\n\n- **Correct entries (find):** “Find entries for 2026 without DEPARTMENT.”\n');
  const [gap] = findGaps(source, 'en-US');
  assert.equal(gap.steps, 2);
  assert.equal(gap.prompts, 1);
});

test('Ask and Give steps count; other steps and steps inside code fences do not', () => {
  const source = page('## Steps\n\n1. Give the assistant the batch name.\n2. Review the lines.\n\n```\n3. Ask the assistant to post.\n```\n');
  assert.equal(parseGuide(source, 'en-US').steps.length, 1);
});

test('steps under the Example prompts heading are not steps', () => {
  const source = page('## Example prompts\n\n1. Ask the assistant to list the batches.\n');
  assert.deepEqual(findGaps(source, 'en-US'), []);
});

test('is-IS: Icelandic steps match prompts labelled with the Icelandic heading', () => {
  const gap = page('## Óska eftir samþykki {#request-approval}\n\n2. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.\n3. Biddu aðstoðina að sýna stöðuna.\n\n## Dæmi um fyrirmæli {#example-prompts}\n\n- **Óska eftir samþykki:** „Sendu reikning W8A299-REQ til samþykkis.“\n');
  const [entry] = findGaps(gap, 'is-IS');
  assert.equal(entry.heading, 'Óska eftir samþykki');
  assert.equal(entry.steps, 2);
  assert.equal(entry.prompts, 1);
  const filled = gap.replace('\n- **Óska', '\n- **Óska eftir samþykki (staða):** „Sýndu stöðu samþykktar á W8A299-REQ.“\n- **Óska');
  assert.deepEqual(findGaps(filled, 'is-IS'), []);
});

test('a step before any heading uses the page title', () => {
  const source = page('1. Tell your assistant what to approve.\n\n## Example prompts\n\n- **Document approvals:** “Send invoice W8A299-1 for approval.”\n');
  assert.deepEqual(findGaps(source, 'en-US'), []);
});

test('en-US: a label-only bullet is not a prompt; same-line and quoted/indented prompts are', () => {
  const head = '## Request approval\n\n1. Tell your assistant which document needs approval.\n\n## Example prompts\n\n';
  assert.equal(findGaps(page(`${head}- **Request approval:**\n`), 'en-US')[0].prompts, 0);
  assert.equal(findGaps(page(`${head}- **Request approval**\n\n- **Other:** text\n`), 'en-US')[0].prompts, 0);
  assert.deepEqual(findGaps(page(`${head}- **Request approval:** "Send invoice W8A299-REQ for approval."\n`), 'en-US'), []);
  assert.deepEqual(findGaps(page(`${head}- **Request approval:**\n  > Send invoice W8A299-REQ for approval.\n`), 'en-US'), []);
});

test('is-IS: a label-only bullet is not a prompt; same-line and quoted/indented prompts are', () => {
  const head = '## Óska eftir samþykki\n\n1. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.\n\n## Dæmi um fyrirmæli\n\n';
  assert.equal(findGaps(page(`${head}- **Óska eftir samþykki:**\n`), 'is-IS')[0].prompts, 0);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:** „Sendu reikning W8A299-REQ til samþykkis.“\n`), 'is-IS'), []);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:**\n  > Sendu reikning W8A299-REQ til samþykkis.\n`), 'is-IS'), []);
});
