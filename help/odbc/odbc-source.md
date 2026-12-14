---
title: "ODBC Source"
sidebar_position: 6
---

This card connects an external source to its **Relay connection** and optional **Blob container**. Keep **Read only** enabled and choose appropriate **Row cap**, **Timeout (s)** and **Inline result limit (KB)**. **Blocked** prevents use during maintenance.

For connection-string setup, use **Set connection string** and **Set AES key**, and enter the matching **AES vector**. For alias setup, enter **Database alias** and use **Set agent encryption key**; the connection string and AES vector are not used in that mode. Follow the configuration instructions for the installed agent.

**Validate setup** checks saved configuration, including blocked state and required settings. It does not test the network or database. A separate connection test refreshes detected database information. Review that information after changing the connection.

[Back to sources](odbc-sources.md).

For the complete sequence, see [Set up ODBC sources](/odbc/usage/setup/).
