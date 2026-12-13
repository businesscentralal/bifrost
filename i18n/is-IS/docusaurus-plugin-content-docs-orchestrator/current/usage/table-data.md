---
title: "Vinna með töflugögn"
sidebar_position: 3
description: "Skoða heimildir, breyta völdum færslum, yfirfara innflutning og vörpun við töfluafritun."
---

Hér lærirðu að skoða töfluheimildir og gera afmarkaðar breytingar á færslum. Breytingar, innflutningur og afritun geta breytt viðskiptagögnum. Ákveddu töflu og afmörkun með ábyrgðaraðila gagnanna og flyttu út afrit áður en þú breytir þeim.

## Velja töflu og athuga heimildir

1. Opnaðu **Bifröst keðjur** og veldu **Verkfæri** > **Töflugögn**. Þá opnast **Vinna með töflugögn**. Aðgerðin **Vinnublað töflugagna** opnar vinnublað fyrir eina töflu.
2. Finndu töfluna eftir heiti. Veldu hana og skoðaðu les- og skrifheimildir undir **Heimildir**.
3. Veldu fyrst **Skoða færslur** til að athuga hvort rétt gögn hafi verið valin.
4. Fyrir breytingar eða útflutning skaltu þrengja valið með stofnunar- eða breytingardagsetningum þegar það á við. Aðgerðir fyrir afmarkaðar færslur bjóða frekari afmörkun.

Heimildirnar sem birtast lýsa aðgangi þínum; síðan veitir ekki nýjar heimildir. Ef **Breyta færslum** eða innflutningur er ekki tiltækur skaltu biðja kerfisstjóra að athuga heimildirnar í stað þess að leita annarrar leiðar. Sjá [heimildir og aðgang að gögnum](/documentation/end-customers/permissions/).

![Vinna með töflugögn með aðgerðum undir Heim opnum](/img/guides/is-is/orchestrator-table-data-management.png)

![Yfirlit yfir töfluheimildir](/img/guides/is-is/orchestrator-table-data-permissions.png)

## Takmarkaðar töflur og reitir

Sumar töflur og reitir eru takmarkaðir af Bifröst. Takmörkunin ver gögnin óháð þeim Business Central-heimildum sem þú hefur.

- **Merkingar í listanum.** Takmarkaðar töflur eru merktar í listanum **Vinna með töflugögn** í dálkunum **Lestur takmarkaður** og **Skrift takmörkuð**. Ekki er hægt að opna, breyta, flytja inn eða flytja út takmarkaða töflu og aðgerðirnar **Skoða** og **Breyta** eru óvirkar fyrir hana. Kveiktu á valkostinum til að fela takmarkaðar töflur ef þú vilt ekki sjá þær í listanum.
- **Heimildaspjald.** Spjaldið **Heimildir** sýnir **Lestur takmarkaður af Bifröst** og **Skrift takmörkuð af Bifröst** ásamt eigin les- og skrifheimild þinni í Business Central. Það sýnir ekki hver setti takmörkunina eða hvaða forrit gerði það.
- **Takmarkaðir reitir.** Takmarkaðir reitir eru faldir. Þeir birtast hvorki í reitalistanum, töflunni né JSON- og Excel-útflutningi. Reitir sem ekki má skrifa í eru hafnaðir við vistun eða innflutning með villu fyrir hvern reit. Fjarlægðu þá reiti úr gögnunum og reyndu aftur.
- **Útflutningur margra taflna.** Útflutningur margra taflna sleppir takmörkuðum töflum og telur þær upp í samantekt. Yfirfarðu samantektina svo þú vitir hvaða töflur vantar í útflutninginn.
- **Hvaðan takmarkanir koma.** Takmörkun kemur úr aðgangsstillingum fyrir reiti og töflur í Bifröst, eða frá öðrum uppsettum Bifröst-forritum (til dæmis launagögnum). Biddu kerfisstjóra um að breyta henni; ekki er hægt að aflétta takmörkun á þessari síðu.

## Breyta fáum völdum færslum

1. Veldu viðeigandi töflu og svo **Breyta færslum**.
2. Yfirfarðu afmörkunina sem býðst áður en ritillinn opnast. Athugaðu lykilreiti svo þú getir þekkt hverja færslu.
3. Breyttu aðeins þeim gildum sem á að breyta og eru breytanleg. Ekki er hægt að breyta skrifvörðum reitum hér.
4. Lokaðu ritlinum og skoðaðu sömu færslur á venjulegri síðu þeirra í Business Central.

