---
id: playbook-card
title: "Bifrost Playbook"
sidebar_label: "Bifrost Playbook"
sidebar_position: 6
---

Use the **Bifrost Playbook** card to define a playbook: a routine of steps that call Bifröst
operations in Business Central or transform data locally, where the result of one step can feed the next. On the card you set the
steps, the conditions that gate and branch them and the request the first step receives, run the
playbook, and schedule it. The card also shows how each step did in the most recent run.

Open it from [Bifrost Playbooks](/help/orchestrator/playbooks/).

## General

| Field | Description |
| --- | --- |
| **Code** | The unique code of the playbook. |
| **Description** | What the playbook does. |

## Steps

The **Steps** part lists the steps in the order they run. Choose **Message** in **Step Kind** to call
an operation (the **Message Type** column), or **Transform** to prepare data locally. For each step,
choose whether it repeats for every element of an array from an earlier step, what counts as a check rather than an action, and which step comes next on success and on
failure. Steps that repeat over an array are indented, and disabled steps are dimmed. The **Last Run**
column shows how each step did in the most recent run: ✓ completed, ✗ failed, – skipped, · not run.

See [Playbook Steps](/help/orchestrator/playbook-steps/) for every column.

## Step Conditions

The **Step Conditions** part shows the conditions of the step selected in **Steps**. A **Start**
condition decides whether the step runs, a **Success** condition picks the next step, and an **Error**
condition fails the run without changing the path. All conditions in a group must be true; one true
group is enough.

See [Step Conditions](/help/orchestrator/playbook-conditions/) for every column.

## Transform Fields

The **Transform Fields** part shows the mappings for the step selected in **Steps**. Use it with a
**Transform** step to prepare the data a later step needs. Each mapping puts a value at a target path
in a new JSON object. It changes the playbook's data, without changing Business Central records.

