import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {baselineGrowthErrors, baselineGrowthViolations, findGaps, parseGuide} from './lib/example-prompts.mjs';
import {loadBaseBaseline, resolveBaselineBaseRef} from './check-example-prompts.mjs';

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

// These synchronous fixtures restore cwd and event variables even when an assertion fails.
function withGitFixture(env, check, {singleCommit = false} = {}) {
  const cwd = process.cwd();
  const dir = mkdtempSync(join(tmpdir(), 'example-prompts-'));
  const keys = ['EXAMPLE_PROMPTS_BASE_REF', 'GITHUB_BASE_REF', 'GITHUB_EVENT_NAME', 'GITHUB_REF_NAME'];
  const saved = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  const git = (...args) => execFileSync('git', [
    '-c', 'user.name=Example prompts test', '-c', 'user.email=example-prompts@example.invalid',
    '-c', 'commit.gpgsign=false', ...args,
  ], {cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  try {
    for (const key of keys) delete process.env[key];
    Object.assign(process.env, env);
    git('init', '-b', 'main');
    mkdirSync(join(dir, 'tools'));
    writeFileSync(join(dir, 'tools/example-prompts-baseline.json'), JSON.stringify(prior));
    git('add', '.');
    git('commit', '-m', 'Initial main baseline');
    if (!singleCommit) {
      git('update-ref', 'refs/remotes/origin/main', 'HEAD');
      git('switch', '-c', 'staging');
      writeFileSync(join(dir, 'tools/example-prompts-baseline.json'), '{}');
      git('commit', '-am', 'Smaller staging baseline');
      git('update-ref', 'refs/remotes/origin/staging', 'HEAD');
      git('switch', 'main');
      git('commit', '--allow-empty', '-m', 'Main deployment');
    }
    process.chdir(dir);
    check(git);
  } finally {
    process.chdir(cwd);
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
    rmSync(dir, {recursive: true, force: true});
  }
}

test('main pull_request uses origin/main despite a smaller origin/staging baseline', () => {
  withGitFixture({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: 'main'}, () => {
    assert.equal(resolveBaselineBaseRef(), 'origin/main');
    assert.deepEqual(loadBaseBaseline().baseline, prior);
  });
});

test('pull_request falls back to the named local base before a merge parent', () => {
  withGitFixture({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: 'main'}, (git) => {
    git('update-ref', '-d', 'refs/remotes/origin/main');
    assert.equal(resolveBaselineBaseRef(), 'main');
  });
});

test('pull_request falls back to the merge first parent, never staging', () => {
  withGitFixture({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: 'main'}, (git) => {
    git('switch', '-c', 'feature');
    git('commit', '--allow-empty', '-m', 'Feature commit');
    git('switch', 'main');
    git('merge', '--no-ff', 'feature', '-m', 'PR merge');
    git('switch', '--detach');
    git('branch', '-D', 'main');
    git('update-ref', '-d', 'refs/remotes/origin/main');
    assert.equal(resolveBaselineBaseRef(), 'HEAD^1');
    assert.deepEqual(loadBaseBaseline().baseline, prior);
  });
});

test('pull_request without a readable base or merge parent does not use staging', () => {
  withGitFixture({GITHUB_EVENT_NAME: 'pull_request', GITHUB_BASE_REF: 'missing'}, () => {
    assert.equal(resolveBaselineBaseRef(), null);
    assert.equal(loadBaseBaseline().status, 'unreadable');
  });
});

for (const event of ['push', 'workflow_dispatch']) {
  test(`${event} on main compares with HEAD^1, not origin/staging`, () => {
    withGitFixture({GITHUB_EVENT_NAME: event, GITHUB_REF_NAME: 'main'}, () => {
      assert.equal(resolveBaselineBaseRef(), 'HEAD^1');
      const base = loadBaseBaseline();
      assert.equal(base.status, 'ok');
      assert.deepEqual(base.baseline, prior);
      assert.deepEqual(baselineGrowthViolations(base, prior), []);
      const grown = Object.fromEntries(Object.entries(prior).map(([key, value]) => [key, value + 1]));
      const errors = baselineGrowthViolations(base, grown);
      assert.equal(errors.length, 2);
      assert.ok(errors.every((error) => /rose from 1 to 2/.test(error)));
    });
  });
}

test('single-commit main push has no comparison revision and remains unreadable', () => {
  withGitFixture({GITHUB_EVENT_NAME: 'push', GITHUB_REF_NAME: 'main'}, () => {
    assert.equal(resolveBaselineBaseRef(), null);
    assert.equal(loadBaseBaseline().status, 'unreadable');
    assert.equal(baselineGrowthViolations(loadBaseBaseline(), prior).length, 2);
  }, {singleCommit: true});
});

test('explicit override wins over deployment and pull_request discovery', () => {
  withGitFixture({EXAMPLE_PROMPTS_BASE_REF: 'origin/staging', GITHUB_EVENT_NAME: 'push', GITHUB_BASE_REF: 'main'}, () => {
    assert.equal(resolveBaselineBaseRef(), 'origin/staging');
    process.env.GITHUB_EVENT_NAME = 'pull_request';
    assert.equal(resolveBaselineBaseRef(), 'origin/staging');
  });
});

test('local runs retain remote staging then local staging discovery', () => {
  withGitFixture({}, (git) => {
    assert.equal(resolveBaselineBaseRef(), 'origin/staging');
    git('update-ref', '-d', 'refs/remotes/origin/staging');
    assert.equal(resolveBaselineBaseRef(), 'staging');
  });
});
