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

**Væntanlegt — ekki enn gefið út.** Virknin hér að neðan er fyrirhuguð í útgáfu Orchestrator á eftir 28.0.9.

Sumar töflur og reitir eru takmarkaðir af Bifröst. Takmörkunin ver gögnin óháð þeim Business Central-heimildum sem þú hefur.

- **Merkingar í listanum.** Dálkarnir **Lestur takmarkaður** og **Skrif takmörkuð** í **Vinna með töflugögn** sýna aðskildar takmarkanir. Lestakmörkun kemur í veg fyrir að opna töfluna, breyta henni eða flytja gögn inn eða út; **Skoða** og **Breyta** eru óvirkar. Ef aðeins skrif eru takmörkuð er ekki hægt að breyta eða flytja inn, en þú getur enn skoðað töfluna og flutt hana út ef þú hefur lesheimild. Valkosturinn til að fela takmarkaðar töflur felur töflur með lestakmörkun; töflur með eingöngu skrifatakmörkun eru áfram í listanum.
- **Heimildaspjald.** Spjaldið **Heimildir** sýnir **Lestur takmarkaður af Bifröst** og **Skrif takmörkuð af Bifröst** ásamt eigin les- og skrifheimild þinni í Business Central. Það sýnir ekki hver setti takmörkunina eða hvaða forrit gerði það.
- **Takmarkaðir reitir.** Reitir með lestakmörkun birtast hvorki í reitalistanum, töflunni né JSON- og Excel-útflutningi. Skrifatakmörkun ein og sér felur ekki reit sem þú mátt lesa. Reitum sem ekki má skrifa í er hafnað við vistun eða innflutning með villu fyrir hvern reit. Fjarlægðu þá reiti úr gögnunum og reyndu aftur.
- **Útflutningur margra taflna.** Útflutningur margra taflna sleppir töflum með lestakmörkun og telur þær upp í samantekt. Skrifatakmörkun ein og sér útilokar ekki töflu sem má lesa frá útflutningi. Yfirfarðu samantektina svo þú vitir hvaða töflur vantar í útflutninginn.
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

## Taka yfir eldri gögn {#take-over-legacy-data}

**Töfluafritun - vörpun** kemur í stað aflagðrar afritunaráætlunar og myndunar keðju úr henni. Eldri gögn áætlana haldast en gömlu aðgerðirnar gera ekkert. Vörpun skilgreinir afritunina; hún flytur engin gögn við stofnun.

1. Í **Bifröst keðjur** skaltu velja **Verkfæri** > **Töfluafritun - vörpun**. Opnaðu þína vörpun og yfirfarðu uppruna- og viðtökutöflu, gagnaval, samsvörun, árekstra og villumeðhöndlun.
2. Opnaðu **Reitavörpun**. Veldu viðtökureit fyrst, síðan uppruna eða fasta og umbreytingu. Yfirfarðu prófun reita og stofnunar- og breytingakveikjur með eiganda gagnanna. Haltu foreldra- og undirvörpunum saman þegar mynduð kenni þurfa að varðveita tengsl.
3. Biddu aðstoðarmanninn um forskoðun áður en afritað er. Byrjaðu á athugun skilgreiningar og hermdu síðan afritunina. Tilraun getur prófað sannprófun án þess að halda breytingum. Skoðaðu heildarval, úrtak, fyrirhugaðar stofnanir, breytingar, slepptar línur og villur. Úrtak er ekki allt gagnavalið.
4. Leystu úr öllum höfnunum áður en haldið er áfram. Forskoðunin skilar útgáfu vörpunar og völdum fjölda til staðfestingar. Ef skilgreining eða gagnaval breytist þarf nýja forskoðun; ekki endurnýta eldri staðfestingu.
5. Fyrir lítið gagnaval skaltu biðja um staðfesta afritun í forgrunni. Fyrir fleiri en 5.000 línur skal nota biðröð. Yfirfarðu litla fyrstu keyrslu áður en afgangurinn er tekinn yfir.
6. Biddu um keyrslusöguna. Skoðaðu stöðu, fjölda og villukóða; afritunin skilar ekki upprunagildum. Hægt er að halda áfram frá síðasta lokna hluta eftir rof þegar fyrri lotu er lokið. Loknir hlutar haldast vistaðir þótt síðari hluti mistakist.

