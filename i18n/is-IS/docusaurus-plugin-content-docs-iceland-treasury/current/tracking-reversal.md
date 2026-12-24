---
id: tracking-reversal
title: "Bakfærsla rakningar greiðslna og krafna"
sidebar_label: "Bakfærsla rakningar"
sidebar_position: 3
description: "Hvernig rakningarfærsla greiðslu eða kröfu er bakfærð staðbundið í Bifröst Ísland Fjárstýringu, hvað bakfærslan nær yfir, hvað sést áfram og hve lengi rakningarfærslur eru geymdar."
---

# Bakfærsla rakningar greiðslna og krafna

Þessi síða er fyrir fjármálateymið og kerfisstjórann sem þurfa að taka rakningarfærslu greiðslu eða kröfu úr
vinnuyfirlitinu, til dæmis bunka sem var skráður fyrir mistök og bankinn hafnaði eða felldi niður. Að lestri
loknum veistu hvað bakfærsla gerir, hvað hún gerir ekki og hve lengi Bifröst Ísland Fjárstýring geymir
rakningarfærslurnar.

## Hvað bakfærsla gerir {#what-a-reversal-does}

Bakfærsla merkir rakningarfærslu sem **Bakfært** í Business Central. Hún er staðbundið skref á
rakningarsíðunum. Hún er **ekki** bankaaðgerð:

- Hún sendir ekkert í bankann og breytir engri stöðu þar. Bunki sem bankinn hefur greitt er áfram greiddur
  þar. Til að fella niður kröfu eða greiðslu í bankanum notarðu skref bankans sjálfs (sjá
  [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)).
- Hún bókar ekki, endurgreiðir ekki og bakfærir enga fjármuni í Business Central.
- Hún eyðir engu. Færslan, reitir hennar og saga eru áfram í Business Central.

Aðstoðarmaður, samþætting eða keðja bakfærir færslu: þú gefur upp færsluna og ástæðu sem er 1 til 150 stafir.
Ástæðan er geymd með bakfærslunni. Uppsettar aðgerðir eru taldar upp af MCP-tólunum (`list_domains`,
`describe_domains`, `describe_message_type`) og á síðunni Bifröst-skilaboðagerðir í Business Central.
Bakfærsla þarf sína eigin heimildasamstæðu, `BIFROST TReverse ori`; sjá
[Heimildir](/iceland-treasury/#permissions).

:::tip[Dæmi um fyrirmæli]

„Merktu greiðslubunkann GUIDE-477-A sem bakfærðan í Business Central, með ástæðunni: skráður fyrir mistök og bankinn hafnaði honum.“

:::

## Hvað bakfærsla nær yfir {#what-a-reversal-covers}

Þú getur bakfært staka línu eða heila fjölskyldu færslna:

| Þú bakfærir | Einnig bakfært |
|---|---|
| Greiðslubunka | Greiðslulínur hans |
| Kröfubunka | Kröfur hans, línur þeirra og greiðslur |
| Staka kröfu | Línur hennar og greiðslur |
| Staka línu eða greiðslu | Aðeins þá færslu |

Bakfærsla bunka eða kröfu er allt eða ekkert: annaðhvort eru allar færslur fjölskyldunnar merktar eða engin.
Færslur sem þegar eru bakfærðar eru látnar óbreyttar.

## Önnur bakfærsla gerir ekkert {#reversing-twice-does-nothing}

Færsla er bakfærð **einu sinni**. Hver færsla sem breytist fær eina línu í
[Ferilskrá bankaaðgerða](/help/iceland-treasury/bank-tracking-log/), með aðgerðinni **Bakfæra** og ástæðunni.
Ef sama færsla, bunki eða krafa er bakfærð aftur breytist ekkert, engin ný lína er skrifuð og svarið segir að
engin færsla hafi verið bakfærð að nýju. Það er því óhætt að endurtaka beiðnina ef þú ert ekki viss um að hún
hafi farið í gegn.

## Hvað þú sérð á eftir {#what-you-see-afterwards}

Bakfærðar færslur eru sjálfgefið faldar, svo vinnulistarnir sýna aðeins það sem enn er virkt:

- Á rakningarsíðunum merkir reiturinn **Bakfært** færsluna, og **Sýna/fela bakfærslur** birtir bakfærðar
  færslur í listanum eða felur þær aftur. Að birta þær breytir ekki stöðu þeirra í bankanum.
- Listar sem aðstoðarmaður les sleppa bakfærðum færslum nema beðið sé um þær.

  :::tip[Dæmi um fyrirmæli]

  „Sýndu mér greiðslubunka mánaðarins, líka þá bakfærðu.“

  :::

- Bakfærðar færslur bjóða engin næstu skref, eru ekki uppfærðar frá bankanum og pörun yfirlita sleppir þeim.
- Krafa sem var bakfærð hér er ekki opnuð aftur þótt bankinn tilkynni hana síðar sem virka.
- Venjulegar aðgerðir til að stofna og breyta geta ekki sett reitinn Bakfært beint.

## Hve lengi færslur eru geymdar {#how-long-records-are-kept}

Rakningarfærslur greiðslna og krafna eru skráðar hjá varðveislureglum Business Central með sjö almanaksára
lágmarksaldri, talið frá síðustu breytingu á færslunni.

- Aðeins **heil fjölskylda** er nokkurn tíma fjarlægð, og aðeins þegar hver færsla í henni er frágengin og að
  minnsta kosti sjö ára. Fjölskylda með einni opinni eða nýlegri færslu er geymd í heild.
- Opnar færslur eru aldrei fjarlægðar.
- Sama regla gildir um bakfærðar og óbakfærðar færslur.
- Skráning taflnanna setur enga eyðingu af stað. Færslur eru aðeins fjarlægðar ef kerfisstjóri setur upp og
  virkjar varðveislureglu fyrir þær í Business Central.
- Greiðslusaga sem eldri útgáfur fyrir Arion banka, Landsbankann og sparisjóðina geymdu í eigin töflum er ekki
  flutt í sameiginlegu rakningarfærslurnar.

## Næstu skref {#next-steps}

- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/): hvernig bunka eða kröfu er fylgt frá
  bankanum þar til greitt er.
- [Ferilskrá bankaaðgerða](/help/iceland-treasury/bank-tracking-log/): línan sem hver bakfærsla skilur eftir.
- [Heimildasamstæður](/iceland-treasury/#permissions): hver má bakfæra.
