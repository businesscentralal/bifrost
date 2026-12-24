---
title: "Vinna með töflugögn"
sidebar_position: 3
description: "Skoða heimildir, breyta völdum færslum, yfirfara innflutning og vörpun við töfluafritun."
---

Hér lærirðu að skoða töfluheimildir og gera afmarkaðar breytingar á færslum. Breytingar, innflutningur og afritun geta breytt viðskiptagögnum. Ákveddu töflu og afmörkun með ábyrgðaraðila gagnanna og flyttu út afrit áður en þú breytir þeim.

## Velja töflu og athuga heimildir

1. Opnaðu **Bifröst keðjur** og veldu **Verkfæri** > **Töflugögn**. Þá opnast **Vinna með töflugögn**. Aðgerðin **Vinnublað töflugagna** opnar vinnublað fyrir eina töflu.
2. Finndu töfluna eftir heiti. Veldu hana og skoðaðu les- og skrifheimildir undir **Heimildir**.

   :::tip[Dæmi um fyrirmæli]

   „Má ég lesa og breyta töflunni með greiðsluskilmálum?“

   :::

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

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér greiðsluskilmálann GUIDE-30D.“

   :::

3. Breyttu aðeins þeim gildum sem á að breyta og eru breytanleg. Ekki er hægt að breyta skrifvörðum reitum hér.

   :::tip[Dæmi um fyrirmæli]

   „Breyttu lýsingu greiðsluskilmálans GUIDE-30D í „Nettó 30 dagar“.“

   :::

4. Lokaðu ritlinum og skoðaðu sömu færslur á venjulegri síðu þeirra í Business Central.

Vistuð breyting breytir færslunum sjálfum. Notaðu ekki töfluritil í stað þess að bóka skjöl eða fylgja því viðskiptaferli sem á gögnin.

![Töfluritill með einum tilbúnum greiðsluskilmála](/img/guides/is-is/orchestrator-table-data-editor.png)

## Undirbúa og yfirfara innflutning

1. Flyttu fyrst út lítið úrval úr réttri töflu. Undir **JSON Snið** eða **Excel snið** skaltu velja **Flytja út færslur** eða **Flytja út afmarkaðar færslur**, eftir því sem við á.

   :::tip[Dæmi um fyrirmæli]

   „Gefðu mér afrit af þessum greiðsluskilmála áður en ég breyti einhverju.“

   :::

2. Undirbúðu innflutninginn út frá uppbyggingu útfluttu skrárinnar. Athugaðu lykla, dagsetningar og gildi. Hafðu aðeins með þær færslur sem á að breyta.
3. Veldu réttu töfluna aftur og síðan innflutningsaðgerð fyrir viðkomandi skráarsnið. Við afmarkaðan innflutning skaltu yfirfara valið áður en þú heldur áfram.
4. Fyrir Excel skaltu yfirfara reitaval og forskoðunina **Flytja inn töflu**. Leiðréttu ógild gildi áður en þú samþykkir innflutninginn. Ef lína er fjarlægð úr forskoðuninni fer hún úr fyrirhuguðum innflutningi, ekki úr viðtökutöflunni.
5. Staðfestu aðeins þegar forskoðunin er rétt. Athugaðu niðurstöðuna á venjulegri síðu Business Central og berðu hana saman við fyrirhugaða afmörkun.

Excel-forskoðunin vinnur með fyrirhugaðar línur áður en þær eru skrifaðar. JSON-innflutningur fer sína eigin leið; ekki búast við Excel-forskoðun fyrir JSON-skrá. Hafðu sannprófun virka og leystu villur sem koma fram í stað þess að gera ráð fyrir að allar línur hafi verið fluttar inn.

![Excel-aðgerðir til að flytja töflufærslur út og inn](/img/guides/is-is/orchestrator-table-data-import.png)

### JSON-skráarsnið {#json-file-format}

**Vinna með töflugögn** vistar JSON-útflutning sem **TableData.json**. Skráin inniheldur einn lykil fyrir hverja útflutta töflu og gildi hans er fylki af færslum. Töflu- og reitalyklar nota ensk heiti þar sem bil eru fjarlægð og sum greinarmerki fjarlægð eða þeim skipt út fyrir undirstrik; haltu lyklunum úr útflutningnum, líka þegar þú vinnur á íslensku.

Hver færsla inniheldur:

- `RecordSystemId`: einkvæmt kerfisauðkenni færslunnar.
- `PrimaryKeyFields`: hlutur sem inniheldur heiti og gildi aðallykilsreita.
- `Fields`: hlutur sem inniheldur heiti og gildi annarra útfluttra reita.
- Valfrjálsa eiginleika `CreatedAt`, `CreatedBy`, `ModifiedAt` og `ModifiedBy` þegar eftirlitsreitir eru teknir með og þú hefur lesaðgang að þeim.