Afritun í biðröð keyrir sem notandinn sem sendi hana og hefur **engan uppsetningarham**. Viðtökutafla sem aðeins má skrifa í í uppsetningarham getur verið samþykkt í biðröð en keyrslan samt brugðist. Fyrir slíka töflu þarf stjórnandi að keyra afritun í forgrunni í samþykktri uppsetningarlotu. Heimildir og gagnaaðgangsreglur Bifrastar gilda áfram. Aðeins er hægt að nota eigin varpanir og keyrslusögu.

![Vörpunarspjald fyrir tilbúið dæmi um yfirtöku eldri gagna](/img/guides/is-is/orchestrator-copy-mapping-release.png)

## Undirbúa gildistíma kortatákna {#card-token-expiry}

Við yfirtöku kortatákna þarf að útbúa gildismánuð og gildisár sem aðskilda **heiltölureiti** áður en þeim er varpað. Tilbúið dæmi **12/2030** þarf þannig þegar að vera mánuður **12** og ár **2030**. Hlutstrengur skilar texta og getur ekki skrifað beint í heiltölureit gildistíma.

Yfirfarðu þessi viðtökugildi með eiganda gagnanna:

| Viðtökugildi | Tilgangur vörpunar |
| --- | --- |
| Kenni | Mynda nýtt kenni. |
| Þjónustuaðili | Nota samþykktan þjónustuaðila, til dæmis ValitorPay. |
| Viðskiptamaður | Afrita tilvísun og krefjast tengds viðskiptamanns sem er til. |
| Kortatákn | Afrita eldri tákntilvísun án þess að sýna tákngildi í samtalinu. |
| Gildismánuður / gildisár | Afrita undirbúnu heiltölureitina tvo. |
| Staða | Varpa eldri lokunarstöðu í **Lokað** og ólokaðri stöðu í **Virkt**. |
| Uppruni skráningar | Merkja færslurnar sem yfirtöku eldri gagna. |

Notaðu lyklasamsvörun sem varðveitir mynduð kenni og slepptu fyrirliggjandi viðtökufærslum þegar það er samþykkt yfirtökustefna. Heimildir þínar og reglur Bifrastar þurfa að leyfa skrif í viðtökutöfluna. Forskoðaðu skilgreininguna fyrst með tilbúnum gögnum; afritun hefur ekki samband við greiðsluþjónustuaðilann.

## Dæmi um fyrirspurnir

Biddu aðstoðarmanninn þinn með eigin orðum. Fyrirspurnirnar lýsa þeirri niðurstöðu sem þú vilt; þú þarft ekki að nefna neina tæknilega aðgerð. Yfirfarðu svarið áður en þú treystir á það.

- **Taka yfir eldri gögn (forskoðun):** „Forskoðaðu töfluvörpunina LEGACY-DEMO án þess að halda neinum breytingum. Sýndu fjölda og vandamál; bíddu eftir staðfestingu minni áður en afritað er.“
- **Taka yfir eldri gögn (keyrsla):** „Keyrðu staðfesta LEGACY-DEMO afritun núna með útgáfunni og fjöldanum sem við vorum að yfirfara. Sýndu síðan keyrslusöguna.“
- **Taka yfir eldri gögn (saga):** „Sýndu síðustu keyrslu LEGACY-DEMO afritunar, stöðu, fjölda og vandamál.“
- “Má ég lesa og breyta töflunni með greiðsluskilmálum?”
- “Sýndu mér greiðsluskilmálann GUIDE-30D.”
- “Gefðu mér afrit af þessum greiðsluskilmála áður en ég breyti einhverju.”
- “Breyttu lýsingu greiðsluskilmálans GUIDE-30D í „Nettó 30 dagar“.”

Næst: [búa til keðju](./playbooks.md), eftir að gagnavinnslan sjálf hefur verið yfirfarin. Aðrar aðgerðir stjórnandans eru á [yfirlitssíðunni](/orchestrator/) og í [hjálp keðjulistans](/help/orchestrator/playbooks/).
