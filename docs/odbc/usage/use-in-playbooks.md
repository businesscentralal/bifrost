---
title: "Use ODBC data in playbooks"
sidebar_position: 3
description: "Let a playbook step read ODBC data and pass it on: a value from the first row, a step for every row, or a large result handed on as a file."
---

A playbook step can read data from an approved ODBC source and pass the result on to the steps after it. Build and run the playbook as described in [Build and run playbooks](/orchestrator/usage/playbooks). This guide covers only what is different when the data comes from an external database.

The source must be set up and approved first. See [Set up ODBC sources](setup.md). The playbook runs as the person who starts it, or as the user its schedule runs as, so that user needs permission to read the source.

## Read data in a playbook step {#read-data-in-a-playbook-step}

1. Ask the assistant to add a step that reads the columns and rows you need from the source, with a filter and a small row count.

   :::tip[Example prompt]

   “Add a step to my status playbook that reads the first five rows of stock from the GUIDE-STOCK database, then run it once and tell me how many rows came back.”

   :::

2. Run the playbook once and check the rows the step returned. As with any read, check whether the result was cut short before you rely on it.

## Use a value from the first row {#use-a-value-from-the-first-row}

3. Ask the assistant to let the next step use a value from the first returned row, for example the first item number or the first order total.

   :::tip[Example prompt]

   “In that playbook, let the next step use the item number from the first returned row, and skip it if no rows came back.”

   :::

If the read returns no rows, there is no first row. Add a condition so that the later step does not run on an empty result.

## Repeat a step for every row {#repeat-a-step-for-every-row}

4. Ask the assistant to repeat a step once for every returned row, for example to check each returned item against Business Central.

   :::tip[Example prompt]

   “Repeat the check step once for every row the stock read returned, and tell me how many times it ran.”

   :::

Keep the read small when you repeat a step, because every returned row starts one more run of that step. Check the number of rows before you schedule the playbook.

## Hand a large result to the next step {#hand-a-large-result-to-the-next-step}

5. Ask the assistant to keep a large result as a file and hand it to the next step.

   :::tip[Example prompt]

   “Make the stock read keep its result as a file and hand that file to the next step instead of the rows.”

   :::

The next step receives the file reference instead of the rows. The reference is temporary and is used up when that step consumes it, so only one later step can use it. See [Small and large results](read-data.md#small-and-large-results). To use the data in several steps, read it again or keep the values you need from a small read.

The exact way a step refers to earlier results is part of the assistant's own guidance, so you do not need to write it yourself. Describe what you want in plain language and check the preview of the step before you run it.

## Example prompts

Replace the source description with the one your administrator gave you.

- **Read data in a playbook step:** "Add a step to my status playbook that reads the first five rows of stock from the GUIDE-STOCK database, then run it once and tell me how many rows came back."
- **Use a value from the first row:** "In that playbook, let the next step use the item number from the first returned row, and skip it if no rows came back."
- **Repeat a step for every row:** "Repeat the check step once for every row the stock read returned, and tell me how many times it ran."
- **Hand a large result to the next step:** "Make the stock read keep its result as a file and hand that file to the next step instead of the rows."