Vistuð breyting breytir færslunum sjálfum. Notaðu ekki töfluritil í stað þess að bóka skjöl eða fylgja því viðskiptaferli sem á gögnin.

![Töfluritill með einum tilbúnum greiðsluskilmála](/img/guides/is-is/orchestrator-table-data-editor.png)

## Undirbúa og yfirfara innflutning

1. Flyttu fyrst út lítið úrval úr réttri töflu. Undir **JSON Snið** eða **Excel snið** skaltu velja **Flytja út færslur** eða **Flytja út afmarkaðar færslur**, eftir því sem við á.
2. Undirbúðu innflutninginn út frá uppbyggingu útfluttu skrárinnar. Athugaðu lykla, dagsetningar og gildi. Hafðu aðeins með þær færslur sem á að breyta.
3. Veldu réttu töfluna aftur og síðan innflutningsaðgerð fyrir viðkomandi skráarsnið. Við afmarkaðan innflutning skaltu yfirfara valið áður en þú heldur áfram.
4. Fyrir Excel skaltu yfirfara reitaval og forskoðunina **Flytja inn töflu**. Leiðréttu ógild gildi áður en þú samþykkir innflutninginn. Ef lína er fjarlægð úr forskoðuninni fer hún úr fyrirhuguðum innflutningi, ekki úr viðtökutöflunni.
5. Staðfestu aðeins þegar forskoðunin er rétt. Athugaðu niðurstöðuna á venjulegri síðu Business Central og berðu hana saman við fyrirhugaða afmörkun.

Excel-forskoðunin vinnur með fyrirhugaðar línur áður en þær eru skrifaðar. JSON-innflutningur fer sína eigin leið; ekki búast við Excel-forskoðun fyrir JSON-skrá. Hafðu sannprófun virka og leystu villur sem koma fram í stað þess að gera ráð fyrir að allar línur hafi verið fluttar inn.

![Excel-aðgerðir til að flytja töflufærslur út og inn](/img/guides/is-is/orchestrator-table-data-import.png)

## Yfirfara vörpun við töfluafritun

1. Í **Bifröst keðjur** skaltu velja **Verkfæri** > **Töfluafritun - vörpun**.
2. Opnaðu vörpunina og athugaðu upprunatöflu, viðtökutöflu og afmörkun upprunans. Afmörkunin ræður því hvaða færslur koma til greina.
3. Veldu **Vörpun reita** og yfirfarðu hvaða upprunagildi fara í hvaða viðtökureiti. Athugaðu samsvörunarreiti og valkosti um árekstra og villur á vörpunarspjaldinu.
4. Athugaðu hvort sannprófun reita og keyrsla stofnunar- eða breytingakveikja sé nauðsynleg fyrir fyrirhugaða virkni. Ekki slökkva á þeim eingöngu til að komast fram hjá sannprófunarvillu.
5. Veldu **Afrita töfluggögn** aðeins eftir að vörpun og umfang hafa verið yfirfarin. Skoðaðu viðtökufærslurnar að því loknu.

Afritun getur stofnað eða breytt færslum í viðtökutöflu. Vörpun er annað en sýn á upprunatöfluna. **Sýna afmörkun sem sjónarhorn** hjálpar þér að skoða valið áður en þú framkvæmir aðgerð.

## Dæmi um fyrirspurnir

Biddu aðstoðarmanninn þinn með eigin orðum. Fyrirspurnirnar lýsa þeirri niðurstöðu sem þú vilt; þú þarft ekki að nefna neina tæknilega aðgerð. Yfirfarðu svarið áður en þú treystir á það.

- “Má ég lesa og breyta töflunni með greiðsluskilmálum?”
- “Sýndu mér greiðsluskilmálann GUIDE-30D.”
- “Gefðu mér afrit af þessum greiðsluskilmála áður en ég breyti einhverju.”
- “Breyttu lýsingu greiðsluskilmálans GUIDE-30D í „Nettó 30 dagar“.”

Næst: [búa til keðju](./playbooks.md), eftir að gagnavinnslan sjálf hefur verið yfirfarin. Aðrar aðgerðir stjórnandans eru á [yfirlitssíðunni](/orchestrator/) og í [hjálp keðjulistans](/help/orchestrator/playbooks/).
