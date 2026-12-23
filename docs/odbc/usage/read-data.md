---
title: "Read data from a source"
sidebar_position: 2
---

This guide is for people using an assistant or integration to read external data. Start with a source your administrator has approved and an explicit question about the data you need.

## Make a bounded request

1. Ask which ODBC sources are available. Choose the source by its code and description; a listed source may still be blocked or incomplete.

   :::tip[Example prompt]

   “Which external databases can you read for me, and is any of them blocked?”

   :::

2. Test the chosen connection if its state is uncertain. Ask for the tables and columns before choosing what to read.

   :::tip[Example prompt]

   “Show me the tables and columns in the GUIDE-STOCK database before you read anything.”

   :::

3. Name the required columns and filter, and ask for a small number of rows. Use parameterized filters through the assistant or integration rather than concatenating user input into a query.

   :::tip[Example prompt]

   “Read the id column for the first two rows of the table in the GUIDE-STOCK database.”

   :::

4. Check column names, units and dates against the source's meaning. The returned data belongs to the external database; it is not automatically a Business Central record.

   :::tip[Example prompt]

   “Read two rows from the GUIDE-STOCK stock table, list the ids and tell me whether that is the full list.”

   :::

5. Check whether the result was truncated. A row limit can return only part of the matching data. Refine the filter or ask for another bounded read before drawing a conclusion.

## Small and large results {#small-and-large-results}

A small result comes back in the assistant's answer. A larger result, or one you ask to keep as a file, comes back as a temporary file reference held in Business Central instead.

1. Ask the assistant for the rows you need. For a small read, the rows appear directly in the answer.

   :::tip[Example prompt]

   “Read the id column for the first two rows of the table in the GUIDE-STOCK database.”

   :::

2. Ask the assistant to keep a larger result as a file when you want to hand it to a later step or review it as a whole. The answer then shows the file reference, not the rows.

   :::tip[Example prompt]

   “Read all the rows of the GUIDE-STOCK stock table and keep the result as a file. Tell me whether it was too large to keep.”

   :::

3. Ask the assistant to tell you whether the result was cut short. Your administrator sets an inline result limit and a row cap for each source. A result above the inline limit becomes a file reference; a result above the row cap is cut off, and the answer says so.

   :::tip[Example prompt]

   “Read a couple of rows from the GUIDE-STOCK stock table. Could there be more matching rows than you showed me? Tell me what I should do next.”

   :::

4. Ask the assistant to keep an exact text file when you need the data as JSON, XML or CSV text for another system. This works when the database itself builds that text, in a single column. The file then holds exactly the text the database built, Icelandic letters included, with nothing added or rearranged. Otherwise the result is kept as rows and columns.

   :::tip[Example prompt]

   “Have the GUIDE-STOCK database itself build one JSON text with the number and description of the first ten items, and keep that exact text as a JSON file. Tell me whether anything was cut off.”

   :::

   If the result is cut off, the file is still kept by default and the answer says that it was cut off. The file then holds only part of the text. If a partial file is of no use to you, ask for a complete result only: a cut-off result is then refused and nothing is stored.

Some results are too large even for a file. The assistant then reports that the result cannot be returned. Narrow the filter, choose fewer columns or split the request into smaller reads. The Local SQL Agent answers at most about 8 MiB per reply, whether the result comes back in the answer or as a file; this is the agent's limit, not a fixed number of rows. A larger result is refused as too large: ask for fewer rows, fewer or shorter columns, or read in pages. For the table list, narrow the name filter.

When you need all the rows, ask the assistant to read the result in pages by a key and keep it as one CSV file. The key is a column that is different in every row and never empty; a whole-number column is the safe choice. The query must sort the rows by that same column, lowest value first. With a whole-number key, Business Central checks the order, and a read in the wrong order is refused. With a text or GUID key it cannot check the order, and a wrong sort can leave rows out without an error. A read that is refused stores no file. The answer gives the number of pages and rows. The file may be at most 25 MB.

:::tip[Example prompt]

“Read all the rows of the GUIDE-STOCK stock table in pages by the id column, sorted by id from the lowest value, and keep them as one CSV file. Tell me how many rows you read and whether the order was checked.”

:::

- The pages are not a picture of one moment. If rows change during the read, totals and lines may disagree. For figures that must agree, ask for closed data only, such as a posted period.
- With a text or GUID key, the answer says that the order was not checked. Rows can then be missing even though the read finished. Make sure that the query sorts by the key, lowest value first, and compare the number of rows with a count in the source. Use a whole-number key if the table has one.
- A long read can take more time than the assistant waits. If no answer comes, treat the read as not done and ask again, or split it into smaller key ranges.
- For whole tables, history or more than 25 MB, use Origo Data Migration instead.

