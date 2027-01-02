import assert from 'node:assert/strict';
import {test} from 'node:test';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {baselineErrors, countHits, findPublicNames, htmlReaderContent, sourceReaderContent} from './check-public-names.mjs';

const hits = text => findPublicNames(text).map(({kind, value}) => `${kind}:${value}`);
test('two-part and longer message names are forbidden in prose and code', () => {
  assert.deepEqual(hits('Customer.Get and `Sales.Order.Post`'), ['message type:Customer.Get', 'message type:Sales.Order.Post']);
  assert.deepEqual(hits('Read a customer and post the sales order.'), []);
});
test('only the two discovery names are allowed', () => {
  assert.deepEqual(hits('Help.MessageTypes.Get Help.Implementation.Get'), []);
  assert.deepEqual(hits('Help.Other.Get'), ['message type:Help.Other.Get']);
});
for (const text of ['Origo.Customer.Get', 'Microsoft.NAV.GetStatus', 'System.Customer.Get',
  'https://example.test/Customer.Get', 'https://Customer.Get.example.org', 'Customer.Get.example.org',
  'Example.com', 'Customer.Get.md', 'Report.Pdf', 'Customer.Get.json', '/Customer.Get', 'docs/Customer.Get', 'C:/docs/Customer.Get']) {
  test(`reference exclusion: ${text}`, () => assert.deepEqual(hits(text), []));
}
test('references do not hide a different name on the same line', () => {
  assert.deepEqual(hits('https://example.org/ Customer.Get and Report.pdf Sales.Post'), ['message type:Customer.Get', 'message type:Sales.Post']);
});
test('JSON keys, including nested keys and one-word fields, are parameters', () => {
  assert.deepEqual(hits('```json\n{"customerNo":"10000", "input": {"x": 1}}\n```'), ['parameter:customerNo', 'parameter:input', 'parameter:x']);
  assert.deepEqual(hits('```text\n{"customerNo": "10000"}\n```'), []);
});
test('YAML keys are parameters, values and non-code prose are not', () => {
  assert.deepEqual(hits('~~~yaml\ncustomerNo: "10000"\n~~~'), ['parameter:customerNo']);
  assert.deepEqual(hits('customerNo: 10000\nUse the customer number.'), []);
});
test('envelope keys are allowed in JSON, YAML, inline code and parameter tables', () => {
  for (const key of ['status', 'error', 'code', 'parameter']) {
    assert.deepEqual(hits(`\`\`\`json\n{"${key}": "x"}\n\`\`\`\n\`\`\`yaml\n${key}: x\n\`\`\`\n\`${key}\`\n| Parameter | Meaning |\n| --- | --- |\n| \`${key}\` | Reply |`), []);
  }
});
test('camelCase in inline code is a parameter; prose and queue actions are not', () => {
  assert.deepEqual(hits('Use `customerNo`.'), ['parameter:customerNo']);
  assert.deepEqual(hits('A customerNo in prose, `GetStatus`, `RetryTask`, `CancelTask`, `BIFROST SubPost ori`.'), []);
});
test('parameter columns are checked in either language and any position', () => {
  for (const header of ['Parameter', 'Færibreyta']) {
    assert.deepEqual(hits(`| Meaning | ${header} |\n| --- | --- |\n| Customer | \`customerNo\` |`), ['parameter:customerNo']);
  }
  assert.deepEqual(hits('| Field | Meaning |\n| --- | --- |\n| Customer number | Customer |'), []);
});
test('fences do not create inline-code parameter false positives', () => {
  assert.deepEqual(hits('```text\n`customerNo`\n```'), []);
});
test('rendered reader content joins highlighted names, code, keys and tables', () => {
  const html = '<script>Customer.Ignore</script><style>.Customer.Ignore{}</style><p><span>Customer.</span><b>Get</b></p>'
    + '<pre><code class="language-json"><span>{</span><span>&quot;customerNo&quot;</span><span>:</span> &quot;x&quot;}</code></pre>'
    + '<p><code><span>posting</span><span>Date</span></code></p>'
    + '<table><tr><th>Parameter</th><th>Meaning</th></tr><tr><td>x</td><td>Input</td></tr></table>';
  assert.deepEqual(hits(htmlReaderContent(html)), ['message type:Customer.Get', 'parameter:customerNo', 'parameter:postingDate', 'parameter:x']);
});
test('rendered assets, HTML attributes, script data and generic envelopes are not names', () => {
  const html = '<script type="application/json">{"type":"Customer.Get"}</script><a href="/Customer.Get">Customer</a>'
    + '<pre><code class="language-json">{&quot;status&quot;:&quot;OK&quot;}</code></pre>';
  assert.deepEqual(hits(htmlReaderContent(html)), []);
});
test('data values are reader content; data keys and implementation expressions are not', () => {
  assert.deepEqual(hits(sourceReaderContent('{"Customer.Get": "Read a customer"}', 'data.json')), []);
  assert.deepEqual(hits(sourceReaderContent('{"label": "Customer.Get"}', 'data.json')), ['message type:Customer.Get']);
  assert.deepEqual(hits(sourceReaderContent('const x: Preset.Options = {label: "Customer.Get"};', 'page.ts')), ['message type:Customer.Get']);
});
test('baseline requires exact remaining counts and permits only held app sources', () => {
  const key = 'docs/iceland/usage/payroll.md | parameter | employeeNo';
  assert.deepEqual(baselineErrors({[key]: 2}, {[key]: 2}, {[key]: 3}), []);
  assert.match(baselineErrors({[key]: 3}, {[key]: 2}).join(), /3 occurrence/);
  assert.match(baselineErrors({}, {[key]: 2}).join(), /stale baseline/);
  assert.match(baselineErrors({[key]: 2}, {[key]: 2}, {[key]: 1}).join(), /must not grow/);
  const live = 'docs/foundation/index.md | message type | Customer.Get';
  assert.match(baselineErrors({[live]: 1}, {[live]: 1}).join(), /only held-app/);
  assert.equal(countHits(findPublicNames('Customer.Get Customer.Get', 'doc.md'))['doc.md | message type | Customer.Get'], 2);
});

