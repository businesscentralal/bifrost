---
id: technician-setup
title: "Technician Setup"
sidebar_position: 3
---

**Technician Setup** links each field technician to the van they work from. It is for the administrator who
sets up field service. With a van set up, a technician's assistant can see what is in the van and record
the parts used on a visit, taken from the van's stock.

Open it on the [**Bifröst** page](/help/foundation/bifrost/), from **Setup** in the menu bar or from **Related**. It is not
found in search. The action is shown to users with the right to the page. Add one line per technician.

![Technician Setup](/img/projects/en-us/technician-setup.png)

## More than one resource

A user can own more than one technician resource. Each resource has its own setup line and van location. Visits, van parts, visit sign-off and reports, and follow-up requests can specify which owned resource to use. If no resource is chosen for a visit, van parts or a follow-up request, the **Resource No.** in the user's Bifröst user setup is used. If that is blank and the user owns several, the request asks for a choice before writing. Visit sign-off and reports do not use the user setup's resource: a user who owns several must choose one in the request, even when the user setup names one. Choosing a resource owned by someone else is refused. See [Choosing the resource](/projects/usage/field-service/#choosing-the-resource).

## Fields

| Field | What it does |
| --- | --- |
| **Resource No.** | The technician's resource. One line per resource. |
| **Van Location Code** | The location that holds the stock in the technician's van. Set up each van as a location in Business Central. |
| **Default Bin Code** | The bin that parts are taken from when the technician does not say which bin. Only bins at the van location can be chosen. Leave it blank if the van location does not use bins. |

## What it is used for

- **Parts used on a visit.** When a technician tells the assistant which parts were used, each part is
  found by item number, item reference or description and recorded as an open usage line at the van
  location and default bin. If a part matches more than one item, nothing is recorded, so the technician
  can say which one was meant. A part that is short in the van is recorded with a warning.
- **Van stock.** The assistant can show what is in the van, after the parts already recorded but not yet
  posted, and which items are below their reorder point (the stockkeeping unit's for the van location, or
  else the item's).
- **Usage lines** recorded this way go through the same approval as other usage on time sheets; see
  [Time Sheet Usage Lines](/help/projects/ts-usage-lines/). Restocking the van is ordinary Business
  Central inventory work, for example a transfer order.

## Good to know

- **Who can change it.** Users with `PROJ TS ADMIN ori` can open and change this page. Technicians with
  `PROJ FIELD TECH ori` use the setup but cannot change it.
- **Without a line here**, a technician can still record visits and time, but not parts from a van: the
  assistant answers that an administrator must set the van location here.

More about the app: [Bifröst Projects](/projects/).
