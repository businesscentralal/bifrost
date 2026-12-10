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

/**
 * A following line belongs to the labelled bullet only when it is inside that item's
 * quoted or indented block. A sibling list item, or a blank line then unindented text,
 * ends the item (Architect ruling on PR #363, 10.12.2026).
 * Returns 'blank', 'keep' or 'stop'.
 */
function promptContinuation(line, item) {
  if (line.trim() === '') return 'blank';
  const indent = line.match(/^[ \t]*/)[0].length;
  const isQuote = /^[ \t]*>/.test(line);
  const isList = /^[ \t]*(?:[-*+]|\d+[.)])\s+/.test(line);
  if (isList && indent <= item.indent) return 'stop';
  if (item.pendingBlank && indent === 0 && !isQuote) return 'stop';
  if (!isQuote && indent <= item.indent) return 'stop';
  return 'keep';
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
      const label = line.match(/^([ \t]*)[-*+]\s+\*\*(.+?)\*\*(.*)$/);
      if (label) {
        current = {
          label: plainText(label[2].replace(/:\s*$/, '')),
          body: label[3],
          indent: label[1].length,
          pendingBlank: false,
        };
        labels.push(current);
      } else if (current) {
        const decision = promptContinuation(line, current);
        if (decision === 'blank') current.pendingBlank = true;
        else if (decision === 'stop') current = null;
        else {
          current.pendingBlank = false;
          current.body += ` ${line}`;
        }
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

/**
 * The known-gap baseline only shrinks. An entry that is not on `base`, or an allowance
 * higher than `base`, is a gain. Removing an entry or lowering its allowance is allowed.
 * @param {Record<string, number>} base
 * @param {Record<string, number>} current
 * @returns {string[]}
 */
export function baselineGrowthErrors(base, current) {
  const errors = [];
  for (const [key, allowed] of Object.entries(current)) {
    if (!Object.prototype.hasOwnProperty.call(base, key)) {
      errors.push(`${key}: baseline gained an entry (allows ${allowed}). The known-gap baseline only shrinks.`);
    } else if (Number(allowed) > Number(base[key])) {
      errors.push(`${key}: baseline allowance rose from ${base[key]} to ${allowed}. The known-gap baseline only shrinks.`);
    }
  }
  return errors;
}

/**
 * Growth errors for one loaded base copy.
 * `ok` compares with that copy. `unreadable` compares with nothing (an empty copy), so a
 * missing git ref cannot pass silently. `absent` means the base commit is readable and the
 * file is not on it yet: that is the initial snapshot (no previous list to grow), not a gain.
 * @param {{status: string, baseline?: Record<string, number>}} load
 * @param {Record<string, number>} current
 * @returns {string[]}
 */
export function baselineGrowthViolations(load, current) {
  if (load.status === 'absent') return [];
  return baselineGrowthErrors(load.baseline ?? {}, current);
}