test('JSON/YAML values and prose keys outside examples do not become parameters', () => {
  assert.deepEqual(hits('```yaml\nstatus: https://example.org\n```'), []);
  assert.deepEqual(hits('```json\n{"status":"https://example.org", "error": "customerNo: unknown"}\n```'), []);
});
test('Unicode prose is not a substring camelCase identifier', () => {
  assert.deepEqual(hits('`MinnaðlagingMin`'), []);
});
test('rendered escaped characters survive code extraction', () => {
  const markdown = htmlReaderContent('<pre><code class="language-yaml">x: &quot;&lt;value&gt;&quot;</code></pre>');
  assert.ok(markdown.includes('x: "<value>"'));
  assert.deepEqual(hits(markdown), ['parameter:x']);
});
test('multiple occurrences count even on the same source line', () => {
  assert.deepEqual(countHits(findPublicNames('`customerNo` and `customerNo`', 'doc.md')), {'doc.md | parameter | customerNo': 2});
});

test('a sentence-final period does not hide a message name', () => {
  assert.deepEqual(hits('Use Customer.Get.'), ['message type:Customer.Get']);
});

test('frontmatter slugs and both locale/help route shapes are preserved', async () => {
  const {sourceRoute} = await import('./check-public-names.mjs');
  assert.equal(sourceRoute('docs/iceland/index.md'), 'en-us/iceland/index.html');
  assert.equal(sourceRoute('i18n/is-IS/docusaurus-plugin-content-docs-iceland/current/usage/payroll.md'), 'is-is/iceland/usage/payroll/index.html');
  assert.equal(sourceRoute('help/iceland/iceland-setup.md', '---\nslug: /setup\n---'), 'en-us/help/iceland/setup/index.html');
});
test('built held allowance stays bound to the exact locale, route and count', async t => {
  const {builtBaselineErrors} = await import('./check-public-names.mjs');
  const root = mkdtempSync(path.join(tmpdir(), 'public-names-'));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  mkdirSync(path.join(root, 'docs/iceland/usage'), {recursive: true});
  writeFileSync(path.join(root, 'docs/iceland/usage/payroll.md'), '---\ntitle: Payroll\n---\n');
  const baseline = {'docs/iceland/usage/payroll.md | parameter | yearEnd': 1};
  const hit = {file: 'en-us/iceland/usage/payroll/index.html', kind: 'parameter', value: 'yearEnd', line: 1};
  assert.deepEqual(builtBaselineErrors([hit], baseline, root), []);
  assert.match(builtBaselineErrors([hit, hit], baseline, root).join(), /2 rendered occurrence/);
  assert.match(builtBaselineErrors([{...hit, file: 'is-is/iceland/usage/payroll/index.html'}], baseline, root).join(), /0 held/);
});

test('generated accessible labels are reader content; asset URLs are not', () => {
  assert.deepEqual(hits(htmlReaderContent('<img src="/Customer.Ignore.png" alt="Customer.Get"><button aria-label="Sales.Post">Send</button>')),
    ['message type:Customer.Get', 'message type:Sales.Post']);
});

test('namespace exclusions apply to a prefix, never an inner name segment', () => {
  assert.deepEqual(hits('Customer.System.Get Customer.Origo.Get Customer.Microsoft.Get'),
    ['message type:Customer.System.Get', 'message type:Customer.Origo.Get', 'message type:Customer.Microsoft.Get']);
});

