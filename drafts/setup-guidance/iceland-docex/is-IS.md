# Uppsetning Bifröst Iceland DocEx — ÓSTAÐFEST

**UNCONFIRMED — drög sem Gunnar staðfestir eða leiðréttir. Ekkert hér er birt.**

Drög að viðbótum við [Uppsetning skjalaskipta](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md).
Útgefnar leiðbeiningar nefna hvorki þrjár fyrirspurnir til aðstoðar né vefsíður útgefenda. Þessi drög finna ekki upp kennitölu, lykilorð, tengiliði eða afgreiðslutíma. Þar sem leiðbeiningarnar nefna ekki síðu útgefanda segir reiturinn: spurðu ráðgjafann þinn.

Peppol-kóðalistarnir krefjast engrar utanaðkomandi innskráningar. Heimild: [Sæktu forritið](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#get-it).

## Hvað þú þarft — UNCONFIRMED (H1)

**UNCONFIRMED:** Kerfisstjóri Business Central setur Bifrost Iceland DocEx upp við hlið Foundation, leyfir útsendar HTTP-beiðnir í Uppsetningarleiðsögn Bifröst og slær innskráningarupplýsingar inn á **Uppsetning skjalaskipta**. Bókari eða kerfisstjóri athugar **Kennitala** og **VSK-númer** í **Fyrirtækjaupplýsingum**. Byrjaðu á **Prófun** hjá netinu. Ef gildi vantar skaltu spyrja ráðgjafann þinn.

Hver reitur í töflunni er **UNCONFIRMED**.

| Gildi | Hvers það er | Hver hjá viðskiptavininum | Hvað á að biðja um | Síða útgefanda / skjalfest heimild |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Samningur við að minnsta kosti eitt skjalaskiptanet: **Advania** eða **Unimaze** | **UNCONFIRMED:** Samningur viðskiptavinarins sjálfs við netið | **UNCONFIRMED:** Kerfisstjóri Business Central | **UNCONFIRMED:** Notandanafnið og lykilorðið (eða API lykilinn) sem forritið skráir sig inn með, fyrir **Prófun** og fyrir **Framleiðslu**. | **UNCONFIRMED:** Síða útgefanda er ekki nefnd í útgefnum leiðbeiningum; spurðu ráðgjafann þinn. Skjalfest heimild: [Sæktu forritið](https://docs.bifrost.origo.is/is-is/iceland-docex/#get-it) |
| **UNCONFIRMED:** Notandanafn og lykilorð vefþjónustunotanda hjá Advania | **UNCONFIRMED:** Advania-reikningur viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri Business Central | **UNCONFIRMED:** Skráðu þau með **Skrá notandanafn** og **Skrá lykilorð** í flokknum **Advania**, einu sinni fyrir hvert umhverfi. Ekki biðja um að þau séu send í tölvupósti eða spjalli. | **UNCONFIRMED:** Síða útgefanda er ekki nefnd í útgefnum leiðbeiningum; spurðu ráðgjafann þinn. Skjalfest heimild: [Uppsetning skjalaskipta](https://docs.bifrost.origo.is/is-is/help/iceland-docex/docex-setup/#credentials) |
| **UNCONFIRMED:** Notandanafn og lykilorð hjá Unimaze, eða API lykill | **UNCONFIRMED:** Unimaze-reikningur viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri Business Central | **UNCONFIRMED:** Skráðu þau með **Skrá notandanafn** og **Skrá lykilorð eða API lykil** í flokknum **Unimaze**, einu sinni fyrir hvert umhverfi. Til að nota API lykil skilurðu notandanafnið eftir autt. | **UNCONFIRMED:** Síða útgefanda er ekki nefnd í útgefnum leiðbeiningum; spurðu ráðgjafann þinn. Skjalfest heimild: [Uppsetning skjalaskipta](https://docs.bifrost.origo.is/is-is/help/iceland-docex/docex-setup/#credentials) |
| **UNCONFIRMED:** Kennitala fyrirtækisins og VSK-númer | **UNCONFIRMED:** Fyrirtæki viðskiptavinarins. Netin þekkja fyrirtækið á þeim. | **UNCONFIRMED:** Bókari eða kerfisstjóri | **UNCONFIRMED:** Athugaðu **Kennitala** og **VSK-númer** í **Fyrirtækjaupplýsingum**. Þau eru ekki skráð á uppsetningarsíðunni. | **UNCONFIRMED:** Eigin gögn fyrirtækisins; engin síða útgefanda. Skjalfest heimild: [Uppsetning](https://docs.bifrost.origo.is/is-is/iceland-docex/#set-it-up) |

**UNCONFIRMED — leyndarmál:** Viðskiptavinurinn slær hvert leyndarmál inn á síðu Business Central með **Skrá**-aðgerðunum. Aldrei senda leyndarmál í tölvupósti eða spjalli. Síðan sýnir aðeins hvort innskráningarupplýsingar séu geymdar. Heimild: [Uppsetning skjalaskipta](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md#credentials) og #242 AC08.

## Ræsingarskilaboð — UNCONFIRMED (H2)

**UNCONFIRMED:** Drög að skilaboðum frá viðskiptavininum til þeirra sem hjálpa við uppsetningu. Þau innihalda engin gildi viðskiptavinarins og engin leyndarmál.

```text
UNCONFIRMED — drög að ræsingarskilaboðum
Við viljum setja upp Bifrost Iceland DocEx í sandkassa í Business Central fyrst, við hlið Foundation.
Kerfisstjóri Business Central: leyfðu útsendar HTTP-beiðnir fyrir forritið í Uppsetningarleiðsögn Bifröst. Ekkert fer til skjalaskiptanets fyrr en þær beiðnir eru leyfðar.
Kerfisstjóri Business Central: á Uppsetningu skjalaskipta skaltu setja umhverfi hvers nets sem við notum á Prófun, skrá innskráningarupplýsingarnar með Skrá-aðgerðunum og keyra Prófa Advania tengingu eða Prófa Unimaze tengingu.
Bókari eða kerfisstjóri: athugaðu Kennitala og VSK-númer í Fyrirtækjaupplýsingum.
Ef við tökum á móti reikningum: keyrðu Uppfæra BII gagnaskiptaskilgreiningar og fylltu út BIS30 kóðavörpun og VSK fjárhagsreikn.vörpun.
Kerfisstjóri Business Central: veittu BIFROST Full ori þeim sem senda eða taka á móti skjölum.
Sendu prófunarreikning frá upphafi til enda áður en við skiptum yfir í Framleiðslu.
Viðskiptavinurinn slær hvert leyndarmál inn á síðu Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef uppsetningargildi vantar eða er óljóst, spurðu ráðgjafann þinn.
```

Heimild: [Uppsetning](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#set-it-up), [Fyrstu skrefin](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md#get-started) og [Heimildir](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#permissions).

## Gildi í skránni — UNCONFIRMED

Tillögur fyrir valfrjálsu reitina sem #273 bætti við. Þetta eru ekki lifandi færslur í skránni. Hvert gildi er ein lína; stöðumerkingin er ekki hluti af gildinu.

| Reitur | Staða | Tillaga |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Byrjaðu á prófunarumhverfi netsins og sendu einn reikning áður en þú ferð í Framleiðslu. |
| `examples.everyday` | UNCONFIRMED | Sendu bókaðan sölureikning sem Peppol rafrænan reikning. |
| `examples.advanced` | UNCONFIRMED | Sæktu móttekna reikninga sem skjöl á innleið og gerðu úr þeim innkaupareikninga. |
| `scenario` | UNCONFIRMED | Sendu og taktu á móti rafrænum reikningum um Advania eða Unimaze úr Business Central, líka pappírs- og PDF-reikningum. |

Heimildir: [Uppsetning](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#set-it-up) og [Hvað þú getur gert](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#what-you-can-do). Mörk: 120 stafir fyrir `tryFirst` og hvert dæmi, 160 fyrir `scenario`.

## Prófaðu þetta — UNCONFIRMED (H3)

**UNCONFIRMED:** Útgefnar leiðbeiningar DocEx lýsa verkinu en birta ekki þrjár fyrirspurnir til aðstoðar. Þessar þrjár tillögur endursegja það útgefna verk. Þær innihalda hvorki sýnishorn af kennitölu né sýnishorn af reikningi. Tengdu aðstoðina við sandkassafyrirtækið fyrst, með umhverfi netsins stillt á **Prófun**.

1. **UNCONFIRMED:** „Getur þessi viðskiptavinur tekið á móti rafrænum reikningum á netinu, og hvers konar skjölum?“ Heimild: [Hvað þú getur gert](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#what-you-can-do).
2. **UNCONFIRMED:** „Sýndu mér reikningana og kreditreikningana sem bíða mín.“ Ekkert er sótt fyrr en þú biður um það. Heimild: [Hvað þú getur gert](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#what-you-can-do).
3. **UNCONFIRMED:** „Sendu þennan bókaða sölureikning sem Peppol rafrænan reikning.“ Notaðu prófunarumhverfi og prófunarskjal. Heimild: [Hvað þú getur gert](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md#what-you-can-do).
