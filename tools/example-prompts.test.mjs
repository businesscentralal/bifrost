import {test} from 'node:test';
import {execFileSync, spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {baselineGrowthErrors, baselineGrowthViolations, findGaps, parseGuide} from './lib/example-prompts.mjs';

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
  assert.deepEqual(findGaps(page(`${head}- **Request approval:**\n  Send invoice W8A299-REQ for approval.\n`), 'en-US'), []);
  assert.deepEqual(findGaps(page(`${head}- **Request approval:**\n  - Send invoice W8A299-REQ for approval.\n`), 'en-US'), []);
  assert.deepEqual(findGaps(page(`${head}- **Request approval:**\nSend invoice W8A299-REQ for approval.\n`), 'en-US'), []);
});

test('en-US: a sibling bullet or a following paragraph does not fill an empty label', () => {
  const head = '## Request approval\n\n1. Tell your assistant which document needs approval.\n\n## Example prompts\n\n';
  const sibling = page(`${head}- **Request approval:**\n- This guide is for internal use.\n`);
  assert.equal(findGaps(sibling, 'en-US')[0].prompts, 0);
  const paragraph = page(`${head}- **Request approval:**\n\nThis guide is for internal use.\n`);
  assert.equal(findGaps(paragraph, 'en-US')[0].prompts, 0);
  // CommonMark: one space of indentation is still below the content column.
  const oneSpaceSibling = page(`${head}- **Request approval:**\n - This guide is for internal use.\n`);
  assert.equal(findGaps(oneSpaceSibling, 'en-US')[0].prompts, 0);
  const oneSpaceParagraph = page(`${head}- **Request approval:**\n\n This guide is for internal use.\n`);
  assert.equal(findGaps(oneSpaceParagraph, 'en-US')[0].prompts, 0);
});

test('is-IS: a label-only bullet is not a prompt; same-line and quoted/indented prompts are', () => {
  const head = '## Óska eftir samþykki\n\n1. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.\n\n## Dæmi um fyrirmæli\n\n';
  assert.equal(findGaps(page(`${head}- **Óska eftir samþykki:**\n`), 'is-IS')[0].prompts, 0);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:** „Sendu reikning W8A299-REQ til samþykkis.“\n`), 'is-IS'), []);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:**\n  > Sendu reikning W8A299-REQ til samþykkis.\n`), 'is-IS'), []);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:**\n  Sendu reikning W8A299-REQ til samþykkis.\n`), 'is-IS'), []);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:**\n  - Sendu reikning W8A299-REQ til samþykkis.\n`), 'is-IS'), []);
  assert.deepEqual(findGaps(page(`${head}- **Óska eftir samþykki:**\nSendu reikning W8A299-REQ til samþykkis.\n`), 'is-IS'), []);
});

test('is-IS: a sibling bullet or a following paragraph does not fill an empty label', () => {
  const head = '## Óska eftir samþykki\n\n1. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.\n\n## Dæmi um fyrirmæli\n\n';
  const sibling = page(`${head}- **Óska eftir samþykki:**\n- Þessi leiðbeining er til innri notkunar.\n`);
  assert.equal(findGaps(sibling, 'is-IS')[0].prompts, 0);
  const paragraph = page(`${head}- **Óska eftir samþykki:**\n\nÞessi leiðbeining er til innri notkunar.\n`);
  assert.equal(findGaps(paragraph, 'is-IS')[0].prompts, 0);
  // CommonMark: one space of indentation is still below the content column.
  const oneSpaceSibling = page(`${head}- **Óska eftir samþykki:**\n - Þessi leiðbeining er til innri notkunar.\n`);
  assert.equal(findGaps(oneSpaceSibling, 'is-IS')[0].prompts, 0);
  const oneSpaceParagraph = page(`${head}- **Óska eftir samþykki:**\n\n Þessi leiðbeining er til innri notkunar.\n`);
  assert.equal(findGaps(oneSpaceParagraph, 'is-IS')[0].prompts, 0);
});

