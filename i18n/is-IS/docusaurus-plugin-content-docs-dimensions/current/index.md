---
id: index
title: "Bifröst víddir"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Finndu bókaðar færslur og bókuð skjöl eftir víddum, forskoðaðu og framkvæmdu víddaleiðréttingar og afturkallaðu þær úr aðstoðarmanni eða samþættingu."
---

# Bifröst víddir

Bifröst víddir gerir fjármálateymum kleift að leiðrétta víddir á bókuðum færslum og bókuðum skjölum í Business Central úr aðstoðarmanni eða samþættingu. Finndu færslurnar sem á að leiðrétta, forskoðaðu leiðréttinguna með víddareglum Business Central, framkvæmdu hana með leiðréttingarskrá og afturkallaðu hana ef þarf. Aðeins víddirnar breytast: fjárhæðir, dagsetningar og reikningar haldast eins og þau voru bókuð.

:::tip[Dæmi um fyrirmæli]
„Sýndu uppsetningu víddaleiðréttinga fyrir þetta fyrirtæki: hvort ástæða sé áskilin, hvaða víddir séu lokaðar og hvenær leiðréttingar keyri í bakgrunni.“
:::

Viðbótarforrit ofan á [Bifröst Foundation](/foundation/). Nýr í Bifröst? Byrjaðu á [Hvernig Bifröst virkar](/documentation/how-it-works/).

## Notkunarleiðbeiningar {#usage-guide}

- [Finna og leiðrétta víddir á bókuðum færslum](./usage/correct-dimensions.md)
- [Afturkalla víddaleiðréttingu](./usage/undo-correction.md)

## Hvað þú getur gert {#what-you-can-do}

- **Finna bókaðar færslur og skjöl** eftir fylgiskjalsnúmeri, bókunardegi, upprunanúmeri eða núverandi víddum, þar á meðal færslur þar sem vídd vantar. Leitaðu í einni töflu, eða leitaðu að fylgiskjalsnúmeri í öllum studdum töflum. Biddu um skjalalínurnar þegar þú þarft þær. Leit breytir engu.
- **Forskoða leiðréttingu.** Tilgreindu færslurnar eða skjölin og víddirnar sem á að setja eða fjarlægja. Þú sérð gömlu og nýju víddirnar í hverri línu, hvaða línur yrðu leiðréttar, sniðgengnar eða hafnað og hvers vegna, og samtölur. Breyting á skjalhaus nær til lína hans og, þegar valið er eftir fylgiskjalsnúmeri, til færslna skjalsins. Lína eða færsla með eigin víddir, aðrar en á hausnum, er sniðgengin. Þegar valið er eftir fylgiskjalsnúmeri og línu skjalsins er hafnað er öllu skjalinu hafnað nema þú leyfir leiðréttingu að hluta. Forskoðun breytir engum færslum.
- **Framkvæma forskoðaða leiðréttingu.** Aðeins línur sem forskoðunin merkti leiðréttanlegar eru skrifaðar. Forritið setur nýja víddarsettið og alvíddar- og flýtivíddarsvæðin á hverja línu og skráir hverja línu. Þegar fjárhagsfærslur breytast eru greiningarsýnir sem innihalda breytta vídd uppfærðar.
- **Keyra stóra leiðréttingu í bakgrunni.** Yfir mörkum bakgrunnsvinnslu er leiðréttingin skráð í keyrslu og skrifuð í lotum. Þú færð leiðréttingarnúmerið strax og fylgist með henni í leiðréttingarsögunni.
- **Lesa leiðréttingarsöguna.** Listaðu leiðréttingar, nýjustu fyrst, eftir stöðu, notanda og dagsetningu, eða opnaðu eina með fjölda lína eftir töflum og, sé þess óskað, gömlu og nýju víddunum í hverri línu.
- **Afturkalla leiðréttingu.** Gömlu víddirnar eru settar aftur á allar skráðar línur og afturköllunin er skráð sem ný leiðrétting sem einnig má afturkalla.
- **Lesa og breyta uppsetningunni.** Stilltu mörk bakgrunnsvinnslu, ákveddu hvort hver leiðrétting þurfi ástæðu og haltu lista yfir víddir sem leiðréttingar mega ekki breyta. Uppsetningin er fyrir hvert fyrirtæki.

Forritið vinnur á bókuðum færslum, til dæmis fjárhags-, viðskiptamanna-, lánardrottna-, bankareiknings-, birgða-, virðis-, eigna-, forða-, verk- og þjónustufærslum, og á bókuðum skjölum, til dæmis sölu- og innkaupareikningum, kreditreikningum, afhendingum og móttökum, millifærslum, þjónustuskjölum, útgefnum innheimtubréfum og vaxtareikningum. Töflu sem tilheyrir forriti sem er ekki uppsett er sleppt.

## Áður en þú byrjar {#before-you-start}

