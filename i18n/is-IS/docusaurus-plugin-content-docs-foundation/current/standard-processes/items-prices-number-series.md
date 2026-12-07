---
title: "Framboð vara, verð og númeraraðir"
sidebar_position: 13
description: "Athugaðu birgðastöðu og framboð á afhendingardegi, flettu upp söluverði og greindu á milli þess að skoða næsta númer og taka það."
---

Með Bifröst Foundation geturðu athugað birgðastöðu og framboð vöru, flett upp söluverði eða sótt næsta númer úr númeraröð. Hér er útskýrt hvað niðurstaðan merkir og hvar þú yfirferð hana í Business Central.

## Veldu réttu spurninguna {#choose-the-right-question}

| Það sem þú vilt vita | Það sem niðurstaðan sýnir | Hvar þú yfirferð hana |
|---|---|---|
| Hversu mikið er á lager? | Bókaðar birgðir eftir birgðageymslu, í grunneiningu vörunnar. | Vöruspjald og vörufærslur. |
| Hversu mikið er tiltækt á afhendingardegi? | Birgðir að teknu tilliti til frátekins magns, eftirspurnar og væntanlegra móttaka fram að þeim degi. | Framboð vöru og pantanir og áætlunarlínur sem liggja að baki. |
| Hvert er söluverðið? | Verð fyrir viðkomandi viðskiptamann og aðstæður eða almennar verðupplýsingar. | Söluverðlistar og vöruspjald. |
| Hvert er næsta skjalsnúmer? | Númer sem er aðeins skoðað eða númer sem hefur verið tekið úr röðinni. | Númeraraðir og línur þeirra. |

Hafðu vöruna, birgðageymsluna og afbrigðið á hreinu. Til að fá verð fyrir viðskiptamann þarftu einnig að tilgreina viðskiptamanninn, magn og afhendingardag. Stjórnandi þarf að hafa sett upp söluverð, þar á meðal **VSK-viðskiptabókunarflokk (verð)** í **Sölu- og kröfuuppsetningu**. Til að sækja númer þarftu númeraröð sem er þegar til og dagsetninguna sem á að gilda. Heimildir þínar verða að leyfa aðgerðina. Til að taka númer þarftu einnig breytingarheimild á línu númeraraðarinnar.

## Birgðir og reiknað framboð {#stock-and-calculated-availability}

**Raunbirgðir** eru fengnar úr vörufærslum. Frátekið magn og opnar sölupantanir eru ekki dregin frá og væntanleg innkaup bætast ekki við. Magnið er í grunneiningu vörunnar. Tilgreindu birgðageymslu og afbrigði ef þú vilt afmarka niðurstöðuna. Sé ekkert afbrigði valið eru birgðir afbrigðanna lagðar saman.

**Reiknað framboð** tekur mið af þessum birgðum, dregur frá frátekið magn og eftirspurn og bætir við væntanlegum og áætluðum móttökum. Miðað er við afhendingardaginn sem þú tilgreinir eða vinnudagsetninguna í Business Central ef enginn dagur er gefinn upp. Dagsetningin afmarkar eftirspurn og móttökur; hún breytir ekki bókuðum birgðum í birgðastöðu á liðnum degi.

Eftirstöðvar sölupantana, áætlunarlínur verka, íhlutir samsetningar og millifærslur frá birgðageymslu teljast til eftirspurnar. Innkaupapantanir, samsetningarpantanir og millifærslur til birgðageymslu teljast til væntanlegra móttaka. Línur á innkaupatillögum teljast til áætlaðra móttaka. Þegar Premium-notendaupplifun er virk er einnig tekið tillit til þjónustupantana, framleiðslupantana og framleiðsluíhluta. Dagsetningar og eftirstöðvar magns hafa áhrif á niðurstöðuna.

