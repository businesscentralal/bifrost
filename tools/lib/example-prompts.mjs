/**
 * Rule (Gunnar, 10.12.2026; bifrost-support DOCUMENTATION-RULES.md): every step in a usage guide that
 * tells the reader to ask the assistant ("Tell your assistant…", "Ask the assistant…") has a matching
 * prompt under "Example prompts". The prompt's bold label names the step: it contains the heading of
 * the section the step is in, so a reader can match them.
 *
 *   ## Request approval
 *   2. Tell your assistant which document needs approval and who should approve it.
 *   …
 *   ## Example prompts
 *   - **Request approval:** “Send invoice W8A299-REQ to W8A299-A for approval by 15 January.”
 *
 * A section with two such steps needs two prompts whose labels contain its heading, for example
 * "Request approval (selected lines)". Same rule in is-IS, with the Icelandic heading in the label.
 */

/** A numbered step that tells the reader to make a request of the assistant. */
export const STEP_PATTERNS = {
  'en-US': /^\s*\d+[.)]\s+(?:\*\*)?(?:tell|ask|give)\s+(?:your|the)\s+assistant\b/i,
  'is-IS': /^\s*\d+[.)]\s+(?:\*\*)?(?:segðu|segið|biddu|biðjið|spyrðu|spyrjið|gefðu|gefið|láttu|látið)\s+aðstoð/i,
};

const HEADING = /^(#{2,6})\s+(.*?)\s*$/;
const ANCHOR = /\s*\{#([^}]+)\}\s*$/;

/** Plain heading text: no {#anchor}, no markdown emphasis, code or links. */
export function plainText(value) {
  return value
    .replace(ANCHOR, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

export function normalize(value) {
  return plainText(value)
    .toLowerCase()
    .replace(/[“”"'‘’.,:;!?()[\]–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isExamplePromptsHeading(text) {
  const anchor = text.match(ANCHOR)?.[1];
  if (anchor === 'example-prompts') return true;
  const plain = normalize(text);
  return plain === 'example prompts' || /^dæmi um (fyrirmæli|fyrirspurnir|beiðnir|kvaðningar)$/.test(plain);
}

function title(source) {
  const fm = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const value = fm?.[1].match(/^title:\s*["']?(.*?)["']?\s*$/m)?.[1];
  return value ?? '';
}

/**
 * Finds the steps and example prompts of one page.
 * Returns {steps: [{heading, line, text}], labels: [label]}.
 */
function hasPromptText(body) {
  return /[\p{L}\p{N}]/u.test(body.replace(/<[^>]*>/g, ''));
}

export function parseGuide(source, locale) {
  const pattern = STEP_PATTERNS[locale];
  if (!pattern) throw new Error(`Unknown locale ${locale}`);
  const lines = source.split(/\r?\n/);
  const steps = [];
  const labels = [];
  let heading = title(source);
  let inFence = false;
  let promptsLevel = 0;
  let current = null;
  let inFrontMatter = lines[0] === '---';
  lines.forEach((line, index) => {
    if (inFrontMatter) {
      if (index > 0 && line === '---') inFrontMatter = false;
      return;
    }
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const h = line.match(HEADING);
    if (h) {
      const level = h[1].length;
      current = null;
      if (promptsLevel && level <= promptsLevel) promptsLevel = 0;
      if (isExamplePromptsHeading(h[2])) {
        promptsLevel = level;
      } else if (!promptsLevel) {
        heading = plainText(h[2]);
      }
      return;
    }
    if (promptsLevel) {
      const label = line.match(/^\s*[-*+]\s+\*\*(.+?)\*\*(.*)$/);
      if (label) {
        current = {label: plainText(label[1].replace(/:\s*$/, '')), body: label[2]};
        labels.push(current);
      } else if (current) {
        current.body += ` ${line}`;
      }
      return;
    }
    if (pattern.test(line)) steps.push({heading, line: index + 1, text: line.trim()});
  });
  // A labelled entry is a prompt only when text follows the label (same
  // bullet, or its quoted/indented continuation); a bare label is not one.
  return {steps, labels: labels.filter((entry) => hasPromptText(entry.body)).map((entry) => entry.label)};
}

/**
 * The sections of a page whose assistant steps lack a matching prompt.
 * Returns [{heading, steps, prompts, lines}] with steps > prompts.
 */
export function findGaps(source, locale) {
  const {steps, labels} = parseGuide(source, locale);
  const bySection = new Map();
  for (const step of steps) {
    const entry = bySection.get(step.heading) ?? {heading: step.heading, steps: 0, lines: []};
    entry.steps += 1;
    entry.lines.push(step.line);
    bySection.set(step.heading, entry);
  }
  const gaps = [];
  for (const entry of bySection.values()) {
    const wanted = normalize(entry.heading);
    const prompts = labels.filter((label) => wanted && normalize(label).includes(wanted)).length;
    if (prompts < entry.steps) gaps.push({...entry, prompts});
  }
  return gaps;
}
