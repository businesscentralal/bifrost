---
id: incoming-documents
title: "Skjöl á innleið frá upphafi til enda"
sidebar_label: "Skjöl á innleið"
sidebar_position: 2
sidebar_custom_props:
  top: true
description: "Afgreiddu alla reikninga sem berast í Business Central með aðstoðarmanninum þínum: rafræna reikninga frá Advania, InExchange, Unimaze og Centara, og reikninga í PDF, skönnun eða á ljósmynd sem breytt er í rafræna reikninga á Peppol BIS 3.0 sniði með UBL-myndun."
---

# Skjöl á innleið frá upphafi til enda

**Allir reikningar frá birgjum fara sömu leið, á hvaða formi sem þeir berast.** Ásamt
[Bifröst Foundation](/foundation/) gerir Bifröst Ísland DocEx aðstoðarmanninum þínum kleift að fara með skjal á
innleið frá fyrstu skrá að innkaupareikningi eða færslubókarlínum í Business Central. Rafrænn reikningur
frá Advania, InExchange, Unimaze eða Centara er lesinn eins og hann er. Reikningi sem berst sem PDF-skjal, skönnun eða ljósmynd er
fyrst breytt í rafrænan reikning á Peppol BIS 3.0 sniði með **UBL-myndun**, svo Business Central lesi
hann á sama hátt.

## Hvað hvort forrit gerir {#what-each-app-does}

| Forrit | Hvað það bætir við |
|---|---|
| **Bifröst Foundation** | Stofnar skjal á innleið úr skrá, bætir fleiri skrám við það, velur hver skráin er aðalskráin, les skjalið og skrár þess, og gerir úr því innkaupareikning, kreditreikning eða færslubókarlínur. |
| **Bifröst Ísland DocEx** | Sækir rafræna reikninga frá Advania, InExchange, Unimaze og Centara, myndar rafrænan UBL-reikning úr gögnum reiknings í PDF, skönnun eða á ljósmynd, finnur lánardrottin eftir kennitölu, varpar Peppol-kóðum og ákveður fjárhagsreikningana. |

## Áður en þú byrjar {#before-you-start}