1. Biddu um raunbirgðir og reiknað framboð fyrir sömu vöru, birgðageymslu og afbrigði.
2. Opnaðu vöruna í Business Central og yfirfarðu vörufærslur og framboð.
3. Skoðaðu pantanir, frátektir og áætlunarlínur sem skýra mismuninn. Áætluð móttaka er ekki vara sem er þegar komin á lager.
4. Athugaðu stöðuna aftur áður en þú lofar afhendingu. Útreikningurinn tekur hvorki frá birgðir né stofnar pöntun.

Birgðageymslur í flutningi eru undanskildar. Birgðir án birgðageymslukóða birtast í sérstakri línu aðeins þegar engin afmörkun er á birgðageymslu. Birgðageymslur án viðeigandi magns geta vantað í niðurstöðuna. Tóma niðurstöðu þarf því að skoða með hliðsjón af birgðageymslu, afbrigði og dagsetningu sem voru valin.

Í þessu dæmi sýnir síðan **Tiltækar vörur e. birgðag.** 20 einingar í birgðum og brúttóþörf upp á 8. Þá eru 12 einingar til ráðstöfunar. Engar frátektir eða væntanlegar móttökur eru til staðar.

![Tiltækar vörur með 20 einingar í birgðum, brúttóþörf 8 og 12 einingar til ráðstöfunar.](/img/guides/is-is/items-prices-number-series-availability.png)

## Hvernig söluverð er valið {#how-the-sales-price-is-chosen}

Þegar viðskiptamaður og vara uppfylla skilyrðin notar Foundation söluverðsútreikning Business Central fyrir viðskiptamanninn. Þar er einnig tekið mið af þeim viðskiptamanni sem reikningurinn er stílaður á. Magn, dagsetning, afbrigði, mælieining, gjaldmiðill og afslættir geta haft áhrif á niðurstöðuna. Sé engin dagsetning gefin upp er vinnudagsetningin notuð. Sé magn ekki gefið upp eða núll er reiknað fyrir eina einingu. Neikvæðu magni er hafnað. Niðurstaðan getur innihaldið verð bæði fyrir grunneiningu og aðra sölueiningu.

Ef ekki fæst reiknað verð fyrir viðskiptamann getur Foundation skilað virkum söluverðlistalínum fyrir **Alla viðskiptamenn** í staðbundnum gjaldmiðli, þegar auknir verðútreikningar eru virkir. Þetta eru almennar verðupplýsingar. Dagsetning og magn fyrirspurnarinnar afmarka ekki þessar línur. Athugaðu dagsetningar, lágmarksmagn og mælieiningar áður en þú notar línu sem verðgrundvöll sölu. Finnist engin lína er verðið á vöruspjaldinu notað.

1. Tilgreindu viðskiptamann, vöru, magn og dagsetningu sölunnar.
2. Yfirfarðu mælieiningu, gjaldmiðil og afslátt og hvort verðið sé með VSK.
3. Opnaðu **Söluverðlista** og athugaðu viðeigandi línu. Ef verðið kemur af vöruspjaldinu skaltu yfirfara **Einingarverð** þar.
4. Yfirfarðu verðið á söluskjalinu sjálfu áður en þú samþykkir það. Verðfyrirspurn stofnar hvorki né breytir sölulínu.

Verðniðurstaða heimilar ekki sölu á lokaðri vöru eða til lokaðs viðskiptamanns. Almennar verðupplýsingar geta enn birst þótt ekki sé hægt að reikna verð fyrir viðskiptamanninn. Ófullnægjandi uppsetning, VSK-uppsetning eða gengi geta einnig haft áhrif á útreikninginn.

Söluverðlistinn í dæminu er með virka línu fyrir alla viðskiptamenn, lágmarksmagn 1 og einingarverð 18.

![Virkur söluverðlisti þar sem einingarverð dæmavörunnar er 18.](/img/guides/is-is/items-prices-number-series-price.png)

## Skoða næsta númer eða taka það {#check-a-number-or-take-it}