Þetta stytta dæmi sýnir tilbúinn greiðsluskilmála; raunverulegur útflutningur getur innihaldið fleiri reiti:

```json
{
  "PaymentTerms": [
    {
      "RecordSystemId": "11111111-2222-4333-8444-555555555555",
      "PrimaryKeyFields": {
        "Code": "GUIDE-30D"
      },
      "Fields": {
        "Description": "Net 30 days"
      }
    }
  ]
}
```

Byrjaðu á eigin útflutningi, varðveittu uppbyggingu og gagnagerðir og breyttu aðeins fyrirhuguðum færslum og reitum. Útflutt keðja er sérstök skrá: notaðu **Flytja inn keðju**, eins og lýst er í [Búa til og keyra keðjur](./playbooks.md#stofna-keðju-eða-endurnýta-útflutta-keðju).

## Taka yfir eldri gögn {#take-over-legacy-data}

**Töfluafritun - vörpun** kemur í stað aflagðrar afritunaráætlunar og myndunar keðju úr henni. Eldri gögn áætlana haldast en gömlu aðgerðirnar gera ekkert. Vörpun skilgreinir afritunina; hún flytur engin gögn við stofnun.

1. Í **Bifröst keðjur** skaltu velja **Verkfæri** > **Töfluafritun - vörpun**. Opnaðu þína vörpun og yfirfarðu uppruna- og viðtökutöflu, gagnaval, samsvörun, árekstra og villumeðhöndlun.
2. Opnaðu **Reitavörpun**. Veldu viðtökureit fyrst, síðan uppruna eða fasta og umbreytingu. Yfirfarðu prófun reita og stofnunar- og breytingakveikjur með eiganda gagnanna. Haltu foreldra- og undirvörpunum saman þegar mynduð kenni þurfa að varðveita tengsl.
3. Biddu aðstoðarmanninn um forskoðun áður en afritað er. Byrjaðu á athugun skilgreiningar og hermdu síðan afritunina. Tilraunalota athugar hverja línu án þess að keyra sannprófun eða kveikjur og heldur engum breytingum. Skoðaðu heildarval, úrtak, fyrirhugaðar stofnanir, breytingar, slepptar línur og villur. Úrtak er ekki allt gagnavalið.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu töfluvörpunina GUIDE-LEGACY án þess að halda neinum breytingum. Sýndu fjölda og vandamál; bíddu eftir staðfestingu minni áður en afritað er.“

   :::

4. Leystu úr öllum höfnunum áður en haldið er áfram. Forskoðunin skilar útgáfu vörpunar og völdum fjölda til staðfestingar. Ef skilgreining eða gagnaval breytist þarf nýja forskoðun; ekki endurnýta eldri staðfestingu.
5. Fyrir lítið gagnaval skaltu biðja um staðfesta afritun í forgrunni. Fyrir fleiri en 5.000 línur eru tvær leiðir, því keyrsla í forgrunni sem hefst úr biðröð, verkefni eða beinu kalli er hafnað yfir þeirri stærð. (Mörkin gilda ekki þegar aðstoðarmaður eða skref í verkferli kallar; tímamörk kallanda gilda áfram og takmörkuð vörpun yfir 5.000 línum krefst áfram uppsetningarhams.) Fyrir opna vörpun með uppsetningarham slökktan skal nota biðröð. Fyrir takmarkaða vörpun, eða með uppsetningarham virkan, skaltu afmarka upprunann við í mesta lagi 5.000 línur, forskoða þann hluta aftur og keyra hann í forgrunni (sjá athugasemdina hér á eftir). Yfirfarðu litla fyrstu keyrslu áður en afgangurinn er tekinn yfir.

   :::tip[Dæmi um fyrirmæli]

   „Keyrðu staðfesta GUIDE-LEGACY afritun núna með útgáfunni og fjöldanum sem við vorum að yfirfara. Sýndu síðan keyrslusöguna.“

   :::

6. Biddu um keyrslusöguna. Skoðaðu stöðu, fjölda og villukóða; afritunin skilar ekki upprunagildum. Nýjar varpanir afrita allt eða ekkert: ef skrif mistekst er engu haldið og keyrslan getur ekki haldið áfram, svo lagaðu orsökina og keyrðu aftur. Varpanir sem voru til fyrir uppfærslu halda lotuhegðun þar sem hægt er að halda áfram frá síðasta lokna hluta eftir rof og eldri hlutar haldast vistaðir. Línur úr Data Exchange-uppruna eru alltaf allt eða ekkert.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu síðustu keyrslu GUIDE-LEGACY afritunar, stöðu, fjölda og vandamál.“

   :::

Afritun í biðröð keyrir sem notandinn sem sendi hana og hefur **engan uppsetningarham**. Biðröð er aðeins fyrir opnar varpanir með uppsetningarham slökktan. Afritun í biðröð er hafnað meðan uppsetningarhamur er virkur, jafnvel fyrir opna vörpun, og takmörkuð vörpun (til dæmis með viðtökutöflu sem aðeins má skrifa í í uppsetningarham) er hafnað í stað þess að vera samþykkt og bregðast síðar. Verkið athugar takmarkanir aftur þegar það ræsist. Fyrir stóra takmarkaða vörpun, eða þegar uppsetningarhamur er virkur, skaltu taka gögnin yfir í hlutum með í mesta lagi 5.000 línum: afmarkaðu upprunann við einn hluta, forskoðaðu hann aftur og yfirfarðu nýja fjöldann, og biddu síðan aðstoðarmanninn um að keyra hann í forgrunni í samþykktri uppsetningarlotu með nýrri staðfestingu. Afmarkaðu því næst næsta hluta og endurtaktu þar til öll gögnin hafa verið afrituð. Staðfesting frá fyrri hluta er ekki endurnýtt. Aðeins er hægt að nota eigin varpanir og keyrslusögu.

### Aðgangsheimildir og varðar töflur {#copy-permissions}

Afritun fylgir sömu reglum og þegar þú vinnur sjálf(ur) í Business Central:

- **Þínar eigin aðgangsheimildir gilda.** Afritunin les og skrifar aðeins það sem aðgangsheimildir þínar í Business Central leyfa. Hún veitir þér engan aðgang sem þú hefur ekki þegar og gagnaaðgangsreglur Bifrastar gilda áfram.
- **Öryggis- og uppsetningartöflur eru aldrei viðtökutöflur.** Miðlægur listi yfir töflur fyrir öryggi, aðgangsheimildir, leyfi, innskráningu, gáttir og geymslu leyndarmála má ekki vera viðtökutafla, sama hver keyrir afritunina. Á listanum eru gáttir Iceland og Treasury. Treasury Card Token, Card Token Import og DocEx Credential Id eru áfram leyfilegar viðtökutöflur þegar aðgangsheimildir þínar leyfa það.
- **Vörðum afmörkunum er hafnað.** Afmörkun eða röðun á uppruna má ekki nota reit sem þú mátt ekki lesa. Vörpun með slíkri afmörkun er hafnað áður en nokkuð er afritað. Það nægir ekki að fjarlægja afmörkunina ef vörpunin afritar enn varða reiti; þá þarf stjórnanda, eins og lýst er hér á eftir.
- **Takmörkuðu vali er hafnað og ekkert er skrifað.** Ef færslurnar sem þú velur á síðunni innihalda varinn uppruna eða viðtökutöflu sem þú mátt ekki skrifa í er allri afritunni hafnað áður en nokkur færsla er skrifuð. Engin hlutaafritun á sér stað.
- **Takmarkaðar varpanir krefjast stjórnanda í uppsetningarham.** Stjórnandi getur beðið aðstoðarmanninn um að keyra afritun í forgrunni í samþykktri uppsetningarlotu. Fyrir fleiri en 5.000 línur skal afmarka upprunann við í mesta lagi 5.000 línur, forskoða þann hluta aftur, keyra hann með nýrri staðfestingu og endurtaka fyrir hvern hluta. Afritun í biðröð er hafnað fyrir slíka vörpun og með uppsetningarham virkan er ekki hægt að setja neina afritun í biðröð, ekki einu sinni opna vörpun. Verk í biðröð athuga takmarkanir aftur þegar þau ræsast.

![Afritun töfluggagna hafnað án þess að nokkuð sé skrifað því valda vörpunin les varða töflu](/img/guides/is-is/orchestrator-copy-restricted-refusal.png)

Niðurstöður og keyrslusaga sýna fjölda og auðkenni uppsetningar og keyrslna en aldrei gildi uppruna- eða viðtökufærslna.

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

Næst: [búa til keðju](./playbooks.md), eftir að gagnavinnslan sjálf hefur verið yfirfarin. Aðrar aðgerðir stjórnandans eru á [yfirlitssíðunni](/orchestrator/) og í [hjálp keðjulistans](/help/orchestrator/playbooks/).
