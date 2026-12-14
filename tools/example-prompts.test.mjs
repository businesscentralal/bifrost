import {test} from 'node:test';
import {execFileSync, spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {baselineGrowthErrors, baselineGrowthViolations, findGaps, parseGuide} from './lib/example-prompts.mjs';

const page = (body) => `---\ntitle: "Document approvals"\n---\n\n${body}`;
const STEP = '2. Tell your assistant which document needs approval.';
const TIP = ':::tip[Example prompt]\nSend invoice W8A299-REQ for approval.\n:::';
const stepGaps = (source, locale = 'en-US') => findGaps(source, locale).stepGaps.map(({heading, missing}) => ({heading, missing}));

test('inline callout under the step passes', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n${TIP}\n`)), []);
});

test('a step without a callout is a gap with its line', () => {
  const gaps = findGaps(page(`## Request approval\n\n1. Open the document.\n${STEP}\n`), 'en-US').stepGaps;
  assert.deepEqual(gaps, [{heading: 'Request approval', missing: 1, lines: [8]}]);
});

test('a callout before the step fails', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${TIP}\n\n${STEP}\n`)), [{heading: 'Request approval', missing: 1}]);
});

test('a callout in a later section fails', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n## Other\n\n${TIP}\n`)), [{heading: 'Request approval', missing: 1}]);
  assert.deepEqual(stepGaps(page(`### Request approval\n\n${STEP}\n\n### Other\n\n${TIP}\n`)), [{heading: 'Request approval', missing: 1}]);
});

test('a callout in a deeper subsection still belongs to the step', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n### Details\n\n${TIP}\n`)), []);
});

test('a callout after the next step fails for the first step', () => {
  const source = page(`## Request approval\n\n${STEP}\n3. Ask the assistant to show the status.\n\n${TIP}\n`);
  const [gap] = findGaps(source, 'en-US').stepGaps;
  assert.equal(gap.missing, 1);
  assert.deepEqual(gap.lines, [7]);
});

test('two steps in a section need two callouts, one under each', () => {
  const second = '3. Ask the assistant to show the status.';
  const one = page(`## Request approval\n\n${STEP}\n\n${TIP}\n${second}\n`);
  assert.deepEqual(stepGaps(one), [{heading: 'Request approval', missing: 1}]);
  const two = page(`## Request approval\n\n${STEP}\n\n${TIP}\n\n${second}\n\n:::tip[Example prompt]\nShow the approval status of W8A299-REQ.\n:::\n`);
  assert.deepEqual(stepGaps(two), []);
});

test('an indented callout inside a list item passes', () => {
  const source = page(`## Request approval\n\n1. Open the document.\n${STEP}\n\n   :::tip[Example prompt]\n   Send invoice W8A299-REQ for approval.\n   :::\n\n3. Review the result.\n`);
  assert.deepEqual(stepGaps(source), []);
});

test('a callout without prompt text fails', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\n  \n:::\n`)), [{heading: 'Request approval', missing: 1}]);
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\n<br />\n:::\n`)), [{heading: 'Request approval', missing: 1}]);
});

test('a tip with another title does not count', () => {
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n:::tip[Hint]\nSend invoice W8A299-REQ.\n:::\n`)), [{heading: 'Request approval', missing: 1}]);
});

test('is-IS: the Icelandic callout title passes, the English title does not', () => {
  const step = '2. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.';
  const ok = page(`## Óska eftir samþykki\n\n${step}\n\n:::tip[Dæmi um fyrirmæli]\nSendu reikning W8A299-REQ til samþykkis.\n:::\n`);
  assert.deepEqual(stepGaps(ok, 'is-IS'), []);
  const wrong = ok.replace('Dæmi um fyrirmæli', 'Example prompt');
  assert.deepEqual(stepGaps(wrong, 'is-IS'), [{heading: 'Óska eftir samþykki', missing: 1}]);
  assert.deepEqual(stepGaps(page(`## Request approval\n\n${STEP}\n\n:::tip[Dæmi um fyrirmæli]\nSend it.\n:::\n`)), [{heading: 'Request approval', missing: 1}]);
});