The file reference is temporary. Only the person who ran the read can use it, in the same company. It is used up when a later step consumes it, so it cannot be opened a second time, and an unused reference is removed by the regular clean-up of temporary files in Business Central. Ask for the data again if you need it later. Do not treat the reference as an archive. The optional Azure transport container is separate from temporary results held by Business Central.

Assistants can inspect source setup, test a connection, read metadata and run read-only queries. Changing the source's **Read only** setting does not give an assistant write access.

## Text in old NAV and Business Central fields {#text-in-old-nav-and-business-central-fields}

When the source is a NAV or Business Central database, notes and other text are often stored in BLOB fields, a field type that holds raw bytes rather than readable text.

1. Ask the assistant to read the notes or text columns you need. For a NAV or Business Central source they come back as readable text automatically, Icelandic letters included.

   :::tip[Example prompt]

   “Read the item numbers and notes for the first five items from the NAV demo database. Show the notes as readable text.”

   :::

2. Ask the assistant for the raw value instead if you want to see the stored data without conversion.

   :::tip[Example prompt]

   “Read the notes of the first item in the NAV demo database again, but show me the raw stored value instead.”

   :::

3. Tell the assistant which columns hold text, and in which text format, when automatic detection does not apply, for example when Icelandic letters come back wrong.

   :::tip[Example prompt]

   “Read the notes for the first item in the NAV demo database as Windows text, preserving Icelandic letters.”

   :::

For other databases nothing is converted, even when you ask for it: a BLOB column comes back as stored. Only binary columns are converted; ordinary text columns come back as they are in every database.

## When a result contains too much text

You may see: “The query result has too much text to check for stored secrets within the time limit.” Bifröst refuses the whole result when the safety check cannot finish in time. Nothing from that result is returned or stored. Images and other binary values of normal size are not affected.

Make the request smaller, then try again:

- Request fewer rows.
- Choose fewer columns.
- Leave out columns containing long text.
- Split the query into smaller parts by a key or date.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| Source unavailable | Confirm the source code and your permissions. Ask the administrator whether it is blocked. |
| Setup validation fails | Open the [source card](/help/odbc/odbc-source/), fix the named missing setting and validate again. |
| Validation passes but connection fails | Check the running Windows service, relay access, network access, credentials and matching agent configuration. Local validation does not test these. |
| Driver or DSN cannot be found | Have the administrator check the installed driver and the System DSN available to the service identity. |
| Table or column is unavailable | Refresh metadata and check the source and database permissions. The service identity may have different access from an interactive user. |
| Query is refused | Request a single read-only query with supported parameters. Database permissions must also restrict writes. |
| Too many rows or a timeout | Narrow the filter, choose fewer columns and request fewer rows. Increasing a source setting cannot raise the agent's own limit. |
| Database kind is unknown | Check the connection result separately. An unrecognized database kind alone does not mean that the connection failed. |
| Previously detected information is stale | Test the connection again after a configuration change. Review the refreshed database information on the source card. |

Share the source code, time and safe error summary with your administrator. Keep passwords, connection strings, keys and query results containing personal data out of support requests.

Next: administrators can review [Set up ODBC sources](setup.md); users can refine their question and repeat a small read, or [use ODBC data in playbooks](use-in-playbooks.md).

## Example prompts

Type these to your assistant once ODBC is set up. Replace the source description with the one your administrator gave you.

- **Make a bounded request:** "Show me the tables and columns in the GUIDE-STOCK database before you read anything."
- **Make a bounded request (small read):** "Read the id column for the first two rows of the table in the GUIDE-STOCK database."
- **Small and large results (cut short):** "Read a couple of rows from the GUIDE-STOCK stock table. Could there be more matching rows than you showed me? Tell me what I should do next."
- **Small and large results (kept as a file):** "Read all the rows of the GUIDE-STOCK stock table and keep the result as a file. Tell me whether it was too large to keep."
- **Small and large results (exact text file):** "Have the GUIDE-STOCK database itself build one JSON text with the number and description of the first ten items, and keep that exact text as a JSON file. Tell me whether anything was cut off."
- **Text in old NAV and Business Central fields:** "Read the item numbers and notes for the first five items from the NAV demo database. Show the notes as readable text."
- **Text in old NAV and Business Central fields (raw value):** "Read the notes of the first item in the NAV demo database again, but show me the raw stored value instead."
- **Text in old NAV and Business Central fields (text format):** "Read the notes for the first item in the NAV demo database as Windows text, preserving Icelandic letters."
