---
id: capacity-load
title: "Skoða álag á vinnustöð eða vélastöð"
sidebar_label: "Álag á stöðvar"
sidebar_position: 5
description: "Berðu afkastagetu vinnustöðvar eða vélastöðvar saman við tímann sem er áætlaður á hana, eftir dögum, vikum eða mánuðum."
---

# Skoða álag á vinnustöð eða vélastöð

Áður en þú lofar dagsetningu eða gefur út aðra pöntun viltu vita hvort pláss er fyrir hana. Aðstoðarmaðurinn ber
afkastagetu stöðvar saman við tímann sem framleiðslupantanir hafa áætlað á hana, eftir dögum, vikum eða mánuðum.
Engu er breytt.

## Það sem þú þarft {#what-you-need}

- Dagatalsfærslur fyrir dagana sem þú spyrð um. Sjá [Reikna afkastadagatalið](./capacity-calendar.md).
- Eina af heimildasamstæðunum `BIFROST Read ori`, `BIFROST Mfg ori` eða `BIFROST Full ori`. Þínar eigin
  heimildir í Business Central gilda áfram.

## Biðja um álagið {#ask-for-the-load}

Nefndu eina vinnustöð eða eina vélastöð, fyrsta og síðasta dag og hvort þú vilt sjá daga, vikur eða mánuði.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér álagið á vélastöðinni GUIDE-886-M eftir vikum frá 30. desember 2026 til 6. janúar 2027. Í hvorri vikunni er meiri laus tími?“
:::

Fyrir hvert tímabil gefur svarið:

| Tala | Hvað hún segir |
|---|---|
| **Afkastageta** | Tíminn sem stöðin hefur samkvæmt dagatali sínu |
| **Áætlaður tími** | Tíminn sem framleiðslupantanir þurfa á stöðinni, í hvaða stöðu sem þær eru, líka áætlaðar og hermdar pantanir. Hjá vinnustöð teljast aðgerðir á vélastöðvum hennar með |
| **Laus tími** | Afkastageta að frádregnum áætluðum tíma. Talan er neikvæð þegar meira er áætlað en stöðin ræður við |
| **Álag** | Áætlaður tími sem hlutfall af afkastagetu. Það getur farið yfir 100% |

Afkastageta og tími eru í mælieiningu vinnustöðvarinnar, líka þegar þú spyrð um vélastöð.

## Lesa úr svarinu {#read-the-answer}

- **Vikur byrja á mánudegi og mánuðir fylgja almanakinu.** Fyrsta og síðasta tímabilið afmarkast af
  dagsetningunum sem þú gafst upp, svo vika getur verið styttri en sjö dagar.
- **Engin afkastageta, ekkert álag.** Þegar afkastagetan er núll er álagið haft autt. Stöðin getur verið lokuð
  þann dag eða dagatal hennar hefur ekki verið reiknað.

:::tip[Dæmi um fyrirmæli]
„Sýndu afkastagetu vinnustöðvarinnar GUIDE-886 dag fyrir dag frá 31. desember 2026 til 2. janúar 2027. Bentu á daga án afkastagetu.“
:::

Ef stöð er læst, eða tilheyrir læstri vinnustöð, er beiðninni hafnað með skilaboðum um það.

## Næsta skref {#next-step}

Þegar verkinu er lokið skaltu [bóka afkastatímann](./capacity-posting.md).