Taktu skýrt fram hvað þú vilt gera. Að **skoða** næsta númer notar það hvorki né tekur það frá. Að **taka** númer færir númeraröðina áfram samkvæmt númerareglum Business Central. Sjálfgefið er aðeins að skoða númerið.

1. Opnaðu **Númeraröð** og línur raðarinnar. Athugaðu upphafsdagsetningu, upphafs- og lokanúmer, aukningu og síðasta númer sem var notað.
2. Biddu um að skoða næsta númer fyrir viðkomandi dagsetningu. Númerið er ekki tekið frá fyrir þig.
3. Biddu aðeins um að taka númer þegar þú þarft að úthluta því. Annar notandi gæti þá þegar hafa tekið númerið sem þú sást áður.
4. Endurnýjaðu línur númeraraðarinnar og yfirfarðu niðurstöðuna eftir að númer hefur verið tekið.

Að taka númer stofnar ekki skjal. Ef þú tekur númer aftur getur annað númer verið notað. Ef svarið berst ekki skaltu því skoða númeraröðina og niðurstöðuna áður en þú endurtekur beiðnina. Ekki er hægt að sækja númer úr röð sem leyfir eingöngu handvirk númer eða hefur ekkert tiltækt númer fyrir viðkomandi dagsetningu. Dagsetningaröð, aukning og heimild til bila í númerum fylgja reglum Business Central.

Áður en númer er tekið eru **Síðasta notað nr.** og **Síðast notað dags.** auð fyrir þessa nýju númeraröð.

![Númeraröð áður en númer er tekið, með upphafsnúmerið DOC0001.](/img/guides/is-is/items-prices-number-series-series-before.png)

![Númeraraðarlína áður en númer er tekið, þar sem síðasta notaða númer er autt.](/img/guides/is-is/items-prices-number-series-lines-before.png)

Eftir að eitt númer hefur verið tekið sýna báðar síðurnar **DOC0001** sem síðasta notaða númerið. Ef næsta númer er skoðað nú fæst **DOC0002**, án þess að það sé tekið.

![Númeraröð eftir úthlutun, þar sem DOC0001 er síðasta notaða númerið.](/img/guides/is-is/items-prices-number-series-series-after.png)

![Númeraraðarlína eftir úthlutun, með DOC0001 og dagsetningunni þegar það var tekið.](/img/guides/is-is/items-prices-number-series-lines-after.png)

## Dæmi um fyrirmæli {#example-prompts}

Skiptu dæmaheitunum og dagsetningunni út fyrir þín eigin gögn og afhendingardag. Síðustu fyrirmælin taka númer úr röðinni en stofna ekki skjal.

- „Hversu mikið er til af Docs Test Item í birgðageymslunni Docs Test Location?“
- „Getum við afhent 10 einingar af Docs Test Item úr Docs Test Location 10. desember 2026? Útskýrðu muninn á birgðum og tiltæku magni.“
- „Hvað kostar ein eining af Docs Test Item fyrir Docs Test Customer 10. desember 2026 og er verðið með VSK?“
- „Skoðaðu næsta númer í númeraröðinni Docs Test Numbers fyrir 10. desember 2026 án þess að taka það.“
- „Taktu eitt númer úr númeraröðinni Docs Test Numbers fyrir 10. desember 2026 og segðu mér hvaða númer var notað.“

## Takmarkanir og næstu skref {#limits-and-next-steps}

Fyrirspurnir um birgðir, framboð og verð lesa fyrirliggjandi gögn. Þær bóka ekki færslur, bæta ekki á birgðir, taka ekki frá vörur og staðfesta ekki söluverð. Úthlutun númers er annars eðlis: hún breytir stöðu númeraraðar þótt ekkert skjal sé stofnað.

Um breytingar á birgðum er fjallað í [Undirbúa og yfirfara færslubækur](../journal-preparation.md). Önnur verkefni eru undir [Hefðbundnum ferlum](./index.md). Stjórnandi getur skoðað [Heimildir](/documentation/end-customers/permissions/) ef aðgerð er ekki tiltæk.
