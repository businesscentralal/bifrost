---
id: release-notes
title: "Sustainability release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst Sustainability."
---

# Bifröst Sustainability release notes

These notes help sustainability teams and administrators review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## 29.0.1 — 10 December 2026

### Added

- Your AI assistant can check whether Sustainability is ready for you: the emission unit of measure, at least one account category, an account and a journal template, in that order. The answer lists the setup steps and what to do next, in English and Icelandic. The check only reads the setup and changes nothing.

### Changed

- Bifröst Sustainability now needs Bifröst Foundation 28.0.22 or later.

## 29.0.0 — 7 December 2026

### Initial capabilities

- Read posted emissions by scope and period (CO2, CH4, N2O, CO2e and carbon fee, with optional water, waste and energy) and a total per scope. Units come from Sustainability Setup.
- Read net change and balance for sustainability accounts, including totals. Reading changes nothing.
- Read a scorecard and the baseline, current value, target and progress of its goals.
- Create or update sustainability accounts, categories and the subcategories you list, and scorecards with goals. Repeated requests update the same records. Unlisted subcategories stay. Maintenance never posts.
- Add unposted sustainability journal lines, with an option to create the batch. Manual emissions and formula inputs cannot be combined. A repeated request adds more lines and does not post.
- Check a journal batch without changing it. An empty batch is reported as not ready.
- Preview posting. The journal, its number series and the ledger stay unchanged, and you receive the line count to confirm.
- Post the batch after you confirm that line count, using Business Central's standard sustainability posting. A missing or different count posts nothing. Posting uses a separate posting permission that the full permission set does not include. Recurring journals are refused.
- Reverse posted sustainability ledger entries with Business Central's standard reversal, after you confirm the number of entries. A missing or different count reverses nothing. Reversing uses the same posting permission as posting.
- Remove selected unposted lines in one batch. Lines you do not select stay. This never posts.
- Use English or Icelandic guidance. The operations are offered when Sustainability Setup has an emission unit of measure or the company has a sustainability account. A read-only user cannot change data.

The app requires Business Central 29.0 or later, Bifröst Foundation 28.0.19 and Microsoft Sustainability.