1. Fylgdu [Settu upp](/setup/) til að undirbúa Foundation og tengja aðstoðarmann þinn eða samþættingu.
2. Settu upp Bifröst víddir á Business Central 28.0 eða nýrri með Bifröst Foundation 28.0.26.0 eða nýrri. Það er enginn sérstakur rofi.
3. Biddu kerfisstjórann um heimildirnar sem þú þarft:
   - `BIFROST DIMRead ori` finnur færslur, forskoðar leiðréttingar og les leiðréttingarsöguna og uppsetninguna. Hún getur engu breytt.
   - `BIFROST DIMFull ori` bætir við framkvæmd og afturköllun leiðréttinga og breytingum á uppsetningu.
   - `BIFROST Read ori` og `BIFROST Full ori` í Foundation innihalda þessar heimildasamstæður.
   - Hvorug heimildasamstæðan veitir aðgang að bókuðum gögnum Business Central. Til að finna eða forskoða bókaðar færslur og skjöl þarftu líka eigin lestrarheimild í Business Central, til dæmis `D365 READ`.
4. Yfirfarðu uppsetninguna. Sjálfgefið þarf hver leiðrétting ástæðu og leiðréttingar yfir 500 línum keyra í bakgrunni. Bættu víddum sem aldrei má leiðrétta á læsta listann.
5. Prófaðu leiðréttingu fyrst með sýnigögnum og yfirfarðu niðurstöðurnar í Business Central.

## Yfirfarðu áður en þú leiðréttir {#review-before-correcting}

Leiðrétting breytir bókuðum gögnum. Forskoðaðu hana fyrst og athugaðu hverja línu:

- **Sannprófun.** Línu er hafnað þegar vídd eða gildi er ekki til eða er læst, gildið er ekki af gerðinni Venjulegt, nýja víddarsettið brýtur reglur um víddasamsetningar, eða sjálfgefnar víddareglur reiknings eða uppruna (Kóði skylda, Sami kóði, Enginn kóði) eru ekki uppfylltar.
- **Læstur listi.** Vídd á læstum lista forritsins, eða sem er læst fyrir víddaleiðréttingu í eigin uppsetningu víddaleiðréttinga í Business Central, er ekki hægt að breyta. Forritið les lista Business Central en breytir honum aldrei.
- **Forskoðun rennur út.** Hún gildir í 30 mínútur og aðeins á meðan valdar línur eru óbreyttar. Ef víddir línu breytast í millitíðinni er framkvæmdinni hafnað og þú forskoðar aftur.
- **Stærðarmörk.** Forskoðun nær að hámarki til 5.000 lína nema þú biðjir um önnur mörk. Þrengdu valið ef henni er hafnað.
- **Ástæða.** Þegar uppsetningin krefst ástæðu er forskoðun, framkvæmd eða afturköllun án hennar hafnað.
- **Heil skjöl.** Þegar valið er eftir fylgiskjalsnúmeri hafnar ein höfnuð lína allri beiðninni og engu er skrifað eða skráð. Þú getur í staðinn leyft leiðréttingu að hluta: aðeins línur sem standast eru leiðréttar og skjalið heldur þá ólíkum víddum á ólíkum línum. Notaðu sama val í forskoðun og framkvæmd. Val á einstökum færslum er athugað línu fyrir línu.
- **Bókunartímabil.** Línum með bókunardagsetningu utan leyfilegs bókunartímabils er hafnað. Tímabilið kemur úr **Uppsetning fjárhags**, eða úr eigin tímabili þínu í **Uppsetning notanda** þegar það er skráð þar. Synjunin nefnir dagsetninguna og tímabilið. Opnaðu tímabilið eða leiðréttu aðeins línur innan þess.
- **Villur í beiðni.** Öll röng gildi í beiðni eru tilkynnt í einu, með gildinu sem var sent og því sem var vænst, svo þú getir lagað þau saman.

Ef framkvæmd mistekst:

- **Við eða undir mörkum bakgrunnsvinnslu** fer leiðréttingin fram í einu lagi. Villa afturkallar hana alla og nefnir línuna.
- **Í bakgrunni** er hver lota vistuð þegar hún er skrifuð. Ef lota mistekst er leiðréttingin merkt Mistókst með villunni, og loturnar sem þegar voru skrifaðar haldast leiðréttar og skráðar. Afturköllun setur þær til baka.

Afturköllun er hafnað, og engu er skrifað, þegar:

- leiðréttingin er enn í keyrslu eða hefur þegar verið afturkölluð;
- hún hefur engar skráðar línur;
- skráð lína er ekki lengur til eða hefur verið breytt með síðari leiðréttingu eða bókun (línurnar eru taldar upp). Afturkallaðu síðari leiðréttinguna fyrst, eða leiðréttu þær línur með nýrri forskoðun og framkvæmd;
- gömlu víddirnar nota læsta vídd eða gildi, eða vídd á læstum lista. Engin leið er fram hjá því;
- skráð lína hefur bókunardagsetningu utan leyfilegs bókunartímabils.

Forritið bætir engum síðum við. Yfirfarðu niðurstöðurnar á stöðluðum síðum, til dæmis **Fjárhagsfærslur**, **Viðskiptamannafærslur**, **Lánardrottnafærslur** og bókuðu skjölunum, með **Víddir** á færslu eða línu, og í greiningarsýnum. Leiðréttingarskráin er geymd í forritinu og lesin í gegnum leiðréttingarsöguna. Hún er aðskilin frá eigin síðu Business Central fyrir víddaleiðréttingar.

Næst: fylgdu [notkunardæmunum](./user-scenarios.md), eða lestu [útgáfuskýringarnar](/dimensions/release-notes/).
