---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst ODBC published on Microsoft AppSource."
---

# Bifröst ODBC release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst ODBC published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.0 — 23 December 2026

This is the first release of Bifröst ODBC.

### Added

- A query result with too much text for the safety check is refused in full; nothing from it is returned or stored, and you can retry with fewer rows or columns, omit long text columns, or split the query by a key or date.
- Your AI assistant or integration can read an approved external database alongside Business Central: list the sources you have set up, test a connection, look at tables and columns, and read a limited set of rows.
- Reading is read-only. Every request asks the database for read-only access, a query that would change data is refused before it is sent, and each read stops at the row limit and time limit you set on the source.
- The database stays behind the Local SQL Agent, a Windows service your administrator installs beside the database. Business Central reaches the agent through Azure Relay, and the agent only connects outwards. An optional private Azure Blob container carries larger requests and results.
- Setup pages for relay connections, Blob containers and ODBC sources. Keys, secrets and connection strings are entered in masked dialogs and stored securely, never in a visible field. A source starts as read-only, with a limit of 10,000 rows and a 60-second timeout.
- A source can name its database by connection string, or by a database alias that is set up on the agent so the connection details stay with the agent. Both kinds of source seal every request with the agent's encryption key. They need Local SQL Agent 1.0.53 or later.
- Large results: a result above the source's inline limit (1 MB by default, up to 15 MB) is stored as a file in Bifröst Foundation instead of being returned in the answer. An assistant can also send a longer query or a file value as a stored file, up to 4 MB per request.
- Exact text files: when the database itself builds a result as JSON, XML or CSV text, that text can be kept unchanged as a file. If the result is cut off, the file is still kept and the answer says so; ask for a complete result only, and a cut-off result is refused and nothing is stored.
- Older Dynamics NAV and Business Central databases: testing a source detects the kind of database, its version, collation and companies. Text and pictures that NAV stored in BLOB fields, including compressed values and the older Windows and MS-DOS text code pages, can be read as readable text or as files.
- Answers keep ordinary data such as web addresses and long text values, and remove the secrets stored in the setup.
- Your AI assistant can check whether ODBC is ready for you: whether a relay connection and a working source are set up, and what to do next.
- **Bifrost ODBC Setup** opens from **Bifröst** under **Related**, right after **Bifrost Setup**.
- Help on the ODBC pages opens these documentation pages.
- The app is available in English and Icelandic.
- Bifröst ODBC needs Bifröst Foundation 28.0.22 or later.