test('steps in code fences and under the bottom Example prompts heading are not steps', () => {
  assert.equal(parseGuide(page('## Steps\n\n```\n3. Ask the assistant to post.\n```\n\n## Example prompts\n\n1. Ask the assistant to list the batches.\n'), 'en-US').steps.length, 0);
});

test('a bottom-only prompt is flagged with its text and line', () => {
  const source = page(`## Request approval\n\n${STEP}\n\n${TIP}\n\n## Example prompts\n\n- “Send invoice W8A299-REQ for approval.”\n- **Read:** “Show the approval history.”\n`);
  const {stepGaps: steps, bottomOnly} = findGaps(source, 'en-US');
  assert.deepEqual(steps, []);
  assert.deepEqual(bottomOnly.map(({text, line}) => ({text, line})), [{text: '“Show the approval history.”', line: 16}]);
});

test('a bottom recap that repeats every inline prompt passes', () => {
  const source = page(`## Request approval\n\n${STEP}\n\n${TIP}\n\n## Example prompts {#example-prompts}\n\n- “Send invoice W8A299-REQ for approval.”\n- **Request approval:** “Send invoice W8A299-REQ for approval.”\n`);
  assert.deepEqual(findGaps(source, 'en-US'), {stepGaps: [], bottomOnly: []});
});

test('is-IS: a bottom-only prompt under Dæmi um fyrirmæli is flagged', () => {
  const source = page('## Óska eftir samþykki\n\n## Dæmi um fyrirmæli\n\n- „Sendu reikning W8A299-REQ til samþykkis.“\n');
  assert.equal(findGaps(source, 'is-IS').bottomOnly.length, 1);
});

test('a bottom section without prompt text has no bottom-only prompt', () => {
  assert.deepEqual(findGaps(page('## Example prompts\n\n- **Label:**\n\nNext paragraph.\n'), 'en-US').bottomOnly, []);
});

test('a step before any heading uses the page title', () => {
  assert.deepEqual(findGaps(page(`${STEP}\n`), 'en-US').stepGaps.map(({heading}) => heading), ['Document approvals']);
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


test('a bottom prompt that only contains an inline prompt is still bottom-only', () => {
  const source = page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\nShow unpaid invoices only.\n:::\n\n## Example prompts\n\n- “Show unpaid invoices.”\n`);
  const {bottomOnly} = findGaps(source, 'en-US');
  assert.deepEqual(bottomOnly.map(({text}) => text), ['“Show unpaid invoices.”']);
});

test('the check and --list print the text of each bottom-only prompt', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'example-prompts-cli-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  mkdirSync(join(cwd, 'docs/demo'), {recursive: true});
  mkdirSync(join(cwd, 'tools'), {recursive: true});
  writeFileSync(join(cwd, 'apps.ts'), "export const apps = [{id: 'demo'}]; export const crossAppInstances = [];");
  writeFileSync(join(cwd, 'tools/example-prompts-baseline.json'), '{}');
  writeFileSync(join(cwd, 'docs/demo/guide.md'), page(`## Request approval\n\n${STEP}\n\n${TIP}\n\n## Example prompts\n\n- “Show the invoice with number ZZT482-EXAMPLE.”\n`));
  const script = new URL('./check-example-prompts.mjs', import.meta.url).pathname;
  const env = {...process.env, EXAMPLE_PROMPTS_BASE_REF: 'none', GITHUB_ACTIONS: '', CI: ''};
  const list = spawnSync(process.execPath, [script, '--list'], {cwd, encoding: 'utf8', env});
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /guide\.md \| Example prompts \| line \d+ \| .*\| .*ZZT482-EXAMPLE/);
  const check = spawnSync(process.execPath, [script], {cwd, encoding: 'utf8', env});
  assert.equal(check.status, 1);
  assert.match(`${check.stdout}${check.stderr}`, /ZZT482-EXAMPLE/);
});

test('a level-one heading ends the section of an earlier step', () => {
  const source = page(`## First\n\n${STEP}\n\n# Separate section\n\n${TIP}\n`);
  const {stepGaps} = findGaps(source, 'en-US');
  assert.equal(stepGaps.reduce((n, g) => n + g.missing, 0), 1);
});