const prior = {
  'en-US | docs/foundation/standard-processes/document-approvals.md | Request approval': 1,
  'is-IS | i18n/is-IS/docusaurus-plugin-content-docs-foundation/current/standard-processes/document-approvals.md | Óska eftir samþykki': 1,
};

test('baseline growth: a new entry fails in en-US and is-IS', () => {
  const current = {
    ...prior,
    'en-US | docs/foundation/standard-processes/document-approvals.md | Send the document': 1,
    'is-IS | i18n/is-IS/docusaurus-plugin-content-docs-foundation/current/standard-processes/document-approvals.md | Senda skjalið': 1,
  };
  const errors = baselineGrowthErrors(prior, current);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /^en-US \|/);
  assert.match(errors[1], /^is-IS \|/);
});

test('baseline growth: a raised allowance fails in en-US and is-IS', () => {
  const current = Object.fromEntries(Object.entries(prior).map(([key, allowed]) => [key, allowed + 1]));
  const errors = baselineGrowthErrors(prior, current);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /rose from 1 to 2/);
  assert.match(errors[0], /^en-US \|/);
  assert.match(errors[1], /^is-IS \|/);
});

test('baseline growth: a lowered or removed entry passes in en-US and is-IS', () => {
  const lowered = Object.fromEntries(Object.keys(prior).map((key) => [key, 0]));
  assert.deepEqual(baselineGrowthErrors({...prior, 'en-US | docs/extra.md | Extra': 2, 'is-IS | i18n/extra.md | Auka': 2}, lowered), []);
  assert.deepEqual(baselineGrowthErrors(prior, {}), []);
});

test('an unreadable base compares with nothing; a missing base file is the initial baseline', () => {
  const unread = baselineGrowthViolations({status: 'unreadable', baseline: {}}, prior);
  assert.equal(unread.length, 2);
  assert.match(unread[0], /^en-US \|/);
  assert.match(unread[1], /^is-IS \|/);
  assert.deepEqual(baselineGrowthViolations({status: 'absent', baseline: {}}, prior), []);
  assert.deepEqual(baselineGrowthViolations({status: 'ok', baseline: prior}, prior), []);
});

// Use isolated real repositories so branch discovery exercises Git refs and merge parents.
const checkerUrl = new URL('./check-example-prompts.mjs', import.meta.url).href;
function gitFixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'example-prompts-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  const git = (...args) => execFileSync('git', args, {cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  git('init', '--initial-branch=main');
  git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--allow-empty', '-m', 'initial');
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
  git('update-ref', 'refs/remotes/origin/staging', 'HEAD');
  const run = (env = {}, script = `import {resolveBaselineBaseRef} from ${JSON.stringify(checkerUrl)}; console.log(JSON.stringify(resolveBaselineBaseRef()));`) => spawnSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd, encoding: 'utf8',
    env: {...process.env, EXAMPLE_PROMPTS_BASE_REF: '', GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: '', GITHUB_BASE_REF: '', GITHUB_REF_NAME: '', ...env},
  });
  const resolve = (env) => {
    const result = run(env);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  return {cwd, git, run, resolve};
}

test('push to main selects main even when staging exists', (t) => {
  const {resolve} = gitFixture(t);
  assert.equal(resolve({GITHUB_EVENT_NAME: 'push', GITHUB_REF_NAME: 'main'}), 'origin/main');
});

test('PRs into main and staging select their target branch', (t) => {
  const {resolve} = gitFixture(t);
  for (const name of ['main', 'staging']) {
    assert.equal(resolve({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: name, GITHUB_REF_NAME: '402/merge'}), `origin/${name}`);
  }
});

test('an explicit override wins over PR and push discovery', (t) => {
  const {resolve} = gitFixture(t);
  for (const event of ['push', 'pull_request']) {
    assert.equal(resolve({EXAMPLE_PROMPTS_BASE_REF: 'HEAD', GITHUB_EVENT_NAME: event, GITHUB_BASE_REF: 'staging', GITHUB_REF_NAME: 'main'}), 'HEAD');
  }
});

