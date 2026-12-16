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

   :::tip[Example prompt]

   “Read a couple of rows from the GUIDE-STOCK stock table. Could there be more matching rows than you showed me? Tell me what I should do next.”

   :::

Large results may be returned as a temporary file reference. Have the assistant or integration retrieve it through the installed facilities. Do not treat that reference as a permanent archive. The optional Azure transport container is separate from temporary results held by Business Central.

Assistants can inspect source setup, test a connection, read metadata and run read-only queries. Changing the source's **Read only** setting does not give an assistant write access.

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

Next: administrators can review [Set up ODBC sources](setup.md); users can refine their question and repeat a small read.
