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

/** Column of the first non-whitespace character. Tabs use CommonMark stops of 4. */
function contentIndent(line) {
  let col = 0;
  for (const ch of line) {
    if (ch === ' ') col += 1;
    else if (ch === '\t') col += 4 - (col % 4);
    else break;
  }
  return col;
}

function isThematicBreak(line) {
  const text = line.trim();
  return /^([-*_])(?:[ \t]*\1){2,}[ \t]*$/.test(text) || /^={3,}[ \t]*$/.test(text);
}

/**
 * CommonMark §5.2 content column of a list item: marker column + marker width +
 * the spaces after the marker (1–4). More than four spaces counts as one; the rest
 * is content. An empty item uses one space. A thematic break is not a list item.
 * @returns {{markerColumn: number, contentColumn: number} | null}
 */
function listItemBounds(line) {
  let i = 0;
  let col = 0;
  while (i < line.length && (line[i] === ' ' || line[i] === '\t')) {
    col += line[i] === ' ' ? 1 : 4 - (col % 4);
    i += 1;
  }
  const marker = line.slice(i).match(/^([-*+]|\d{1,9}[.)])/);
  if (!marker || isThematicBreak(line)) return null;
  const markerWidth = marker[1].length;
  let after = i + markerWidth;
  let spaces = 0;
  while (after < line.length && (line[after] === ' ' || line[after] === '\t')) {
    const add = line[after] === ' ' ? 1 : 4 - ((col + markerWidth + spaces) % 4);
    if (spaces + add > 4) break;
    spaces += add;
    after += 1;
  }
  if (spaces === 0 && after < line.length) return null;
  if (spaces === 0) spaces = 1;
  return {markerColumn: col, contentColumn: col + markerWidth + spaces};
}

/** A line that can continue the item's own paragraph (CommonMark lazy continuation). */
function isLazyParagraph(line) {
  const text = line.trimStart();
  if (text.startsWith('>')) return false;
  if (/^(?:```|~~~)/.test(text)) return false;
  if (isThematicBreak(line)) return false;
  return true;
}

/**
 * A following line belongs to the labelled item only when it is indented to at least
 * that item's content column, or it is a lazy continuation of the item's own paragraph.
 * A sibling marker below the content column, a blank line followed by text below that
 * column, or a heading ends the item (Architect ruling on PR #363, 10.12.2026).
 * Returns 'blank', 'keep' or 'stop'.
 */
function promptContinuation(line, item) {
  if (line.trim() === '') return 'blank';
  const bounds = listItemBounds(line);
  if (bounds && bounds.markerColumn < item.contentColumn) return 'stop';
  if (contentIndent(line) >= item.contentColumn) return 'keep';
  if (item.pendingBlank || !isLazyParagraph(line)) return 'stop';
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
        const bounds = listItemBounds(line);
        current = {
          label: plainText(label[2].replace(/:\s*$/, '')),
          body: label[3],
          contentColumn: bounds ? bounds.contentColumn : label[1].length + 2,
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
  // A labelled entry is a prompt only when text follows the label inside that
  // item (same bullet, a lazy paragraph, or a continuation indented to the
  // content column). A bare label is not one.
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
  // Each prompt satisfies at most one step. The most specific heading (longest) claims its
  // labels first, so a `Final review` prompt cannot also stand in for `Review`.
  const available = labels.map((label) => normalize(label));
  const sections = [...bySection.values()].sort((a, b) => normalize(b.heading).length - normalize(a.heading).length);
  const claimed = new Map();
  for (const entry of sections) {
    const wanted = normalize(entry.heading);
    let prompts = 0;
    for (let i = 0; i < available.length && prompts < entry.steps; i += 1) {
      if (available[i] !== null && wanted && available[i].includes(wanted)) {
        available[i] = null;
        prompts += 1;
      }
    }
    claimed.set(entry, prompts);
  }
  for (const entry of bySection.values()) {
    const prompts = claimed.get(entry);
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