- Ljúktu uppsetningunni á [síðu forritsins](/iceland-docex/#set-it-up): **Uppfæra BII
  gagnaskiptaskilgreiningar**, kennitala hvers lánardrottins í **Kennitala fyrirtækis**,
  [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/),
  [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/) og
  **Bókunaraðferð skjala á innleið** hjá hverjum lánardrottni.
- Notandinn eða þjónustan sem vinnur verkið þarf heimildasamstæðuna `BIFROST Full ori`.
- Til að breyta reikningum í PDF, skönnun eða á ljósmynd í rafræna reikninga þarftu aðstoðarmann sem getur lesið
  PDF-skrár og myndir. UBL-myndunin sjálf þarf hvorki samning við skjalaskiptanet né
  innskráningarupplýsingar.

## Verkferillinn {#the-workflow}

| Skref | Hvað gerist | Rafrænn reikningur frá neti | PDF, skönnun eða ljósmynd |
|---|---|---|---|
| 1 | **Sæktu skjalið inn.** Skjal á innleið er stofnað með skránni í viðhengi. | Rafræni reikningurinn er sóttur með XML-skránni og PDF-skjalinu. Skjal er aðeins sótt einu sinni. | Skráin er sett inn sem nýtt skjal á innleið, til dæmis úr tölvupósti eða skönnun. |
| 2 | **Gerðu rafrænan reikning úr því.** | Þarf ekki: XML-skráin er rafræni reikningurinn. | Aðstoðarmaðurinn les reikninginn og myndar hann sem rafrænan reikning á Peppol BIS 3.0 sniði. XML-skránni er bætt við sama skjal á innleið og hún verður aðalskrá þess; upprunalega skráin er áfram í viðhengi. |
| 3 | **Yfirfarðu það.** Lánardrottinn finnst eftir kennitölu, kóðum er varpað í gegnum BIS30 kóðavörpun, og upphæðin verður að stemma við heildarupphæð rafræna reikningsins með VSK. | | Berðu rafræna reikninginn saman við frumritið: lánardrottin, dagsetningar, línur, VSK og upphæð. |
| 4 | **Gerðu innkaupaskjalið.** | Innkaupareikningur eða kreditreikningur, eða færslubókarlínur þegar **Bókunaraðferð skjala á innleið** hjá lánardrottninum segir svo. Línur sem eru ekki vörur fá fjárhagsreikning úr VSK fjárhagsreikn.vörpun lánardrottins: úr línunni með sama VSK%, annars úr 0% línu lánardrottinsins, nema reikningur hennar sé með bakfærðan VSK. Ef hvorug er til ræður **Vörpun texta á reikning**. | Það sama. |
| 5 | **Yfirfarðu og bókaðu** innkaupaskjalið eða færslubókarlínurnar í Business Central eins og venjulega. | | |
| 6 | **Ljúktu málinu gagnvart birgjanum.** | Láttu skjalaskiptanetið vita að þú hafir tekið við skjalinu. Það er sérstakt skref hjá Advania, Unimaze og Centara og skjalið er áfram á lista netsins yfir skjöl sem bíða þar til það er gert. Hjá InExchange tekur þú skjalið af listanum á sama hátt, en InExchange sjálft fær ekkert að vita. Í gegnum Unimaze, Centara og InExchange getur þú líka látið birgjann vita að reikningurinn sé greiddur, eða hafnað honum með ástæðu. | Þarf ekki. |

## Á síðunum {#on-the-pages}

Forritið bætir nokkrum reitum og aðgerðum við síðurnar sem þú notar nú þegar. Það bætir ekki dálkum
við listann **Skjöl á innleið**.

| Síða | Það sem þú sérð |
|---|---|
| **Skjöl á innleið** | Aðgerðin **VSK fjárhagsreikn.vörpun**. Hún opnar vörpunina fyrir lánardrottininn á völdu skjali. |
| **Skjal á innleið** | **Kennitala lánardrottins**, kennitala birgis úr rafræna reikningnum, á eftir **VSK-númeri lánardrottins**. Sama aðgerðin **VSK fjárhagsreikn.vörpun**. |
| **Lánardrottnaspjald**, **Reikningsfærsla** | **Bókunaraðferð skjala á innleið**: **Innkaupaskjal** eða **Fjárhagsbók**. Aðgerðin **VSK fjárhagsreikn.vörpun** opnar vörpunina fyrir þennan lánardrottin. |
| **Lánardrottnalisti** | Dálkurinn **Bókunaraðferð skjala á innleið**. |
| **VSK fjárhagsreikn.vörpun lánardrottins** | **Nr. lánardrottins**, **Fjárhagsreikn.nr.**, **VSK%** (reiknað, ekki hægt að breyta) og **Lýsing**. Opnaðu hana úr **Uppsetning skjalaskipta** eða af lánardrottninum. |

![Skjöl á innleið með einum reikningi og skrá rafræna reikningsins.](/img/guides/is-is/iceland-docex-incoming-documents-list.png)

![Skjalið á innleið. Kennitala lánardrottins kemur úr rafræna reikningnum.](/img/guides/is-is/iceland-docex-incoming-documents-card.png)

![Lánardrottnaspjald, Reikningsfærsla. Bókunaraðferð skjala á innleið er Innkaupaskjal.](/img/guides/is-is/iceland-docex-incoming-documents-vendor.png)

![VSK fjárhagsreikn.vörpun lánardrottins, ein lína fyrir birginn.](/img/guides/is-is/iceland-docex-incoming-documents-vatmap.png)

**Bókunaraðferð skjala á innleið** ræður því hvað **Stofna skjal** býr til fyrir þann lánardrottin.
**Innkaupaskjal** býr til innkaupareikning eða kreditreikning. **Fjárhagsbók** býr til færslubókarlínur.
Línur sem eru ekki vörur fá fjárhagsreikning úr vörpuninni: úr línunni þar sem **VSK%** stemmir, annars
úr línu lánardrottinsins með 0%, nema reikningur þeirrar línu sé með bakfærðan VSK. Ef lánardrottinn á
hvoruga ræður **Vörpun texta á reikning**.
Fjárhagsreikningur í vörpuninni verður að hafa almennu bókunartegundina **Innkaup**, leyfa beina bókun
og má ekki vera lokaður.

## Frá fyrstu skrá að innkaupareikningi {#to-the-purchase-invoice}

1. Sæktu skjalið inn. Biddu aðstoðarmanninn að sækja það sem bíður hjá netinu þínu, eða settu PDF-skjal,
   skönnun eða ljósmynd inn sem nýtt skjal á innleið.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða reikningar bíða okkar hjá Unimaze? Sæktu þá inn sem skjöl á innleið.“

   :::

   Þegar skjal er sótt inn er aðeins skjalið á innleið stofnað. Ekkert innkaupaskjal er stofnað og
   netið fær ekkert að vita, og það er eins hjá Advania, InExchange, Unimaze og Centara.

2. Ef skjalið er PDF-skjal, skönnun eða ljósmynd skaltu biðja aðstoðarmanninn að gera rafrænan reikning
   úr því, og bera niðurstöðuna saman við frumritið.

   :::tip[Dæmi um fyrirmæli]

   „Skjal á innleið 1042 er reikningur á PDF-sniði. Gerðu rafrænan Peppol-reikning úr honum og bættu
   honum við skjalið. Sýndu mér síðan rafræna reikninginn við hlið PDF-skjalsins: lánardrottin, línur,
   VSK og upphæð.“

   :::

3. Opnaðu skjalið á innleið. Berðu **Kennitala lánardrottins** saman við kennitöluna á lánardrottninum.
   Ef enginn lánardrottinn stemmir skaltu stofna hann eða leiðrétta kennitöluna áður en þú heldur áfram.
4. Á lánardrottnaspjaldinu stillir þú **Bókunaraðferð skjala á innleið**. Láttu hana vera
   **Innkaupaskjal** þegar þú vilt innkaupareikning.
5. Fyrir kostnaðarlínur opnar þú **VSK fjárhagsreikn.vörpun** og bætir við einni línu fyrir hvert VSK%
   sem birgirinn notar. Veldu fjárhagsreikninginn. **VSK%** fyllist út frá lánardrottninum og
   reikningnum.
6. Stofnaðu innkaupaskjalið út frá skjalinu á innleið, á eigin spýtur eða með því að biðja
   aðstoðarmanninn. Upphæðin verður að stemma við heildarupphæð rafræna reikningsins með VSK, og
   VSK-prósenta hverrar línu verður að vera sú sama og VSK-prósenta fjárhagsreikningsins eða vörunnar.
   Ef upphæðin stemmir ekki hafnar Business Central skjalinu. Ef VSK-prósenta er önnur er ekkert
   innkaupaskjal stofnað, og villan nefnir línuna, fjárhagsreikninginn eða vöruna og báðar prósenturnar.
   Leiðréttu vörpunina eða rafræna reikninginn, eða settu annan VSK vörubókunarflokk á
   fjárhagsreikninginn eða vöruna, og stofnaðu skjalið aftur. Fjárhagsreikningur eða vara með 0% VSK er
   undantekningin: þá verður VSK línunnar hluti af kostnaðinum. Sjá [Gott að vita](#good-to-know) um
   bakfærðan VSK og afslætti.

   :::tip[Dæmi um fyrirmæli]

   „Gerðu innkaupareikninginn fyrir skjal á innleið 1042.“

   :::

   ![Innkaupareikningurinn sem stofnaður var út frá skjali á innleið. Rafræni reikningurinn og PDF-skjalið eru undir Skjalaskrár á innleið.](/img/guides/is-is/iceland-docex-incoming-documents-invoice.png)

7. Yfirfarðu innkaupareikninginn eða færslubókarlínurnar og bókaðu eins og venjulega.

## Svara birgjanum {#answer-the-supplier}

Þegar innkaupaskjalið eða færslubókarlínurnar hafa verið stofnaðar skaltu láta netið vita að þú hafir
tekið við rafræna reikningnum, ef hann kom um **Advania**, **Unimaze** eða **Centara**. Það er
sérstakt skref og skjalið er áfram á lista netsins yfir skjöl sem bíða þar til það er gert. Skjal sem
er enn á listanum er ekki sótt inn í annað sinn.

:::tip[Dæmi um fyrirmæli]

„Láttu Centara vita að við höfum tekið við reikningi 2026-118.“

:::

Í gegnum **Unimaze**, **Centara** og **InExchange** getur þú líka látið birgjann vita að reikningurinn hafi verið
greiddur, eða hafnað honum. Þegar þú hafnar skaltu gefa upp ástæðuna og hvað birgirinn á að gera.
Taflan í [Svara birgjanum](./usage/receive-with-playbook.md#answer-the-supplier) sýnir hvaða svör
hvert net flytur.

:::tip[Dæmi um fyrirmæli]

„Láttu birgjann vita í gegnum Unimaze að reikningur 2026-118 hafi verið greiddur.“

:::

Ef rafræni reikningurinn kom um **InExchange** skaltu biðja aðstoðarmanninn að merkja hann afgreiddan þegar
innkaupaskjalið eða færslubókarlínurnar hafa verið stofnaðar. Það er sérstakt skref og reikningurinn er
áfram á listanum yfir skjöl sem bíða þar til það er gert. Merkingin er aðeins geymd í fyrirtækinu þínu í
Business Central: InExchange fær ekkert að vita og staðan þar breytist ekki. Reikningur sem var
afgreiddur á vef InExchange er því áfram á listanum þar til þú merkir hann hér.

:::tip[Dæmi um fyrirmæli]

„Merktu reikning 2026-118 frá InExchange afgreiddan.“

:::

Í hvert sinn sem þú biður um reikningana sem bíða hjá InExchange skaltu segja aðstoðarmanninum frá hvaða
degi á að lesa. Annars sýnir listinn líka eldri reikninga sem þú hefur þegar bókað en ekki merkt afgreidda.

:::tip[Dæmi um fyrirmæli]

„Hvaða reikningar bíða okkar hjá InExchange, mótteknir frá 1. janúar 2027?“

:::

Í gegnum InExchange getur þú aðeins látið birgjann vita að reikningur sé greiddur, eða hafnað honum, ef
birgirinn tekur við reikningssvörum á Peppol. Annars er ekkert sent og þú hefur samband við birginn á
annan hátt. Höfnun er endanleg: eftir hana er hvorki hægt að hafna skjalinu aftur né tilkynna það greitt.
Sendu fyrsta svarið í prófunarumhverfi InExchange og athugaðu hjá birgjanum að það hafi borist.

Ef ekki er hægt að sýna skjal úr innhólfi **Centara** á listanum sýnir aðstoðarmaðurinn þér villuna.
Skjalið er áfram í innhólfinu þar til þú ákveður að merkja það móttekið, og aðstoðarmaðurinn getur
geymt afrit af því fyrst.

PDF-skjal, skönnun eða ljósmynd á ekkert net að svara.

Um það að láta keðju sækja skjölin og svara birgjanum eftir tímaáætlun, sjá
[Taka á móti rafrænum skjölum með keðju](./usage/receive-with-playbook.md).

## UBL-myndun {#ubl-rendering}

UBL-myndun skrifar viðskiptaskjal sem UBL XML úr gögnum sem þú eða aðstoðarmaðurinn þinn leggið til.
Hún notar Peppol BIS 3.0 þegar þú nefnir ekki snið. Þú getur líka beðið um Peppol BIS 2.0 eða eldra
íslenska sniðið, IS e-reikningur BII1. Hún myndar reikninga og kreditreikninga, reikningssvör, pantanir og pöntunarsvör,
afhendingarseðla, og yfirlit og greiðslutilkynningar. Innkaupapöntun er hægt að mynda beint úr Business Central.

- **Afhendingarseðill er til í tveimur sniðum.** Þú getur myndað hann sem Peppol BIS 3.0, sem er notað þegar
  þú nefnir ekki snið, eða sem Peppol BIS 2.0. IS e-reikningur BII1 á engan afhendingarseðil: beiðni um hann er
  hafnað áður en nokkuð er skrifað eða geymt.
- **Afhendingarseðill þarf engan gjaldmiðil** (frá útgáfu 28.0.3), hvorki á Peppol BIS 3.0 né Peppol BIS 2.0 sniði.
  Ef þú gefur upp gjaldmiðil er tekið við honum, en hann er hvorki yfirfarinn né skrifaður í skrána.
  Reikningssvar þarf heldur engan gjaldmiðil, né heldur pöntunarsvar á IS e-reikningur BII1 sniði (frá útgáfu
  28.0.3). Ef þú gefur upp gjaldmiðil fyrir slíkt svar er tekið við honum, en hann er ekki skrifaður í skrána.
  Fyrir öll önnur skjöl þarf áfram að gefa upp gjaldmiðil þegar gögnin koma frá þér. Pöntun sem er mynduð beint úr
  innkaupapöntun í Business Central fær gjaldmiðil innkaupapöntunarinnar, eða staðbundna gjaldmiðilinn þegar
  innkaupapöntunin tilgreinir engan.
- **Afhendingarseðli er hafnað þegar eitthvert þessara gilda vantar** (frá útgáfu 28.0.3). Á Peppol BIS 3.0
  sniði: rafrænt heimilisfang viðskiptamannsins og í hverri línu afhent magn, einingu þess, vörunúmer seljanda
  og númer pöntunarlínunnar sem er afhent. Á Peppol BIS 2.0 sniði: afhent magn í hverri línu. Í höfnuninni
  kemur fram hvert þeirra vantar og ekkert er myndað eða vistað.
- Yfirlit og greiðslutilkynning eru aðeins til á Peppol BIS 3.0 sniði. Peppol BIS 2.0 og IS e-reikningur BII1
  er hafnað áður en nokkuð er skrifað eða vistað.
- Reikningssvar getur verið á Peppol BIS 3.0 eða Peppol BIS 2.0 sniði. IS e-reikningur BII1 er hafnað á sama
  hátt, áður en nokkuð er skrifað eða vistað.
- **Hvaða tegundir reikninga og kreditreikninga þú getur myndað fer eftir sniðinu sem þú velur.** Peppol BIS 3.0
  leyfir ekki allar tegundir:
  - Reikning eða kreditreikning sem kaupandinn gefur út fyrir hönd seljandans (e. self-billing) er ekki hægt að
    mynda á Peppol BIS 3.0 sniði.
  - Hlutareikningur er aðeins samþykktur á Peppol BIS 3.0 sniði þegar báðir aðilar eru þýskir.
  - Leiðréttur reikningur er aðeins samþykktur á Peppol BIS 3.0 sniði þegar báðir aðilar eru þýskir eða báðir
    slóvakískir.

  Tegund sem valda sniðið leyfir ekki fyrir þessa aðila er hafnað með skilaboðum sem segja hvað er leyft, áður
  en nokkuð er myndað eða vistað. Aðstoðarmaðurinn þinn getur lesið nákvæman lista fyrir hvert snið í hjálp
  uppsetta forritsins.
- Pöntunarsvar, vörulisti og reikningssvar á Peppol BIS 3.0 sniði nota auðkennin sem Peppol gefur út fyrir
  viðkomandi skjal. Vörulisti á IS e-reikningur BII1 eða Peppol BIS 2.0 sniði og reikningssvar á Peppol BIS 2.0
  sniði nota auðkenni þess sniðs.
- **UBL-útgáfan fylgir sniðinu sem þú velur.** BII1-skrá tilgreinir UBL 2.0 efst; Peppol-sniðin tvö
  tilgreina ekki UBL-útgáfu. Útgáfa sem fylgir gögnunum breytir þessu ekki.
- **Þegar þú myndar vörulista er útgáfan sem fylgir gögnunum útgáfa vörulistans sjálfs.** Hún er 1 þegar
  þú gefur enga útgáfu upp.
- **Vörulisti á Peppol BIS 3.0 sniði sýnir birgjann og viðskiptamanninn með skráðu heiti þeirra,** því að Peppol
  hefur engan sérstakan reit fyrir annað heiti aðila í vörulista. Skráða heitið er notað þegar þú gefur það upp,
  annars venjulegt heiti aðilans. Vörulistar á Peppol BIS 2.0 og IS e-reikningur BII1 sniði sýna áfram venjulegt
  heiti aðilans.
- **Reikningur eða kreditreikningur á Peppol BIS 3.0 sniði ber skráð heiti birgjans og viðskiptamannsins.**
  Skráða heitið er notað þegar þú gefur það upp, annars venjulegt heiti aðilans. Þegar birgirinn eða
  viðskiptamaðurinn hefur hvorugt heitið er skjalið samt myndað og í svarinu er viðvörun um hvern aðila sem
  hefur ekkert heiti, því að viðtakandinn gæti hafnað skjalinu. Þetta á aðeins við um Peppol BIS 3.0: á Peppol
  BIS 2.0 og IS e-reikningur BII1 sniði er skráða heitið aðeins skrifað þegar þú gefur það upp.
- **Vörulisti getur sagt til um hve lengi hann gildir** (frá útgáfu 28.0.3). Gefðu upp fyrsta dag tímabilsins,
  síðasta daginn eða báða og þeir eru skrifaðir í vörulistann. Peppol BIS 3.0 þarf að minnsta kosti aðra
  dagsetninguna. Peppol BIS 2.0 og IS e-reikningur BII1 myndast líka án gildistíma.
- **Vörulista er hafnað í þessum þremur tilvikum** og ekkert er myndað eða vistað:
  - Á vörulista á Peppol BIS 3.0 sniði vantar báðar dagsetningarnar. Það á líka við um vörulista sem er myndaður
    beint úr innkaupapöntun, því að hún hefur engan gildistíma: leggðu þá til gögn vörulistans ásamt gildistíma.
  - Ekki er hægt að lesa dagsetningu, í öllum sniðunum þremur.
  - Tímabilinu lýkur áður en það hefst, í öllum sniðunum þremur.

  :::tip[Dæmi um fyrirmæli]

  „Búðu til Peppol-vörulista úr verðlistanum í viðhenginu sem gildir frá 1. janúar 2027 til 31. desember 2027. Ekki senda hann.“

  :::

- **Hún keyrir í Business Central og sendir ekkert.** Að senda myndaðan reikning á skjalaskiptanet er
  sérstakt skref sem þú biður um.
- **Gögnin eru yfirfarin áður en XML-skráin er skrifuð:** aðilar, línur og Peppol-kóðar. XML-skrána er
  hægt að geyma sem viðhengi á skjali í Business Central eða sem skjal á innleið.
- **Þú gefur upphæðir reiknings upp á sama hátt fyrir öll sniðin þrjú.** Gefðu heildarupphæð með VSK upp án
  sléttunar. Upphæð til greiðslu er sú heildarupphæð, að frádreginni fyrirframgreiðslu ef hún er til staðar, að
  viðbættri sléttun. Sléttunin getur verið neikvæð.
- **Sniðin sýna sléttunina á ólíkan hátt.** Peppol BIS 3.0 sýnir hana aðskilda frá heildarupphæð með VSK.
  Peppol BIS 2.0 og BII1 telja hana með í þeirri heildarupphæð. Upphæð til greiðslu er sú sama í öllum þremur.
- **Gefðu upphæð til greiðslu upp þegar fyrirframgreiðsla eða sléttun er á reikningi.** Ef þú sleppir bæði
  samtölu lína og upphæð til greiðslu reiknar Peppol BIS 3.0 upphæð til greiðslu aðeins út frá línum og VSK,
  án fyrirframgreiðslu og sléttunar. Eldri sniðin tvö taka tillit til beggja þegar sléttun er á reikningnum.
- **Pöntun sem er mynduð úr gögnum sem þú leggur til inniheldur gjöld og afslætti á pöntunina í heild,** til dæmis
  flutningsgjald eða pöntunarafslátt. Hvert gjald og hver afsláttur er skrifaður með ástæðu sinni og samtölurnar taka tillit
  til þeirra, í öllum sniðunum þremur. Fyrirframgreiðsla og sléttun geta aðeins fylgt pöntun á Peppol BIS 3.0 sniði.
- **Sleppa má samtölum gjalda og afslátta í slíkri pöntun.** Þegar samtölu er sleppt eða hún er núll er hún
  reiknuð út frá einstökum færslum. Ef þú gefur aðrar samtölur upp verða þær að taka tillit til gjaldanna og afsláttanna.
- **VSK af gjaldi er ekki reiknaður.** Gefðu VSK pöntunarinnar upp, með VSK-stofni sem inniheldur gjaldið.
- **Á Peppol BIS 3.0 sniði geta gjöld og afslættir líka verið á einstökum línum slíkrar pöntunar.** Hvert gjald og hver
  afsláttur er skrifaður á sína línu með ástæðu, sem er gefin upp sem texti eða kóði. Nettóupphæð línunnar sem þú gefur upp
  þarf þegar að taka tillit til þeirra. Þau teljast ekki með í samtölum gjalda og afslátta pöntunarinnar. Pantanir á
  Peppol BIS 2.0 og BII1 sniði geta ekki innihaldið þau.
- **Pöntun sem er mynduð úr gögnum sem þú leggur til er hafnað þegar ekki er hægt að skrifa upphæðir hennar rétt.** Ekkert
  er myndað eða vistað og svarið nefnir reitinn sem þarf að leiðrétta. Í öllum sniðunum þremur er pöntun hafnað þegar
  eitthvað af þessu á við:
  - Samtala gjalda er ekki núll og er önnur en summa gjaldanna.
  - Samtala afslátta er ekki núll og er önnur en summa afsláttanna.
  - Texta með ástæðu vantar á gjald eða afslátt á pöntunina í heild.
  - Upphæð gjalds eða afsláttar er neikvæð, á línu eða á pöntuninni í heild.
  - Ekki er hægt að lesa gildi fyrir gjald, afslátt eða fyrirframgreiðslu, til dæmis upphæð sem er ekki tala.

  Á Peppol BIS 3.0 sniði er pöntun einnig hafnað þegar eitthvað af þessu á við:
  - Gjald eða afsláttur vísar í línu sem er ekki í pöntuninni.
  - Upphæð vantar á gjald eða afslátt á línu. Núll er samþykkt.
  - Bæði texta með ástæðu og ástæðukóða vantar á gjald eða afslátt á línu.
  - Fyrirframgreiðslan er hærri en heildarupphæð með VSK að viðbættri sléttun.

  Á Peppol BIS 2.0 og BII1 sniði er pöntun einnig hafnað þegar eitthvað af þessu á við:
  - Gjald eða afsláttur er á línu.
  - Fyrirframgreiðsla er á pöntuninni.
  - Sléttun er á pöntuninni.

  Fyrirframgreiðsla eða sléttun sem er sleppt eða er núll er samþykkt í öllum sniðum. Þessar reglur um gjöld, afslætti og
  fyrirframgreiðslu eiga aðeins við um pantanir sem eru myndaðar úr gögnum sem þú leggur til. Þær eiga ekki við um
  innkaupapöntun sem er mynduð beint úr Business Central, né um pöntunarsvör, vörulista eða reikninga.
- **Pöntun sem er mynduð beint úr innkaupapöntun sýnir línuafsláttinn.** Á Peppol BIS 3.0 sniði sýnir línan umsamið
  einingarverð fyrir línuafslátt, afsláttinn sem sérstaka upphæð og nettóupphæð línunnar. Einingarverðið og afslátturinn
  eru bæði sýnd án VSK, einnig þegar verð á innkaupapöntuninni eru með VSK. Eldri sniðin tvö sýna einingarverðið fyrir
  afslátt og nettóupphæð línunnar, án sérstaks línuafsláttar.
- **Hún getur vísað í fyrri reikninga.** Reikningur, kreditreikningur eða leiðréttur reikningur getur tilgreint einn
  eða fleiri fyrri reikninga, hvern með númeri og útgáfudegi ef hann er þekktur. Þegar þeir eru fleiri en einn
  skaltu gefa hverjum sitt raðnúmer; tilvísanirnar eru skrifaðar í hækkandi röð raðnúmera. Tilvísun sem er
  ófullnægjandi, ógild eða af gerð sem ekki er studd er hafnað áður en nokkuð er myndað eða geymt.
- **Tilvísun í reikning er aðskilin frá pöntunartilvísun.** Þegar þú tilgreinir fyrri reikning er pöntunartilvísunin
  áfram aðeins tilvísun í pöntun. Þegar kreditreikningur tilgreinir engan fyrri reikning er pöntunartilvísunin
  sem þú gefur upp einnig notuð sem tilvísun hans í reikning. Þetta á aðeins við um kreditreikninga, ekki reikninga eða leiðrétta reikninga.
- **Reikningssvar (Invoice Response) nefnir reikninginn sem það svarar,** eftir númeri, dagsetningu og
  tegund. Dagsetning reiknings er aðskilin frá dagsetningu svarsins. Svar við kreditreikningi verður að
  segja að skjalið sé kreditreikningur.
- **Svarið getur borið ástæður og umbeðnar aðgerðir.** Hverri ástæðu og hverri umbeðinni aðgerð má fylgja
  texti. Textanum má sleppa, nema með ástæðunni „greitt að hluta“: henni verður að fylgja texti og hana má
  aðeins nota þegar staða svarsins er „greitt“. Ef skilyrt samþykki, fyrirspurn eða höfnun gefur enga ástæðu er ástæðan „annað“.
- **Í reikningssvari á Peppol BIS 3.0 sniði þurfa bæði fyrirtækin rafrænt heimilisfang og nafn.** Birgir og viðskiptamaður
  þurfa hvort tveggja.
- **Reikningssvar þarf ekki reikningslínur.** Hægt er að mynda svarið án þeirra. Línur sem þú tekur með eru
  samt yfirfarnar.
- **Svari sem ekki er hægt að nota er hafnað áður en nokkuð er stofnað eða vistað.** Það á við um stöðu sem
  sniðið þekkir ekki, svar án reikningsnúmers eða ástæðu sem er ekki gild.
- **Í eldra íslenska sniðinu getur pöntunarsvar aðeins samþykkt pöntunina í heild eða hafnað henni í heild.**
  BII1-pöntunarsvar verður að tilgreina pöntunina sem það svarar og höfnun verður að tilgreina ástæðuna. Í skránni
  eru engar pöntunarlínur, enginn gjaldmiðill og engar afhendingarupplýsingar. Hún er mynduð úr gögnum sem þú leggur
  til, þar á meðal pöntunarnúmerinu, ekki beint úr innkaupapöntun. Svari án pöntunarnúmers, höfnun án ástæðu og svari
  með breytingum eða lofuðum afhendingardegi er hafnað með skilaboðum sem segja hvað þarf að leiðrétta, áður en
  nokkuð er myndað eða geymt. Notaðu annað hvort Peppol-sniðanna til að svara með breytingum eða senda lofaðan
  afhendingardag.
- **Segðu hvers konar skjali viðhengið tilheyrir.** Þegar XML-skráin er geymd sem viðhengi á óbókuðu sölu- eða
  innkaupaskjali þarf að tilgreina tegund skjalsins: tilboð, pöntun, reikningur, kreditreikningur, standandi pöntun
  eða vöruskilapöntun. Viðhengið er þá vistað á því skjali. Beiðni án tegundar, eða með tegund sem er ekki til, er
  hafnað áður en XML-skráin er mynduð eða geymd. Beiðni án tegundar var áður samþykkt og viðhengið vistað eins og
  skjalið væri tilboð. Beiðni sem tilgreinir tegund fyrir aðrar færslur, þar á meðal bókuð skjöl, er hafnað.
- **Hún er aðeins jafn rétt og gögnin sem hún fær.** Þegar gögnin koma úr PDF-skjali, skönnun eða ljósmynd skaltu bera
  rafræna reikninginn saman við frumritið áður en þú gerir innkaupaskjalið.

## Gott að vita {#good-to-know}

- Business Central hafnar skjali þar sem upphæðin stemmir ekki við heildarupphæð rafræna reikningsins með VSK.
  Lagaðu vörpunina eða rafræna reikninginn og vinndu skjalið aftur.
- Ekkert innkaupaskjal er stofnað þegar VSK-prósenta línu eða gjalds er önnur en VSK-prósenta
  fjárhagsreikningsins eða vörunnar. Villan nefnir línuna, fjárhagsreikninginn eða vöruna og báðar
  prósenturnar. Veldu annan fjárhagsreikning í vörpuninni, eða settu annan VSK vörubókunarflokk á
  fjárhagsreikninginn eða vöruna. Þegar fjárhagsreikningurinn eða varan er með 0% VSK er skjalið stofnað
  og VSK verður hluti af kostnaðinum. Fjárhagsreikningur eða vara með bakfærðan VSK tekur aðeins við
  línum með 0% VSK: lína með VSK stöðvar skjalið og þá nefnir villan bakfærðan VSK í stað seinni
  prósentunnar.
- Sumar línur og sum skjöl eru ekki athuguð á þennan hátt: lína án VSK-prósentu, skjöl lánardrottna þar sem skjölin
  verða að færslubókarlínum, og öll skjöl í fyrirtæki án VSK-númers.
  Reglurnar um afslætti hér á eftir gilda ekki heldur um þessi skjöl.
- Gjald á öllum reikningnum, til dæmis flutningsgjald, notar VSK-prósentuna sem línurnar eiga
  sameiginlega þegar ekki er hægt að lesa VSK-prósentu gjaldanna úr rafræna reikningnum eða þegar hana
  vantar á eitthvert gjaldanna. Ef línurnar hafa enga sameiginlega VSK-prósentu er ekkert innkaupaskjal
  stofnað, jafnvel þótt fjárhagsreikningur gjaldsins sé með réttan VSK. Villan nefnir hvert slíkt gjald.
  Stofnaðu innkaupaskjalið handvirkt eða biddu birginn um rafrænan reikning með VSK-prósentu á hverju
  gjaldi. Ef þú notar eigin gagnaskiptaskilgreiningu verður hún að lesa VSK-prósentu hvers gjalds.
- Afsláttur af öllum reikningnum fer aðeins á línur með sömu VSK-prósentu og afslátturinn. Þegar
  afslættir á reikningnum eru með fleiri en eina VSK-prósentu eru afslættir hverrar prósentu lagðir
  saman og þeim skipt á línurnar með þá prósentu, í hlutfalli við upphæð hverrar línu að frádregnum
  línuafslætti. Gjöld og línur án VSK-prósentu fá engan hluta af afslættinum. Þegar fjárhagsreikningurinn eða varan er
  með 0% VSK er afslátturinn með VSK, eins og kostnaðurinn.
- Ekkert innkaupaskjal er stofnað þegar engin lína er með sömu VSK-prósentu og afsláttur, eða þegar
  afsláttur, eða hluti hans, er án VSK-prósentu og línurnar eru ekki allar með sömu VSK-prósentu. Séu
  afslættirnir með fleiri en eina VSK-prósentu er það heldur ekki stofnað ef einn þeirra er neikvæður
  eða ef þeir stemma ekki við heildarafslátt rafræna reikningsins. Stofnaðu þá innkaupaskjalið
  handvirkt. Ef þú notar eigin gagnaskiptaskilgreiningu verður hún að lesa upphæð hvers afsláttar;
  annars stöðvast reikningur með afslætti á fleiri en einni VSK-prósentu.
- Þegar afslættir á reikningnum eru með fleiri en eina VSK-prósentu og þú breytir línu á
  innkaupaskjalinu eftir á reiknar Business Central afsláttinn upp á nýtt og getur fært hann á milli
  lína með ólíkar VSK-prósentur. Athugaðu afsláttinn áður en þú bókar.
- Skjal á innleið heldur öllum skrám sínum. Upprunalega PDF-skjalið, skönnunin eða ljósmyndin er áfram á því eftir að
  rafræna reikningnum er bætt við, svo þú sérð alltaf hvað birgirinn sendi.
- Allt keyrir sem sá sem kallar, innan þeirra marka sem kerfisstjórinn setur, og hvert kall er skráð á
  **Bifröst skilaboð**.
