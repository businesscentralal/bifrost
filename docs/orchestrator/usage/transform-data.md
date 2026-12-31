---
title: "Transform data in a playbook"
sidebar_position: 14
description: "Prepare data between the steps of a playbook with a Transform step: calculate, add up a list, look up values, work with dates and text, read the answer of a language model, read, write and convert XML, format numbers and dates, and fill in missing values. With worked examples."
---

This guide is for the person who builds a playbook, or asks an assistant to build it, and needs to
change data between two steps: work out an amount, find a number in a text, or lay out a date for a
letter. Afterwards you can set up a **Transform** step, read its result in a later step, and know what
stops a run.

All examples use invented data. They are patterns for your own playbooks and are not delivered with the
app. The complete list of operations is in the help:
[Operations](/help/orchestrator/playbook-card/#operations).

## What a Transform step is for {#what-it-is-for}

```mermaid
flowchart LR
  R["Read: a step gets records, a file or an answer"] --> T["Transform: prepare the values"] --> C["Check: is the result as expected?"] --> A["Act: create, post or send"]
  C -. "no" .-> S["Stop, or take another path"]
```

A **Transform** step takes values the run already has and makes new values from them. It calls no
operation. It reads nothing from Business Central and writes nothing to it: put a step that reads before
it, and a step that acts after it.

Use it for arithmetic, dates and text with a fixed rule. A language model can judge and write, but it
should not calculate. See
[Playbooks in daily use: examples](./playbooks-in-daily-use.md#the-pattern-they-share).

## Set up a Transform step {#set-up-a-transform-step}

1. Open the playbook on the **Bifrost Playbook** card.
2. In **Steps**, add a step and choose **Transform** in **Step Kind**. **Message Type** stays empty. Set
   **Next Step No. (Success)** to the step that follows; 0 ends the playbook.
3. Give the step its input. Select the step, choose **Edit** in the **Request Template** FactBox and
   write the values the step works with. A value that starts with `@` is read from the run: for example
   `{"amount":"@10.amount"}` gives the step the amount that step 10 kept.
4. In **Transform Fields**, add one line for each value you want in the result:
   - **Target Path** is the name of the new value.
   - **Source Path** is where the value is read: a name in the step's input, or an **@ path** to a value
     the run has collected.
   - **Operation** is what is done with it, and **Argument 1** to **Argument 3** depend on the
     operation.
5. To build on an earlier line of the same step, read `@_row.` followed by its target path. One line
   does one operation, and the lines run in order.
6. Choose **Verify** on the card. It checks the lines without running anything.

To transform every entry of a list, set **Iterate Source Step No.** and **Iterate Array Path** on the
step. **Iterate Array Path** is the path to the list in the answer of that step, not the name it keeps;
for the result of a Transform step that repeats over a list it is `result`. The step then runs its lines
once for each entry, and each entry is the input. Turn on **Stop On Item Error** unless a failed entry
may be left out of the result.

### Use the result in a later step {#use-the-result}

- **A step that runs once.** A later step reads `@`, the step number, a dot and the name, for example
  `@20.total`. The step must keep the value for this. What a step keeps is set in **Result Log
  Paths** on the step: fill it in, or ask your assistant to keep the values you need. **Verify**
  reports a later step that reads a value the step does not keep.

  :::tip[Example prompt]

  “In the playbook GUIDE-CLAIM, make step 20 keep the values total and count for the later steps, then verify the playbook and tell me what it reports.”

  :::

- **A step that runs for each entry of a list.** All the results are returned as one list, and a later
  step reads it as `@`, the step number and `.result`, for example `@20.result`.
- **A condition on the step itself** reads the name directly. Set **Step Type** to **Check** and add a
  **Success** condition, for example `percent` **Greater Than** `10`. When the answer is no, the run
  continues with **Next Step No. (Failure)**; 0 ends the run. In a step that repeats over a list, the
  condition is judged for each entry. With **Stop On Item Error** off, an entry that answers no is left
  out of the result. With it on, the step stops at the first no, gives no result and continues with
  **Next Step No. (Failure)**.

## Examples {#examples}

Each example shows the input, the lines in **Transform Fields** and the result.

### Amounts: a percentage and rounding {#amounts}

Input: `amount` is 1999.5 and `discount` is 250.

| Target Path | Source Path | Operation | Argument 1 | Argument 2 | Result |
|---|---|---|---|---|---|
| `net` | `amount` | **Subtract** | `discount` | | 1749.5 |
| `vat` | `@_row.net` | **Multiply** | `0.24` | | 419.88 |
| `rounded` | `@_row.vat` | **Round** | `1` | | 420 |
| `scaled` | `discount` | **Multiply** | `100` | | 25000 |
| `percent` | `@_row.scaled` | **Divide** | `amount` | `0.01` | 12.5 |

- Write numbers with a dot for decimals: `0.24`, not `0,24`.
- For a percentage, multiply by 100 first and divide last. **Divide** always needs a precision in
  **Argument 2** and rounds once, so the percentage keeps its decimals.
- In **Subtract**, **Multiply** and **Divide**, **Argument 1** can be a number, a name in the input, or
  an **@ path**. In **Round** it is always a number.

### A list: add up, count and join {#lists}

Input: `lines` is a list of three invoice lines with `amount` 100, 250.5 and 49.5, and `extra` is a list
of one line.

| Target Path | Source Path | Operation | Argument 1 | Result |
|---|---|---|---|---|
| `total` | `lines` | **Sum** | `amount` | 400 |
| `count` | `lines` | **Count** | | 3 |
| `all` | `lines` | **Join Lists** | `extra` | One list of four lines |

An empty list gives 0 for **Sum** and **Count**. A list that is missing stops the step. To add up the
results of a step that ran for each entry of a list, give this step the input `{"lines":"@20.result"}`.

### Look up values from another table once {#look-up}

A line often needs a value from another table, such as the name of its unit. Reading the table once for
every line is slow. Read it once for all of them, in three steps:

| Step | What it does | Target Path | Source Path | Operation | Argument 1 | Argument 2 | Argument 3 |
|---|---|---|---|---|---|---|---|
| 20, **Transform** | Collects the unit codes of the lines in one filter, and keeps it as `codes` | `codes` | `@10.lines` | **Filter Text** | `unit` | | |
| 30, **Message** | Reads the units with the filter `@20.codes`, and keeps them as `units` | | | | | | |
| 40, **Transform**, for each line | Finds the unit of the line | `found` | `unit` | **Lookup** | `@30.units` | `code` | `name` |
| 40 | Uses a fallback when the unit is not in the list | `name` | `@_row.found` | **Default** | `Unknown` | | |

In this example step 10 has read the lines and keeps them as `lines`. Each line has the property
`unit`, and each entry of `units` has `code` and `name`.
Records read from a Business Central table have longer property paths: look at the answer of the reading
step in the step log, or ask your assistant.

- **Lookup** compares the exact text, including upper and lower case.
- Without the **Default** line, a unit that is not in the list stops the row. The **Default** line must
  read exactly the target of the **Lookup** line and write another target.
- **Filter Text** refuses an empty list, because an empty filter would select every record.

The rules and limits are in the help:
[Look up values from another table](/help/orchestrator/playbook-card/#look-up-values-from-another-table).

### Dates: last month and days between {#dates}

Input: `due` is `2026-12-01`. The run is on 28 December 2026.

| Target Path | Source Path | Operation | Argument 1 | Result |
|---|---|---|---|---|
| `first` | `@_sys.today` | **Calculate Date** | `-CM-1M` | `2026-11-01` |
| `last` | `@_sys.today` | **Calculate Date** | `-CM-1D` | `2026-11-30` |
| `late` | `due` | **Days Between** | `@_sys.today` | 27 |

- Dates are written as year, month and day: `2026-12-01`. **Calculate Date** and **Days Between** refuse
  a date with a time.
- A date formula uses capital letters, whatever the language of the user: D, WD, W, M, Q, Y and C.
- **Days Between** counts calendar days from the source date to the second date. It does not skip
  weekends or holidays.

### Text: trim, cut and replace {#text}

Use the simple operations first. Input: `ref` is `INV-2026-0042`, and `note` is `Paid in full` with a
space before and after it.

| Target Path | Source Path | Operation | Argument 1 | Argument 2 | Result |
|---|---|---|---|---|---|
| `clean` | `note` | **Trim** | | | `Paid in full` |
| `year` | `ref` | **Substring** | `5` | `4` | `2026` |
| `slashed` | `ref` | **Replace Text** | `-` | `/` | `INV/2026/0042` |

Every result is text, also when it looks like a number.

### Text: find an Icelandic vehicle registration number {#registration-number}

Use a pattern when the text you look for has a form and no fixed place. An ordinary Icelandic
registration number is two letters and three digits, such as AB123, or three letters and two digits,
such as ABC12. See
[the registration rules on Ísland.is](https://island.is/handbaekur/skraningareglur-oekutaekja/skraningarmerki-og-ploetugeymsla)
(in Icelandic). A private plate is free text and cannot be found with a pattern.

Input: `text` is `Tjón á bifreið AB-123 við Hafnargötu`.

| Target Path | Source Path | Operation | Argument 1 | Argument 2 | Result |
|---|---|---|---|---|---|
| `found` | `text` | **Regex Extract** | `\b[A-Z]{2}[ -]?[A-Z0-9][ -]?[0-9]{2}\b` | | `AB-123` |
| `plate` | `@_row.found` | **Default** | `NONE` | | `AB-123` |
| `number` | `@_row.plate` | **Regex Replace** | `[ -]` | | `AB123` |

With a text that holds no registration number, `plate` and `number` are both `NONE`. Set **Step Type**
to **Check** and add a **Success** condition, `number` **Not Equals** `NONE`. Set **Next Step No.
(Failure)** to the step that handles a text without a number; 0 ends the run.

- Without the **Default** line the run stops when the text holds no number. The **Default** line must
  read exactly the target of the **Regex Extract** line and write another target.
- Only the first match is returned. **Regex Extract All** gives every match as a list; see
  [Patterns](/help/orchestrator/playbook-card/#patterns).
- The letters must be capitals: `ab123` is not found.
- Other text can have the same form, for example `VW 201`. Look the number up in your data before you
  use it. If such text comes first, the registration number after it is not found.
- Do not change the text to upper case first. Ordinary words followed by a number would then match.

More on patterns is in the help: [Patterns](/help/orchestrator/playbook-card/#patterns).

### The answer of a language model as data {#model-answer}

A language model answers with text. When you ask it for JSON, **Parse JSON** turns the text into values
that a later step can read one by one. Input: `reply` is the text
`{"category":"travel","amount":12500}`.

| Target Path | Source Path | Operation | Result |
|---|---|---|---|
| `answer` | `reply` | **Parse JSON** | An object with `category` and `amount` |

A later step reads `@40.answer.category` when step 40 keeps `answer`. A code fence around the text is
removed. Text that is not a JSON object or list stops the step, so tell the model to answer with JSON
only. Check the values before a later step acts on them.

### XML in and out {#xml}

The run was started with a request whose `body` holds this XML:
`<order><no>1001</no><line qty="2"><item>0012</item></line></order>`.

| Step | Setting | Target Path | Source Path | Operation | Argument 1 |
|---|---|---|---|---|---|
| 10 | | `doc` | `@_initial.body` | **Parse XML** | `order.line` |
| 20 | For each entry of `doc.order.line` of step 10 | `item` | `item` | **Copy** | |
| 20 | | `qty` | `_attr.qty` | **Copy** | |
| 30 | Input `{"rows":{"Row":"@20.result"}}` | `xml` | `rows` | **Write XML** | `Reply` |

Step 30 gives `<Reply><Row><item>0012</item><qty>2</qty></Row></Reply>` in `xml`.

- **Argument 1** of **Parse XML** names the paths that are always lists. The same steps then work for an
  order with one line and for an order with three.
- Every value is read as text: `0012` stays `0012`.
- Attributes are in `_attr`.

See [Read and write XML](/help/orchestrator/playbook-card/#read-and-write-xml) in the help.

### XML to a text file or another format {#xslt}

**Transform XML** converts XML with an XSLT 1.0 stylesheet. Use it when the receiver needs a text file, HTML or
XML with another layout. The result is always text.

In this example an order becomes a text file with two lines. The run was started with a request whose `xml`
holds the order:

```xml
<Order><Line item="A-1" qty="2"/><Line item="B-2" qty="5"/></Order>
```

1. In **Transform Fields**, add one line:

   | Target Path | Source Path | Operation | Argument 1 |
   |---|---|---|---|
   | `file` | `@_initial.xml` | **Transform XML** | |

2. Select the line and choose **Edit Stylesheet**. Paste the stylesheet and choose **OK**. To read it from a
   file, choose **Import Stylesheet** instead. **Export Stylesheet** saves it as a file.

   ```xml
   <xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
     <xsl:output method="text"/>
     <xsl:template match="/Order">
       <xsl:for-each select="Line"><xsl:value-of select="concat(@item,';',@qty,'&#13;&#10;')"/></xsl:for-each>
     </xsl:template>
   </xsl:stylesheet>
   ```

3. Choose **Verify** on the card. It also checks the stylesheet.

![Transform Fields with one Transform XML line and the stylesheet actions](/img/guides/en-us/orchestrator-transform-xml-fields.png)

![Edit Stylesheet with the first lines of the example stylesheet](/img/guides/en-us/orchestrator-transform-xml-stylesheet.png)

The result in `file` is two lines:

```text
A-1;2
B-2;5
```

The stylesheet can come from three places:

- **The line itself**, as in the example. **Argument 1** is then empty.
- **A file in temporary storage.** An earlier step puts the file there and keeps its identifier, and
  **Argument 1** is the **@ path** to that identifier. Only the user who put the file there can read it, and it is
  deleted later. A scheduled playbook should therefore put the file there in the same run or read the stylesheet
  from a table.
- **A value from an earlier step**, for example a field in a table or a note in company memory. **Argument 1** is
  the **@ path** to the value.

The help that is installed with the app names the operations that fetch a stylesheet. Ask your assistant to
look it up.

:::warning

A stylesheet that starts itself without end would stop the Business Central service for everyone. The app
therefore refuses a stylesheet unless it can see that it ends, and it refuses parts of XSLT and stylesheets
that are too large. A stylesheet that passes can still use much time and memory, and nobody can prove that every
stylesheet that stops the service is refused. Use only stylesheets from people you trust, and test them in a
sandbox first.

:::

What is refused and the limits are in the help:
[Convert XML with a stylesheet](/help/orchestrator/playbook-card/#convert-xml-with-a-stylesheet).

### Numbers and dates for a letter or an e-mail {#format}

| Source value | Operation | Argument 1 | Argument 2 | Result |
|---|---|---|---|---|
| 1234567.5 | **Format Number** | `#,##0.00` | `is-IS` | `1.234.567,50` |
| 1234567.5 | **Format Number** | `#,##0.00` | | `1,234,567.50` |
| `2026-02-28` | **Format Date** | `dd.MM.yyyy` | | `28.02.2026` |
| `2026-02-28` | **Format Date** | `MMMM` | `is-IS` | `febrúar` |

**Argument 1** is a .NET format and **Argument 2** a .NET culture name, which you can pick from the
lookup. The text is the same for every user, whatever their language and region. Format a value last:
the result is text, so do not calculate with it.

### A default for a missing value {#default}

Input: `price` is 500, and `qty` is missing.

| Target Path | Source Path | Operation | Argument 1 | Result |
|---|---|---|---|---|
| `quantity` | `qty` | **Default** | `1` | 1 |
| `total` | `@_row.quantity` | **Multiply** | `price` | 500 |

**Default** uses the fallback when the source is missing, null or an empty text. It keeps a zero. Put it
before the line that calculates, and read its result with `@_row.`.

If the value comes from an earlier step and may be missing, write its **@ path** in **Source Path** of
the **Default** line, for example `@10.qty`. A missing value that is read in the **Request Template**
stops the step before the lines run.

## What stops a run {#what-stops-a-run}

A line that cannot give a result stops the step. Most messages name the step, the target path and the
row. The step log shows which step and entry failed.

| What happens | What to do |
|---|---|
| A value is missing | Put a **Default** line first |
| A value is not a number where a number is needed | Correct it in the earlier step, or clean the text first. Write decimals with a dot |
| A divisor is zero | Check the divisor in an earlier **Check** step |
| **Regex Extract** or **Lookup** finds nothing | Add a later **Default** line that reads its target |
| The text given to **Parse JSON** or **Parse XML** is not valid | Check what the earlier step returned in the step log |
| **Transform XML** refuses the stylesheet or the XML | Read the reason in the message and correct the stylesheet or the XML. See [Convert XML with a stylesheet](/help/orchestrator/playbook-card/#convert-xml-with-a-stylesheet) |
| **Filter Text** gets an empty list | Skip both the **Filter Text** step and the reading step when there are no lines: give each a **Start** condition, for example `10.lines` **Exists** |
| **Calculate Date** or **Days Between** gets a date with a time, or a text that is not a date | Send the date as year, month and day |
| A pattern takes more than one second | Simplify the pattern |
| **Regex Extract All** finds more than 10,000 values | Use a pattern that matches less |

A step that runs for each entry of a list stops at the first failed entry when **Stop On Item Error** is
on. When it is off, the run continues and the failed entries are left out of the result, so a later sum
covers only the entries that succeeded. The run still ends as failed, and the failed entries are in the
step log.

**Verify** finds these before a run: a step without lines, a target that is empty or overlaps another, a
source that is not in the input of a step that runs once, a reference to an earlier line that does not exist, a missing
or invalid argument, a format or culture that cannot be used, a stylesheet on the line that is missing or refused, and a later step that reads a value the
step does not keep. In a step that repeats over a list, Verify usually cannot check the names in the
entries. Verify cannot know what the data will hold, so it does not find a missing value or a text
without a match.

## With an assistant {#with-an-assistant}

An assistant that is connected to Bifröst can build the step for you. Say what goes in and what should
come out, and ask it to verify before anything runs.

:::tip[Example prompt]

“In the playbook GUIDE-CLAIM, add a Transform step after step 10 that finds an Icelandic vehicle registration number in the description of the claim. When there is none, the playbook should take the failure path. Verify the playbook and show me the lines before anything runs.”

:::

:::tip[Example prompt]

“Run the playbook GUIDE-CLAIM for claim GUIDE-0001 and show me what the Transform step received and what it returned.”

:::

## Next steps {#next-steps}

- [Operations](/help/orchestrator/playbook-card/#operations): every operation and its arguments
- [What a playbook needs to work](./what-a-playbook-needs.md)
- [Build and run playbooks](./playbooks.md)
- [Reports by e-mail with a playbook: examples](./reports-by-email.md)
