---
title: "Setja og lesa notkunarmörk"
sidebar_position: 4
description: "Lestu mánaðarlega skilaboðakvóta fyrirtækis og notanda og gjaldskyldan fjölda þessa mánaðar, og undirbúðu breytingu sem einstaklingur framkvæmir í Business Central."
---

Samstarfsaðili sem greiðir fyrir skilaboðanotkun Bifrastar getur lesið núverandi mánaðarlega kvóta
og sett þá með breytingarbeiðni. Kvótarnir og fjöldinn eru þeir sem Foundation geymir og framfylgir
nú þegar. Þessi síða bætir ekki við nýju marki, nýrri viðvörun eða nýrri höfnun.

## Hvað þú getur lesið

Biddu aðstoðina um notkunarmörkin. Svarið inniheldur:

- **mánaðarlega kvóta fyrirtækisins** og **upphafskvóta notanda** (kvótann sem nýr Bifröst-notandi fær);
- **gjaldskyldan fjölda fyrirtækisins í þessum mánuði**;
- þegar notandi er nefndur, kvóta þess notanda og gjaldskyldan fjölda í þessum mánuði.

**0 þýðir ótakmarkað.** Notandi án notandauppsetningar Bifrastar er sagður með kvóta 0 og fjölda 0.
Lesturinn breytir engu. Hann er gjaldskyldur, eins og aðrir CSP-lestrar, og undirbúningur breytingar með `CSP.UsageLimit.Prepare` er einnig gjaldskyldur.

## Hvað þú getur breytt

Biddu aðstoðina um að undirbúa breytingu á einu eða fleiri af eftirfarandi:

- mánaðarlegum kvóta fyrirtækisins;
- upphafskvóta notanda (kvótar núverandi notenda standa óbreyttir);
- mánaðarlegum kvóta eins notanda, eftir öryggisauðkenni notandans.

Ekkert breytist fyrr en einstaklingur opnar tengilinn á síðunni **CSP breytingarstaðfesting**,
velur **Sannreyna** til að sjá gildið fyrir og eftir, og velur **Framkvæma**. Beiðnin rennur út
eftir 60 mínútur. Neikvæðu gildi er hafnað. Notandinn verður að vera til, og notanda án
notandauppsetningar Bifrastar er hafnað þegar beiðnin er framkvæmd.

Viðskiptavinurinn getur enn breytt sömu reitum á núverandi uppsetningarsíðum. Hlið Foundation,
forgangur, hegðun í sandkassa og undanþága Help standa óbreytt. Eftir að nýja markið er framkvæmt
er næsta gjaldskylda kalli yfir markinu hafnað með núverandi kvótasvari Foundation, og Help tekst
enn.

## Hver má gera þetta

Lestur krefst `BIFROST CSP ori`, `BIFROST CSPRead ori`, `BIFROST CSPFull ori`, eða `SUPER` fyrir
öll fyrirtæki. Undirbúningur og framkvæmd krefjast `BIFROST CSP ori`, `BIFROST CSPFull ori`, eða
`SUPER` fyrir öll fyrirtæki. Öðrum er hafnað, með næsta skrefi.

Sjá [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md) um hvernig undirbúin
beiðni er framkvæmd.
