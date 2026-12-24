/**
 * Rule (Gunnar, 13.12.2026; bifrost-support DOCUMENTATION-RULES.md, supersedes the 10.12.2026 bottom-list rule):
 * every step in a usage guide that tells the reader to ask the assistant ("Tell your assistant…",
 * "Ask the assistant…") is followed, inline, by an example prompt in a callout:
 *
 *   ## Request approval
 *   2. Tell your assistant which document needs approval and who should approve it.
 *
 *      :::tip[Example prompt]
 *      Send invoice W8A299-REQ to W8A299-A for approval by 15 January.
 *      :::
 *
 * The callout title is "Example prompt" (en-US) or "Dæmi um fyrirmæli" (is-IS). It must come after the step,
 * inside the step's section (before the next assistant step and before the next heading of the same or a
 * higher level), may be indented inside the list item, and must contain text. Two steps in a section need
 * two callouts. A bottom "Example prompts" section may stay as a recap, but every prompt in it must also
 * appear inline; a prompt that exists only at the bottom is a gap.
 */

/** A numbered step that tells the reader to make a request of the assistant. */
export const STEP_PATTERNS = {
  'en-US': /^\s*\d+[.)]\s+(?:\*\*)?(?:tell|ask|give)\s+(?:your|the)\s+assistant\b/i,
  'is-IS': /^\s*\d+[.)]\s+(?:\*\*)?(?:segðu|segið|biddu|biðjið|spyrðu|spyrjið|gefðu|gefið|láttu|látið)\s+aðstoð/i,
};

const HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
const SETEXT = /^ {0,3}(=+|-+)[ \t]*$/;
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

/** Inline callout titles: `:::tip[Example prompt]` (en-US), `:::tip[Dæmi um fyrirmæli]` (is-IS). */
export const CALLOUT_TITLES = {'en-US': 'example prompt', 'is-IS': 'dæmi um fyrirmæli'};
const CALLOUT_OPEN = /^\s*:::+\s*tip\s*\[([^\]]*)\]\s*$/i;
const CALLOUT_CLOSE = /^\s*:::+\s*$/;

