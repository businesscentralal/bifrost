# Contributing to the Bifröst documentation

This repository is public, and so is everything in it: pages, source, commit messages, pull
requests and their history. These rules apply to every change, whether a person or an agent
writes it.

## What belongs on the site

- what each app does, in Business Central terms;
- setup, permissions and behaviour as administrators and users experience them;
- licensing as customers experience it: license types, quotas, their own usage, the
  Terms of Use and privacy;
- one help page per Business Central page that opens help (no index pages).

**Keep off the site:**

- message types: no names, parameters, examples or errors. Readers and agents read them from the
  environment, where they follow the installed apps (`Help.MessageTypes.Get` and
  `Help.Implementation.Get`, or the MCP tools `describe_domains` and `describe_message_type`);
- the partner program (working as a Vendor or Partner), content for partners and ISVs building on
  Bifröst, and agent skills;

and how Origo runs and builds the product:

- infrastructure: hosts, environments, development containers, storage and vault products,
  identifiers of Origo's own tenants and companies;
- credentials in any form, secret names used as worked examples, storage-key formats;
- internal object names, object IDs, source paths, test apps and internal code;
- telemetry event ids and storage keys;
- how enforcement works internally, and where a control does not reach;
- internal working practice, programme notes and dates;
- real personal or company data. Use obvious placeholders.

If you are unsure, leave it out and ask the maintainers.

## What makes a good page

- **One owner per topic.** Link to the page that owns a topic instead of explaining it again.
- **Stays current.** No hand-typed counts ("N message types"), no lists that claim to be complete,
  no versions or dates unless the page is explicitly versioned. Point to the live catalogue
  (`Help.MessageTypes.Get`) instead.
- **No promises beyond the product and the Terms of Use.** Describe what the product does; avoid
  "guaranteed", "unconditional", "never" unless the product and the terms back it.
- **Purpose first.** The first paragraph says who the page is for and what they can do afterwards.
- **Plain language.** Outcome first, terms defined the first time, product names instead of
  internal codenames.
- **Actionable.** Steps in order, decisions named, a next step at the end.
- **Responsibility visible.** Where a setting affects data, permissions or bookkeeping, say so.

## Where to make a change

- **Everything on the site** is written here: open a pull request.

## When an app is released

Update that app's existing row in `data/versions.json`. Do not add an app that is not already listed. This repository is public and the file only names released apps.

`data/versions.json` lists the version that is live on Microsoft AppSource, not the latest GitHub release. Foundation reads this file and tells every company with an older version that a newer one "is available on AppSource". So change an app's `version` only after its public AppSource listing shows that version (**Details + support** › **Version**). A GitHub release or an AppSource submission is not enough. Release notes for a version that is not live yet may be published, with a line saying the version is not yet available on Microsoft AppSource.

```powershell
node tools/update-released-version.mjs --app-json path\to\app.json --version 28.0.10.632 --released 2026-10-28 --appsource-live-confirmed 28.0.10.632
```

The command refuses a version change without `--appsource-live-confirmed`, or when that value is not the `--version`. Set it to the version you read on the AppSource listing. Use the listing's **Updated** date for `--released`.

In the pull request body, add one line per changed app, as the command prints it:

```text
AppSource live: Bifrost Warehouse 28.3.3.58
```

`node tools/validate-apps.mjs` fails a pull request that changes a `version` or `released` date in `data/versions.json` without that line. It reads the body when the check starts, so if you add the line later, push a commit to run the check again.

Use the `app.json` from the release the `version` names. The command copies `brief` and `description` exactly from that file and leaves every other app untouched. `schemaVersion` stays 1, because Foundation's update check only reads the existing keys.

`.github/workflows/validate-apps.yml` runs `node tools/validate-apps.mjs` on changes under `data/`. That check fails when any entry is missing `brief` or `description`, or when either one is blank.

## When the hosted MCP service is updated

Add customer-visible changes to [MCP release notes](docs/mcp/release-notes.md) once the rollout is
confirmed. Use one heading per rollout date (for example, `24 November 2026`), newest first. Group
changes that roll out on the same day. Don't use the merge or build date as the rollout date.
Describe what users will notice and what they need to do, if anything. Keep the notes in English,
like the app release notes, and follow the same review steps below. Copy each new entry to `i18n/is-IS/docusaurus-plugin-content-docs-mcp/current/release-notes.md` too; that page keeps the English content and carries an Icelandic sidebar label.

## Before you open a pull request

```powershell
npm run check:ip-boundary
npm run build
```

Review the diff with the rules above in mind, including files the checker does not scan. Keep
commit messages and pull request descriptions as brief as the change allows; send sensitive
context to the maintainers privately.

## How a change is reviewed

Nothing reaches `main` before someone other than the author has seen it in a browser.

1. Make each change on its own branch and open a pull request **into `staging`**, using the template: what
   changed, the pages to look at with direct links, and questions for the reviewer.
2. The pull request gets its own preview; the address is in the bot's comment on it. Link the pages to review
   from that address. The reviewer opens them, then approves or comments in the pull request.
3. When it is approved, it is merged into `staging`. `staging` has one draft pull request into `main`, whose
   preview shows the whole next release.
4. When the batch is approved, `staging` is merged into `main` and the site is published.

Previews are public but not indexed, so nothing goes into a pull request that may not be read before release.
Only a few previews can exist at the same time; close pull requests you are not working on. Pull requests
straight into `main` are for urgent fixes.

## Languages

English pages live under `docs/` and `help/`; Icelandic under `i18n/is-IS/`. A change that removes
content must also remove it from the Icelandic page.