test('punctuation inside a prompt value is content: different invoice numbers do not match', () => {
  const source = page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\nShow invoices for invoice number ZZT482-12.34.\n:::\n\n## Example prompts\n\n- “Show invoices for invoice number ZZT482-12-34.”\n`);
  assert.equal(findGaps(source, 'en-US').bottomOnly.length, 1);
  const same = page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\nShow invoices for invoice number ZZT482-12.34.\n:::\n\n## Example prompts\n\n- “Show invoices for invoice number ZZT482-12.34.”\n`);
  assert.equal(findGaps(same, 'en-US').bottomOnly.length, 0);
});

test('listing, user-scenarios and release-notes are exempt from the check; a guide is not', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'example-prompts-exempt-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  mkdirSync(join(cwd, 'docs/demo'), {recursive: true});
  mkdirSync(join(cwd, 'tools'), {recursive: true});
  writeFileSync(join(cwd, 'apps.ts'), "export const apps = [{id: 'demo'}]; export const crossAppInstances = [];");
  writeFileSync(join(cwd, 'tools/example-prompts-baseline.json'), '{}');
  const gap = page(`## Request approval\n\n${STEP}\n`);
  for (const name of ['listing.md', 'user-scenarios.md', 'release-notes.md']) writeFileSync(join(cwd, 'docs/demo', name), gap);
  const script = new URL('./check-example-prompts.mjs', import.meta.url).pathname;
  const env = {...process.env, EXAMPLE_PROMPTS_BASE_REF: 'none', GITHUB_ACTIONS: '', CI: ''};
  const exempt = spawnSync(process.execPath, [script, '--list'], {cwd, encoding: 'utf8', env});
  assert.equal(exempt.status, 0, exempt.stderr);
  assert.doesNotMatch(exempt.stdout, /listing\.md|user-scenarios\.md|release-notes\.md/);
  writeFileSync(join(cwd, 'docs/demo/guide.md'), gap);
  const control = spawnSync(process.execPath, [script, '--list'], {cwd, encoding: 'utf8', env});
  assert.match(control.stdout, /guide\.md/);
});

for (const locale of ['en-US', 'is-IS']) {
  const step = locale === 'en-US' ? STEP : '2. Segðu aðstoðarmanninum hvaða skjal þarf samþykki.';
  const callout = locale === 'en-US' ? TIP : ':::tip[Dæmi um fyrirmæli]\nSendu reikning W8A299-REQ til samþykktar.\n:::';
  for (const [name, other] of [
    ['an indented ATX heading', ' ## Other'],
    ['a setext level-two heading', 'Other\n-----'],
    ['a setext level-one heading', 'Other\n=====\n'],
  ]) {
    test(`${name} ends the previous step's section (${locale})`, () => {
      const source = page(`## First\n\n${step}\n\n${other}\n\n${callout}\n`);
      assert.equal(findGaps(source, locale).stepGaps.length, 1);
    });
  }
  test(`a list item followed by --- is not a heading (${locale})`, () => {
    const source = page(`## First\n\n${step}\n---\n\n${callout}\n`);
    assert.equal(findGaps(source, locale).stepGaps.length, 0);
  });
}

test('literal underscores and repeated dashes in a prompt value are kept', () => {
  const inline = (text) => page(`## Request approval\n\n${STEP}\n\n:::tip[Example prompt]\n${text}\n:::\n\n## Example prompts\n\n- “Show invoice ZZT482 12.”\n`);
  for (const text of ['Show invoice ZZT482_12.', 'Show invoice ZZT482--12.']) {
    assert.equal(findGaps(inline(text), 'en-US').bottomOnly.length, 1, text);
  }
  assert.equal(findGaps(inline('Show invoice ZZT482 12.'), 'en-US').bottomOnly.length, 0);
  // emphasis underscores are still stripped
  assert.equal(findGaps(inline('Show invoice _ZZT482_ 12.'), 'en-US').bottomOnly.length, 0);
});