/** Prompt text for comparison: no quotes, blockquote marks, emphasis or punctuation; lower case. */
export function promptKey(value) {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/(^|\s)>+/g, ' ')
    .replace(/[*`“”"'‘’„‟«»!?()[\]]/g, ' ')
    // . , : ; _ and dashes are content between letters or digits (invoice ZZT482-12.34, ZZT482_12, ZZT482--12): a whole run
    // between two letters/digits is kept as written; elsewhere (emphasis underscores, trailing full stop, dash bullets) it is punctuation
    .replace(/[.,:;_–—-]+/gu, (run, offset, whole) =>
      /[\p{L}\p{N}]/u.test(whole[offset - 1] ?? '') && /[\p{L}\p{N}]/u.test(whole[offset + run.length] ?? '') ? run : ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Reads one page. Returns
 *   steps:   [{heading, level, line, text, filled}]  assistant steps; `filled` when an inline callout covers it
 *   callouts:[{line, text}]                          inline example-prompt callouts that carry prompt text
 *   bottom:  [{label, text, line}]                   prompts (list items) under the bottom Example prompts section
 */
export function parseGuide(source, locale) {
  const pattern = STEP_PATTERNS[locale];
  if (!pattern) throw new Error(`Unknown locale ${locale}`);
  const lines = source.split(/\r?\n/);
  const steps = [];
  const callouts = [];
  const bottom = [];
  let heading = title(source);
  let level = 1;
  let inFence = false;
  let previous = null; // the previous line when it is plain paragraph text (a setext heading candidate)
  let promptsLevel = 0;
  let current = null;
  let open = null; // the step still waiting for its inline callout
  let callout = null; // {line, parts, matches} while inside a callout
  let inFrontMatter = lines[0] === '---';
  const finishCallout = () => {
    const text = callout.parts.join(' ').trim();
    if (callout.matches && hasPromptText(text)) {
      callouts.push({line: callout.line, text});
      if (open) {
        open.filled = true;
        open = null;
      }
    }
    callout = null;
  };
  lines.forEach((line, index) => {
    if (inFrontMatter) {
      if (index > 0 && line === '---') inFrontMatter = false;
      return;
    }
    if (callout) {
      if (CALLOUT_CLOSE.test(line)) finishCallout();
      else callout.parts.push(line);
      return;
    }
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    // ATX heading (up to three spaces of indent) or setext heading (paragraph line + === / --- underline)
    let h = line.match(HEADING);
    let headingLevel = h ? h[1].length : 0;
    let headingText = h ? (h[2] ?? '') : '';
    const underline = !h && previous !== null ? line.match(SETEXT) : null;
    if (underline) {
      h = [line];
      headingLevel = underline[1][0] === '=' ? 1 : 2;
      headingText = previous.trim();
    }
    previous = line.trim() && !h && !CALLOUT_OPEN.test(line) && !CALLOUT_CLOSE.test(line) && !listItemBounds(line) ? line : null;
    if (h) {
      current = null;
      if (open && headingLevel <= open.level) open = null;
      if (promptsLevel && headingLevel <= promptsLevel) promptsLevel = 0;
      if (isExamplePromptsHeading(headingText)) {
        promptsLevel = headingLevel;
      } else if (!promptsLevel) {
        heading = plainText(headingText);
        level = headingLevel;
      }
      return;
    }
    if (promptsLevel) {
      const bounds = listItemBounds(line);
      if (bounds && !(current && bounds.markerColumn >= current.contentColumn)) {
        // Every list item is a prompt; an optional bold label ("**Request approval:**") is not part of its text.
        const rest = line.slice(bounds.contentColumn > line.length ? line.length : line.search(/\S/)).replace(/^(?:[-*+]|\d{1,9}[.)])\s*/, '');
        const label = rest.match(/^\*\*(.+?)\*\*(.*)$/);
        current = {
          label: label ? plainText(label[1].replace(/:\s*$/, '')) : '',
          body: label ? label[2] : rest,
          line: index + 1,
          contentColumn: bounds.contentColumn,
          pendingBlank: false,
        };
        bottom.push(current);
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
    const opening = line.match(CALLOUT_OPEN);
    if (opening) {
      callout = {line: index + 1, parts: [], matches: opening[1].trim().toLowerCase() === CALLOUT_TITLES[locale]};
      return;
    }
    if (pattern.test(line)) {
      // The next assistant step ends the previous step's reach.
      open = {heading, level, line: index + 1, text: line.trim(), filled: false};
      steps.push(open);
    }
  });
  if (callout) finishCallout();
  // An entry is a prompt only when text follows its label inside that item.
  return {
    steps,
    callouts,
    bottom: bottom
      .filter((entry) => hasPromptText(entry.body))
      .map((entry) => ({label: entry.label, text: entry.body.trim(), line: entry.line})),
  };
}

/**
 * The gaps of one page:
 *   stepGaps:   [{heading, missing, lines}]  assistant steps without an inline callout, per section
 *   bottomOnly: [{label, text, line}]        bottom Example prompts entries that no inline callout repeats
 */
export function findGaps(source, locale) {
  const {steps, callouts, bottom} = parseGuide(source, locale);
  const bySection = new Map();
  for (const step of steps.filter((entry) => !entry.filled)) {
    const entry = bySection.get(step.heading) ?? {heading: step.heading, missing: 0, lines: []};
    entry.missing += 1;
    entry.lines.push(step.line);
    bySection.set(step.heading, entry);
  }
  const inline = callouts.map((entry) => promptKey(entry.text));
  const bottomOnly = bottom.filter((entry) => {
    const key = promptKey(entry.text);
    return !key || !inline.includes(key);
  });
  return {stepGaps: [...bySection.values()], bottomOnly};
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