test('rendered named and numeric entities cannot hide an identifier', () => {
  assert.deepEqual(hits(htmlReaderContent('<p>Customer&period;Get Sales&#46;Post</p><p><code>customer&#78;o</code></p>')),
    ['message type:Customer.Get', 'message type:Sales.Post', 'parameter:customerNo']);
});

test('separate visual blocks and syntax-highlighted lines do not invent dotted names', () => {
  assert.deepEqual(hits(htmlReaderContent('<button>October.</button><button>Agent</button>')), []);
  assert.deepEqual(hits(htmlReaderContent('<pre><code class="language-text"><div class="token-line"><span>Azure Blob.</span><br></div><div class="token-line"><span>Administrator: set it up.</span><br></div></code></pre>')), []);
});

test('push events with an empty GITHUB_BASE_REF use the pushed branch as the baseline base', () => {
  const checkerUrl = new URL('./check-public-names.mjs', import.meta.url).href;
  const resolve = env => {
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `import {resolveBaselineBaseRef} from ${JSON.stringify(checkerUrl)}; console.log(JSON.stringify(resolveBaselineBaseRef()));`], {
      encoding: 'utf8',
      env: {...process.env, PUBLIC_NAMES_BASE_REF: '', GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: '', GITHUB_BASE_REF: '', GITHUB_REF_NAME: '', ...env},
    });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  for (const name of ['main', 'staging']) {
    assert.ok([`origin/${name}`, name].includes(resolve({GITHUB_EVENT_NAME: 'push', GITHUB_BASE_REF: '', GITHUB_REF_NAME: name})), `push to ${name}`);
  }
  assert.ok(['origin/staging', 'staging'].includes(resolve({GITHUB_BASE_REF: '', GITHUB_REF_NAME: ''})), 'empty env falls back to staging');
});

// The TableData.json example is a file format, with an exact allowance in each locale.
import {publicNameErrors, sourceRoute} from './check-public-names.mjs';
const tableDataFiles = ['docs/orchestrator/usage/table-data.md',
  'i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/table-data.md'];
const tableDataExample = '```json\n{"PaymentTerms":[{"RecordSystemId":"00000000-0000-0000-0000-000000000000",'
  + '"PrimaryKeyFields":{"Code":"GUIDE-30D"},"Fields":{"Description":"Guide example"}}]}\n```';

for (const built of [false, true]) {
  const mode = built ? 'rendered' : 'source';
  function auditExamples(t, change = text => text, otherPage = false) {
    const root = mkdtempSync(path.join(tmpdir(), 'table-data-public-names-'));
    t.after(() => rmSync(root, {recursive: true, force: true}));
    const allHits = tableDataFiles.flatMap(file => {
      mkdirSync(path.dirname(path.join(root, file)), {recursive: true});
      writeFileSync(path.join(root, file), tableDataExample);
      const target = otherPage ? file.replace('table-data.md', 'another-page.md') : file;
      const text = change(tableDataExample);
      const content = built ? htmlReaderContent('<pre><code class="language-json">'
        + text.split('\n').slice(1, -1).join('\n').replaceAll('"', '&quot;') + '</code></pre>') : text;
      return findPublicNames(content, built ? sourceRoute(target) : target);
    });
    return publicNameErrors(allHits, {}, {root, built});
  }
  test(`${mode}: exact TableData.json example allowed in English and Icelandic`, t => {
    assert.deepEqual(auditExamples(t), []);
  });
  test(`${mode}: exported-file keys on another page still fail`, t => {
    const errors = auditExamples(t, text => text, true);
    for (const file of tableDataFiles) {
      const target = file.replace('table-data.md', 'another-page.md');
      assert.ok(errors.some(error => error.startsWith(`${built ? sourceRoute(target) : target} | parameter | PaymentTerms:`)));
    }
  });
  test(`${mode}: a seventh key on the allowed page fails`, t => {
    assert.match(auditExamples(t, text => text.replace('"Fields":{', '"customerNo":"10000","Fields":{')).join(), /parameter \| customerNo:.*0/);
  });
  test(`${mode}: a repeated allowed key fails`, t => {
    assert.match(auditExamples(t, text => text.replace('"Fields":{', '"Code":"duplicate","Fields":{')).join(), /parameter \| Code: 2 occurrence\(s\), 1 exported-file/);
  });
  test(`${mode}: a missing allowed key is stale and fails`, t => {
    assert.match(auditExamples(t, text => text.replace('"Description":"Guide example"', '')).join(), /parameter \| Description: stale exported-file allowance/);
  });
  test(`${mode}: a message-type name in the allowed example still fails`, t => {
    assert.match(auditExamples(t, text => text.replace('Guide example', 'Customer.Get')).join(), /message type \| Customer.Get:.*0/);
    assert.match(auditExamples(t, text => text.replace('"Description":', '"Customer.Get":')).join(), /message type \| Customer.Get:.*0/);
  });
}