test('push and dispatch into staging select staging', (t) => {
  const {resolve} = gitFixture(t);
  for (const event of ['push', 'workflow_dispatch']) {
    assert.equal(resolve({GITHUB_EVENT_NAME: event, GITHUB_REF_NAME: 'staging'}), 'origin/staging');
  }
});

test('a local branch ref works when its remote ref is not fetched', (t) => {
  const {git, resolve} = gitFixture(t);
  git('update-ref', '-d', 'refs/remotes/origin/main');
  assert.equal(resolve({GITHUB_EVENT_NAME: 'push', GITHUB_REF_NAME: 'main'}), 'main');
});

test('a PR merge checkout falls back to its first parent', (t) => {
  const {git, resolve} = gitFixture(t);
  git('checkout', '-b', 'feature');
  git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--allow-empty', '-m', 'feature');
  git('checkout', 'main');
  git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'merge', '--no-ff', 'feature', '-m', 'PR merge');
  assert.equal(resolve({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: 'unfetched'}), 'HEAD^1');
});

test('local discovery uses the current upstream, never an unrelated staging ref', (t) => {
  const {git, resolve} = gitFixture(t);
  git('config', 'branch.main.remote', '.');
  git('config', 'branch.main.merge', 'refs/remotes/origin/main');
  assert.equal(resolve({GITHUB_ACTIONS: ''}), 'origin/main');
  git('config', '--unset', 'branch.main.merge');
  assert.equal(resolve({GITHUB_ACTIONS: ''}), null);
});

test('CI without a readable comparison fails clearly even with an empty baseline', (t) => {
  const {cwd, run} = gitFixture(t);
  writeFileSync(join(cwd, 'apps.ts'), 'export const apps = []; export const crossAppInstances = [];');
  const script = `process.argv[1] = ${JSON.stringify(new URL('./check-example-prompts.mjs', import.meta.url).pathname)}; await import(${JSON.stringify(checkerUrl)});`;
  for (const env of [{}, {GITHUB_REF_NAME: 'unfetched'}, {EXAMPLE_PROMPTS_BASE_REF: 'missing'}]) {
    const result = run(env, script);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /base copy cannot be read.*Set EXAMPLE_PROMPTS_BASE_REF/);
    assert.doesNotMatch(result.stdout, /Comparing with nothing/);
  }
});

test('a readable base without a baseline remains an initial snapshot', (t) => {
  const {run} = gitFixture(t);
  const result = run({}, `import {loadBaseBaseline} from ${JSON.stringify(checkerUrl)}; console.log(JSON.stringify(loadBaseBaseline('origin/main')));`);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, 'absent');
});

test('en-US: one prompt cannot satisfy two sections whose headings overlap', () => {
  const source = page('## Review\n\n1. Ask the assistant to review the entries.\n\n## Final review\n\n1. Ask the assistant to run the final review.\n\n## Example prompts\n\n- **Final review:** “Run the final review.”\n');
  assert.deepEqual(findGaps(source, 'en-US').map(({heading, steps, prompts}) => ({heading, steps, prompts})), [
    {heading: 'Review', steps: 1, prompts: 0},
  ]);
});

test('is-IS: one prompt cannot satisfy two sections whose headings overlap', () => {
  const source = page('## Yfirferð\n\n1. Biddu aðstoðina að yfirfara færslurnar.\n\n## Lokaúttekt og yfirferð\n\n1. Biddu aðstoðina að gera lokayfirferð.\n\n## Dæmi um fyrirmæli\n\n- **Lokaúttekt og yfirferð:** „Gerðu lokayfirferð.“\n');
  assert.deepEqual(findGaps(source, 'is-IS').map(({heading, steps, prompts}) => ({heading, steps, prompts})), [
    {heading: 'Yfirferð', steps: 1, prompts: 0},
  ]);
});

test('overlapping headings each pass with their own prompt', () => {
  const source = page('## Review\n\n1. Ask the assistant to review the entries.\n\n## Final review\n\n1. Ask the assistant to run the final review.\n\n## Example prompts\n\n- **Review:** “Review the entries.”\n- **Final review:** “Run the final review.”\n');
  assert.deepEqual(findGaps(source, 'en-US'), []);
});