| Field | Description |
| --- | --- |
| **Target Path** | Where to put the value in the result. Use dots to separate nested fields, and give each mapping a distinct target. |
| **Source Path** | Where to read the value in the step's input, or an **@ path** to a value the run has already collected. Not needed for **Constant**. |
| **Operation** | What is done with the value. See [Operations](#operations). |
| **Argument 1** | Depends on the operation: the text, the second value, the precision, the property to add up, the fallback, the second list, the format, the date formula, the second date, the start position, the pattern, the list to search, the property to read, the paths that are always lists, the name of the outer element or the path to a stylesheet. |
| **Argument 2** | Depends on the operation: the replacement text, the rounding direction, the precision of **Divide**, a third list, the culture, the length, the group or groups of a pattern, the property to match or `RemovePrefixes`. |
| **Argument 3** | Used by three operations: the rounding direction of **Divide**, the property that **Lookup** returns, and `KeepDuplicates` for **Regex Extract All**. |

To use the result of an earlier mapping in the same step, read `@_row.` followed by its target path.

Add at least one mapping. Edit the step's input in the [Playbook Template Editor](/help/orchestrator/playbook-template-editor/),
then use the result in a later step as you would an operation's answer.

### Operations

| Operation | What it does | Argument 1 | Argument 2 |
| --- | --- | --- | --- |
| **Copy** | Keeps the value and its type. | | |
| **Constant** | Writes **Argument 1** as text. | The text. | |
| **Negate** | Changes the sign of a number. Text that is not a number is left unchanged. | | |
| **Replace Text** | Replaces every match. Upper and lower case must match. | The text to find. It must not be empty. | The replacement text. |
| **Parse JSON** | Turns text that holds JSON, for example the answer of a language model, into an object or a list that a later step can use. Text that is not a JSON object or list stops the step. | | |
| **Add**, **Subtract**, **Multiply** | Calculates with the source number and a second value. | The second value: a number such as `0.5`, a path in the input or an **@ path**. | |
| **Divide** | Divides the source number by a second value and rounds the result once. A zero divisor stops the row. | The second value, as for **Add**. | The precision, above zero, for example `0.00001`. It is required. |
| **Min**, **Max** | Gives the smaller or the larger of two numbers. | The second value, as for **Add**. | |
| **Absolute** | Gives the number without its sign. | | |
| **Round** | Rounds the number. | The precision, above zero, for example `0.01`. | `=` to the nearest (when empty), `>` up or `<` down. |
| **Sum** | Adds up one property of every entry in a list. An empty list gives 0. | The property to add up. | |
| **Count** | Counts the entries in a list. An empty list gives 0. | | |
| **Default** | Uses a fallback when the source is missing, null or empty text. | The fallback: text, or an **@ path**, which keeps its type. | |
| **Join Lists** | Joins two or three lists in the order given. Duplicates are kept. | The second list. | A third list, if any. |
| **Calculate Date** | Moves a date. The result is a date. | A date formula such as `-7D` or `CM+10D`, or an **@ path** to one. | |
| **Days Between** | Counts the calendar days from the source date to a second date. The number is negative when the second date is earlier. | The second date: a date such as `2026-12-23`, a path in the input or an **@ path**. | |
| **Trim** | Removes white space at the start and end, also tabs, line breaks and non-breaking spaces. | | |
| **Upper Case**, **Lower Case** | Writes the text in upper or lower case, whatever the language of the user. | | |
| **Substring** | Cuts out a part of the text. A start after the end gives an empty text. | The start position, from 1. | The length. Empty means the rest of the text. |
| **Regex Replace** | Replaces every match of a pattern. Without a match the text is unchanged. | The pattern. | The replacement, which can use `$1` or `${name}`. Empty removes the match. |
| **Regex Extract** | Gives the first match of a pattern, or one group of it. Without a match the row stops, see below. | The pattern. | The number or name of a group. Empty means the whole match. |
| **Regex Extract All** | Gives every match of a pattern as a list, in the order of the text and each value once. Each entry is an object with the property `value`. `KeepDuplicates` in **Argument 3** keeps repeated values. Without a match the list is empty. | The pattern. | The numbers or names of groups, separated by commas. Their texts are joined into one value. Empty means the whole match. |
| **Regex Is Match** | Tells whether a pattern matches, as true or false. | The pattern. | |
| **Lookup** | Finds the value in a list from an earlier step and gives one property of the matching entry. **Argument 3** names the property to return. See [Look up values from another table](#look-up-values-from-another-table). | The list to search, for example `@30.units`. | The property to match. |
| **Filter Text** | Turns one property of every entry in a list into a Business Central filter that selects the records with those values. | The property to read from each entry. | |
| **Parse XML** | Reads XML text into an object that a later step can use. See [Read and write XML](#read-and-write-xml). | The paths that are always lists, separated by commas. Can be empty. | Empty, or `RemovePrefixes`. |
| **Write XML** | Writes an object or a value as XML text. | The name of the outer element. | |
| **Transform XML** | Converts XML with an XSLT 1.0 stylesheet into text, HTML or other XML. See [Convert XML with a stylesheet](#convert-xml-with-a-stylesheet). | Empty for the stylesheet on the row, or an **@ path** to a stylesheet from an earlier step. | Must be empty. |
| **Format Number**, **Format Date** | Writes a number or a date as text. | A .NET format string such as `0.00` or `dd.MM.yyyy`, not a Business Central format such as `<Day,2>.<Month,2>.<Year4>`. | A .NET culture name such as `is-IS`, picked from the lookup, or an **@ path** to a culture name or a language code. Empty gives neutral text. |

In a calculation, write numbers with a dot for decimals: `0.5`, not `0,5`. A value that is missing or is not a number
stops the row, and the message names the step, the target path and the row. Put a **Default** mapping first when a
value may be missing, and read its result with `@_row.`. One mapping does one operation.

**Divide** also uses **Argument 3**, the rounding direction: `=` to the nearest (when empty), `>` up or `<` down. For
a percentage, multiply by 100 first and divide last. Only the last operation then rounds.

Dates are written as `YYYY-MM-DD`, for example `2026-12-23`. **Calculate Date** and **Days Between** refuse a date with
a time, because its day depends on the time zone. This differs from **Format Date**, which accepts a date with a time
and writes it in UTC. Use `@_sys.today` for today. For seven days back, set **Source Path** to `@_sys.today` and
**Argument 1** to `-7D`.

A date formula uses the capital letters D (day), WD (weekday), W (week), M (month), Q (quarter), Y (year) and
C (current), whatever the language of the user. **Days Between** counts calendar days and does not skip weekends or
holidays. Holidays are handled by Bifröst Iceland; the help that is installed with the app names the operations to
use.

Power, root, logarithm, trigonometry and formulas written as text are not included.

A formatted text is the same for every user, whatever their language and region. A date with time is written
in UTC. **Verify** finds a format or culture that cannot be used.

The help that is installed with the app has a complete example that you can import and run. Ask your
assistant to look it up. The guide [Transform data in a playbook](/orchestrator/usage/transform-data/) has worked
examples.

#### Look up values from another table {#look-up-values-from-another-table}

Use **Filter Text** and **Lookup** together to read another table once instead of once for each line:

1. A **Transform** step with **Filter Text** collects the codes from the lines into one filter.
2. A **Message** step reads the records with that filter.
3. A **Transform** step that repeats for each line uses **Lookup** to take the value from those records.

**Lookup** compares the exact text, including upper and lower case. A value that is not in the list stops
the row, and the message names the step, the row and the value. To allow a missing value, add a later
**Default** mapping that reads `@_row.` followed by the target path of the lookup and writes another target.

**Filter Text** refuses an empty list, because an empty filter would select every record. It also refuses
a filter longer than 40,000 characters or 2,000 terms. Most values take two terms, so the limit is about
1,000 different values. The values must be text or codes, not numbers. Split a longer list over more steps.

#### Read and write XML {#read-and-write-xml}

**Parse XML** reads XML text, for example from a webhook, into an object with the outer element as its only
property. **Write XML** writes an object as XML text and puts the outer element named in **Argument 1** around
it. To write a parsed document back, point **Source Path** at the content of the outer element, for example
`@10.doc.Order` with `Order` in **Argument 1**. Nothing is fetched from a file or an address.

- **Parse XML** gives every value as text: `0012` stays `0012`.
- Attributes are in `_attr`, and the text of an element that has attributes is in `_text`.
- One element gives an object and two give a list. Name the paths that must always be lists in **Argument 1**,
  for example `Order.line,Order.tax`, so that a document with one line works like a document with three.
- Prefixes such as `cbc:` stay in the names. `RemovePrefixes` in **Argument 2** removes them.
- Text that is not valid XML, an empty text and a document type definition (DTD) are refused. The message does not quote
  the content.

#### Convert XML with a stylesheet {#convert-xml-with-a-stylesheet}

**Transform XML** converts XML with an XSLT 1.0 stylesheet into another XML format, a text file or HTML. The result is
always text. To use it as data, add a **Parse XML** mapping that reads `@_row.` followed by the target path. The guide has
[a complete example](/orchestrator/usage/transform-data/#xslt).

**Source Path** is the XML. **Argument 2** and **Argument 3** must be empty. The stylesheet comes from one of three places:

| The stylesheet is | Argument 1 |
| --- | --- |
| On the row itself. Use the actions below. | Empty. |
| A file in temporary storage. An earlier step keeps its identifier. | The **@ path** to the identifier. |
| A value from an earlier step, for example a field in a table or a note in company memory. | The **@ path** to the value. |

| Action on **Transform Fields** | What it does |
| --- | --- |
| **Edit Stylesheet** | Shows the stylesheet of the row so that you can change it. Clear the text to remove it. |
| **Import Stylesheet** | Reads the stylesheet from a file in UTF-8. A stylesheet that is already on the row is replaced. |
| **Export Stylesheet** | Saves the stylesheet of the row as a file. |

- Use either a stylesheet on the row or a path in **Argument 1**, not both. **Verify** reports a row that has both.
  Remove one of them.
- The XML, and a stylesheet from an earlier step, can be the identifier of a file in temporary storage, XML text or base64. The bytes must be UTF-8.
- **Transform XML** reads a file in temporary storage and does not remove it, so a repeating step can use it for every
  row. Only the user who
  put the file there can read it, and the retention policy deletes it later.
- The earlier step must keep the value: name it in **Result Log Paths** of that step.
- There are no parameters. Put values from the run in the XML first, with **Write XML**.
- White space in the XML is kept, also between the elements of indented XML. In the stylesheet, spaces and line breaks
  that stand alone between elements are not written; put them in `xsl:text`. Line breaks in text output are CR LF. Use **Replace Text** or **Regex Replace** afterwards if the receiver needs LF only.
- **Verify** checks a stylesheet on the row. For a stylesheet from an earlier step it checks only the path; the
  stylesheet itself is checked in each run.

**What is refused**

- **Endless stylesheets.** A stylesheet that starts itself without end would stop the Business Central service for
  everyone. A template may therefore start itself again, directly or through others, only on the way down: with
  `xsl:apply-templates` or `xsl:for-each` that select children or attributes, for example `Line`, `*`, `@*|node()` or
  `a/b[@x=1]`. A circle with `.`, `..`, `/`, `//`, another axis, a function or a variable in the selection, outside square brackets, is refused.
  So is a circle through a global variable, and a circle of `xsl:call-template` only. The message names the template. The
  check does not look at which elements a match fits, so it can refuse a stylesheet that would end.
- **Elements and functions.** `xsl:include`, `xsl:import`, `xsl:apply-imports`, `xsl:strip-space`, `xsl:message` that
  stops the run, extension elements, everything from `msxsl`, `document()`, every function with a prefix, a version other than 1.0, an output
  encoding other than UTF-8, and a document type definition (DTD).
- **Anything over these limits:**

| What | At most |
| --- | --- |
| The stylesheet | 250,000 characters |
| The XML | 1,000,000 characters and 60 nested levels |
| The result | 10,000,000 characters |
| One attribute with an expression | 250 characters, with `//` at most 8 times |
| `xsl:when` in one `xsl:choose` | 100 |
| Templates; every part of a match with a vertical bar between counts | 200 |
| Global variables, parameters and attribute sets together | 200 |
| Nested levels of elements in the stylesheet | 50 |
| Variables, parameters and passed parameters (`xsl:with-param`) in one template | 50 |
| A chain of templates for the same element | 9 |
| Calls from one template for the same element | 10,000 |

The limit on the result refuses a result that is already made; it cannot stop the stylesheet while it runs. Templates
that are too large together are refused too. A template that repeats for each level of the XML counts once for each
level. **Verify** does not know the XML, so a stylesheet can pass **Verify** and still be refused in a run with deep XML.

:::warning

A stylesheet that passes can still use much time and memory, for example with nested `xsl:for-each` over many
elements or variables that double a text. Nobody can prove that every stylesheet that stops the service is refused. Use
only stylesheets from people you trust, and test them in a sandbox first.

:::

#### Patterns {#patterns}

Use the simple operations first: **Trim**, **Substring** and **Replace Text**. Use a pattern when the text to find
has a form rather than a fixed value. A pattern is a .NET regular expression and is case sensitive; write `(?i)` first to
ignore case. It is always written in the mapping: a pattern that starts with `@` is refused, so that text from outside
never decides what is matched. Write `[@]` for a pattern that starts with the character @.

| What you want | Operation | Argument 1 | Argument 2 | Result |
| --- | --- | --- | --- | --- |
| Turn the date `05/20/26` inside a text around | **Regex Replace** | `\b(\d{2})/(\d{2})/(\d{2})\b` | `$2.$1.$3` | `20.05.26` |
| Get the invoice number from `Payment of invoice SR-10234` | **Regex Extract** | `SR-\d{5}` | | `SR-10234` |
| Get every invoice number from `Payment of invoices SR-10234 and SR-10240` | **Regex Extract All** | `SR-\d{5}` | | A list with `SR-10234` and `SR-10240` |
| Does this look like an invoice number? | **Regex Is Match** | `^SR-\d{5}$` | | true or false |

- To allow a text without a match, add a later **Default** that reads the target of the **Regex Extract**, for example
  `@_row.found`, and writes another target.
- **Regex Extract All** gives at most 10,000 values; a text that gives more stops the row. An empty match gives no value.
- To choose a path, set the step to **Check** and add a Success condition such as `valid` **Equals** `true`.
- A pattern that takes more than one second is stopped, and the row fails. Avoid repeats inside repeats, such as `(a+)+$`.
- Error messages name the step and the target, but never the text that was searched.

**Example: an Icelandic vehicle registration number in a free text.** An ordinary registration number is two letters and
three digits (AB123) or three letters and two digits (ABC12). The text is in `text` of the step's input.

| Target Path | Source Path | Operation | Argument 1 | Argument 2 |
| --- | --- | --- | --- | --- |
| `found` | `text` | **Regex Extract** | `\b[A-Z]{2}[ -]?[A-Z0-9][ -]?[0-9]{2}\b` | |
| `plate` | `@_row.found` | **Default** | `NONE` | |
| `number` | `@_row.plate` | **Regex Replace** | `[ -]` | |

`AB-123` and `AB 123` both give `AB123` in `number`, and a text without a registration number gives `NONE`. Only the first
match is returned, the letters must be capitals, and other text can have the same form, for example `VW 201`: look the
number up before you use it. If such text comes first, the registration number after it is not found. A private plate is free text and cannot be found with a pattern. See
[Transform data in a playbook](/orchestrator/usage/transform-data/#registration-number).

## Schedule

| Field | Description |
| --- | --- |
| **Scheduled** | Shows whether the playbook has an orchestrator entry that runs it on a schedule. |

## Initial Request

| Field | Description |
| --- | --- |
| **Initial Request JSON** | The JSON passed to the first step when a run is started without a request of its own, for example with **Run Now** or on a schedule. Edit it directly in the field. |

## Request templates

A **Message** step builds its request from the template shown in the **Request Template** FactBox.
For a **Transform** step, the same template supplies the input to its field mappings.
A template can use values the run has collected so far with an **@ path**:

- A reference to an earlier step can reuse a value from its answer, such as the customer number.
- Every run also provides today's date, the work date, the first day of this month, the company name
  and the identity of the user who runs it.
- When a JSON value is only an @ path, the value keeps its type (a number, an object or a list). When
  the @ path sits inside other text, the value is written into the text.

Edit a template in the [Playbook Template Editor](/help/orchestrator/playbook-template-editor/), which
**Edit** in the FactBox opens. See [Request Template](/help/orchestrator/playbook-step-template-fact-box/)
for the FactBox.

## FactBoxes

| FactBox | Description |
| --- | --- |
| **Request Template** | The request or transform input of the step selected in **Steps**, with actions to edit, download and upload it. |
| **Last Execution** | A summary of the most recent run: status, start, duration, counters and any error. See [Last Execution](/help/orchestrator/playbook-last-run-fact-box/). |
| **Chat via Bifrost** | Chat about the playbook open on this card. The chat uses that playbook as its context. The FactBox is hidden for a user without chat permission, and when no chat provider is configured. See [Chat via Bifrost](/help/foundation/bifrost-chat-fact-box/). |

## Actions

| Action | Description |
| --- | --- |
| **Verify** | Saves the open playbook record and checks the playbook without running it. A message shows each finding with what to do next, including saved rows whose step is missing, or says that no problems were found. See [Repair saved rows without a step](#orphaned-rows). |
| **Run Now** | Runs the playbook immediately, in the foreground, with the **Initial Request JSON**. When the run ends, a message gives its status and **Last Execution** is updated. |
| **Schedule** | Opens [Schedule Playbook](/help/orchestrator/schedule-playbook/), which creates an orchestrator entry that runs the playbook on a recurring schedule. Available only while the playbook is not scheduled. |
| **Orchestrator Entry** | Opens the playbook's [orchestrator entry](/help/orchestrator/scheduled-entry-card/), where you change the schedule, block it or run it once. Available only when the playbook is scheduled. |
| **Execution Log** | Opens the [Playbook Execution Log](/help/orchestrator/playbook-instances/) filtered to this playbook. |
| **Playbook Events** | Opens [Bifrost Playbook Events](/help/orchestrator/playbooks/#playbook-events) with only the lines of this playbook. A new line gets this playbook. |

## Tips

- A playbook runs as the user who runs it; a scheduled playbook, as the user its job queue entry
  runs as.
- Try a playbook with **Run Now** before you schedule it: with a case where there is work to do, one
  where there is none, and one with a bad input.
- The operations a step can call, and what each one needs, are listed in
  [Available Message Types](/help/foundation/bifrost-message-type-list/) on Bifrost Setup.

## Repair saved rows without a step {#orphaned-rows}

Save a step before adding its conditions or field transforms. Unsaved steps show empty child parts. Renumbering a saved step moves its conditions and transforms and updates references in this playbook; execution history stays unchanged.

Choose **Verify** to identify old conditions or field transforms whose step is missing. **Remove orphaned rows** asks for confirmation, then removes those rows for this playbook. Upgrade also cleans up old orphaned rows. This is different from deleting disabled steps, which still have a saved step.

If a new step number already has old saved rows, a notification offers **Attach them** or **Delete them**. Review the rows before deciding: attach them to reuse them with the new step, or delete them if they are no longer intended. Verify again after either choice.

![Confirmation before removing saved rows without a step](/img/guides/en-us/orchestrator-orphans-release.png)
