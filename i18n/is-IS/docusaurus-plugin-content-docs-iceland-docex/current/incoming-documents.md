---
id: incoming-documents
title: "Skjöl á innleið frá upphafi til enda"
sidebar_label: "Skjöl á innleið"
sidebar_position: 2
sidebar_custom_props:
  top: true
description: "Afgreiddu alla reikninga sem berast í Business Central með aðstoðinni: rafræna reikninga frá Advania og Unimaze, og reikninga í PDF, skönnun eða á ljósmynd sem breytt er í rafræna reikninga á Peppol BIS 3.0 sniði með UBL-myndun."
---

# Skjöl á innleið frá upphafi til enda

**Allir reikningar frá birgjum fara sömu leið, á hvaða formi sem þeir berast.** Ásamt
[Bifröst Foundation](/foundation/) gerir Bifröst Ísland DocEx aðstoðinni kleift að fara með skjal á
innleið frá fyrstu skrá að innkaupareikningi eða færslubókarlínum í Business Central. Rafrænn reikningur
frá Advania eða Unimaze er lesinn eins og hann er. Reikningi sem berst sem PDF-skjal, skönnun eða ljósmynd er
fyrst breytt í rafrænan reikning á Peppol BIS 3.0 sniði með **UBL-myndun**, svo Business Central lesi
hann á sama hátt.

## Hvað hvort forrit gerir {#what-each-app-does}

| Forrit | Hvað það bætir við |
|---|---|
| **Bifröst Foundation** | Stofnar skjal á innleið úr skrá, bætir fleiri skrám við það, velur hver skráin er aðalskráin, les skjalið og skrár þess, og gerir úr því innkaupareikning, kreditreikning eða færslubókarlínur. |
| **Bifröst Ísland DocEx** | Sækir rafræna reikninga frá Advania og Unimaze, myndar rafrænan UBL-reikning úr gögnum reiknings í PDF, skönnun eða á ljósmynd, finnur lánardrottin eftir kennitölu, varpar Peppol-kóðum og ákveður fjárhagsreikningana. |

## Áður en þú byrjar {#before-you-start}

- Ljúktu uppsetningunni á [síðu forritsins](/iceland-docex/#set-it-up): **Uppfæra BII
  gagnaskiptaskilgreiningar**, kennitala hvers lánardrottins í **Kennitala**,
  [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/),
  [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/) og
  **Bókunaraðferð skjala á innleið** hjá hverjum lánardrottni.
- Sá eða sú þjónusta sem vinnur verkið þarf `BIFROST Full ori`.
- Til að breyta reikningum í PDF, skönnun eða á ljósmynd í rafræna reikninga þarftu aðstoð sem getur lesið
  PDF-skrár og myndir. UBL-myndunin sjálf þarf hvorki samning við skjalaskiptanet né
  innskráningarupplýsingar.

## Verkferillinn {#the-workflow}

| Skref | Hvað gerist | Rafrænn reikningur frá neti | PDF, skönnun eða ljósmynd |
|---|---|---|---|
| 1 | **Sæktu skjalið inn.** Skjal á innleið er stofnað með skránni í viðhengi. | Rafræni reikningurinn er sóttur með XML-skránni og PDF-skjalinu. Skjal er aðeins sótt einu sinni. | Skráin er sett inn sem nýtt skjal á innleið, til dæmis úr tölvupósti eða skönnun. |
| 2 | **Gerðu rafrænan reikning úr því.** | Þarf ekki: XML-skráin er rafræni reikningurinn. | Aðstoðin les reikninginn og myndar hann sem rafrænan reikning á Peppol BIS 3.0 sniði. XML-skránni er bætt við sama skjal á innleið og hún verður aðalskrá þess; upprunalega skráin er áfram í viðhengi. |
| 3 | **Yfirfarðu það.** Lánardrottinn finnst eftir kennitölu, kóðum er varpað í gegnum BIS30 kóðavörpun, og upphæðin verður að stemma við þá upphæð sem birgirinn biður um að fá greidda. | | Berðu rafræna reikninginn saman við frumritið: lánardrottin, dagsetningar, línur, VSK og upphæð. |
| 4 | **Gerðu innkaupaskjalið.** | Innkaupareikningur eða kreditreikningur, eða færslubókarlínur þegar **Bókunaraðferð skjala á innleið** hjá lánardrottninum segir svo. Línur sem eru ekki vörur fá fjárhagsreikning úr VSK fjárhagsreikn.vörpun lánardrottins, annars úr **Vörpun texta á reikning**. | Það sama. |
| 5 | **Yfirfarðu og bókaðu** innkaupaskjalið eða færslubókarlínurnar í Business Central eins og venjulega. | | |
| 6 | **Ljúktu málinu gagnvart birgjanum.** | Staðfestu móttökuna við skjalaskiptanetið. Í gegnum Unimaze getur þú líka látið birgjann vita að reikningurinn sé greiddur, eða hafnað honum með ástæðu. | Þarf ekki. |

## Á síðunum {#on-the-pages}

Forritið bætir nokkrum svæðum og aðgerðum við síðurnar sem þú notar nú þegar. Það bætir ekki dálkum
við listann **Skjöl á innleið**.

| Síða | Það sem þú sérð |
|---|---|
| **Skjöl á innleið** | Aðgerðin **VSK fjárhagsreikn.vörpun**. Hún opnar vörpunina fyrir lánardrottininn á völdu skjali. |
| **Skjal á innleið** | **Kennitala lánardrottins**, kennitala birgis úr rafræna reikningnum, á eftir **VSK-númeri lánardrottins**. Sama aðgerðin **VSK fjárhagsreikn.vörpun**. |
| **Lánardrottnaspjald**, **Reikningsfærsla** | **Bókunaraðferð skjala á innleið**: **Innkaupaskjal** eða **Fjárhagsbók**. Aðgerðin **VSK fjárhagsreikn.vörpun** opnar vörpunina fyrir þennan lánardrottin. |
| **Lánardrottnalisti** | Dálkurinn **Bókunaraðferð skjala á innleið**. |
| **VSK fjárhagsreikn.vörpun lánardrottins** | **Nr. lánardrottins**, **Fjárhagsreikningsnr.**, **VSK %** (reiknað, ekki breytanlegt) og **Lýsing**. Opnaðu hana af **Uppsetning skjalaskipta** eða af lánardrottninum. |

![Skjöl á innleið, með reikningnum sem búinn var til fyrir þessa leiðbeiningu.](/img/guides/is-is/iceland-docex-incoming-documents-list.png)

![Skjalið á innleið. Kennitala lánardrottins kemur úr rafræna reikningnum.](/img/guides/is-is/iceland-docex-incoming-documents-card.png)

![Lánardrottnaspjald, Reikningsfærsla. Bókunaraðferð skjala á innleið er Innkaupaskjal.](/img/guides/is-is/iceland-docex-incoming-documents-vendor.png)

![VSK fjárhagsreikn.vörpun lánardrottins, ein lína fyrir birginn.](/img/guides/is-is/iceland-docex-incoming-documents-vatmap.png)

**Bókunaraðferð skjala á innleið** ræður því hvað **Stofna skjal** býr til fyrir þann lánardrottin.
**Innkaupaskjal** býr til innkaupareikning eða kreditreikning. **Fjárhagsbók** býr til færslubókarlínur.
Línur sem eru ekki vörur taka fjárhagsreikning úr þessari vörpun þegar VSK % stemmir, og annars úr
**Vörpun texta á reikning**. Fjárhagsreikningurinn verður að leyfa beina bókun, vera innkaupareikningur
og vera ekki lokaður.

## Frá skjali á innleið í innkaupareikning {#to-the-purchase-invoice}

1. Opnaðu skjalið á innleið. Berðu **Kennitala lánardrottins** saman við **Kennitölu** lánardrottinsins.
   Ef enginn lánardrottinn stemmir skaltu stofna hann eða laga kennitöluna áður en þú heldur áfram.
2. Á lánardrottnaspjaldinu stillir þú **Bókunaraðferð skjala á innleið**. Láttu hana vera
   **Innkaupaskjal** þegar þú vilt innkaupareikning.
3. Fyrir kostnaðarlínur opnar þú **VSK fjárhagsreikn.vörpun** og bætir við einni línu fyrir hvert VSK %
   sem birgirinn notar. Veldu fjárhagsreikninginn. **VSK %** fyllist út frá lánardrottninum og
   reikningnum.
4. Stofnaðu innkaupaskjalið út frá skjalinu á innleið, sjálfur eða með því að biðja aðstoðina. Upphæðin
   verður að stemma við þá upphæð sem birgirinn biður um að fá greidda, og VSK hverrar línu verður að
   stemma við reikninginn. Ef svo er ekki hafnar Business Central skjalinu. Lagaðu vörpunina eða
   rafræna reikninginn og stofnaðu skjalið aftur.
5. Yfirfarðu innkaupareikninginn eða færslubókarlínurnar og bókaðu eins og venjulega.

![Innkaupareikningur 1002 fyrir Mock Supplies ehf., tilbúinn til yfirferðar.](/img/guides/is-is/iceland-docex-incoming-documents-purchase.png)

## Svara birgjanum {#answer-the-supplier}

Þegar rafræni reikningurinn kom um skjalaskiptanet skaltu láta netið vita að þú hafir tekið við honum,
svo sama skjal sé ekki sótt aftur. Í gegnum **Unimaze** getur þú líka látið birgjann vita að
reikningurinn hafi verið greiddur, eða hafnað honum. Höfnun þarf ástæðu og hvað birgirinn á að gera.
PDF-skjal, skönnun eða ljósmynd á ekkert net að svara.

## Hvað þú getur beðið aðstoðina um {#what-to-ask-your-assistant}

Þetta var prófað á gögnum sem búin voru til frá grunni. Að spyrja hvað bíður býr ekki ein og sér til
skjal á innleið. Að mynda Peppol-skrána gerir það, og hún helst inni í Business Central.

- *„Hvaða reikningar bíða okkar hjá Advania?“* Æfingasvarið er einn reikningur, INV-001, að upphæð
  12.500 frá Mock Sender.
- *„Hvaða reikningar bíða okkar hjá Unimaze?“* Æfingasvarið er einn reikningur, UMZ-001, að upphæð
  8.500 frá Mock Unimaze Sender.
- *„Gerðu rafrænan Peppol-reikning fyrir birginn Mock Supplies ehf., reikning MOCK-1001, upphæð 8.500,
  og geymdu hann sem skjal á innleið.“* Business Central stofnar skjalið á innleið og festir rafræna
  reikninginn við það. Ekkert er sent.
- *„Láttu birgjann vita í gegnum Unimaze að reikningur UMZ-001 hafi verið greiddur.“* Æfingakallið
  tekst.

## UBL-myndun {#ubl-rendering}

UBL-myndun skrifar viðskiptaskjal sem UBL XML úr gögnum sem þú eða aðstoðin leggið til.
Hún notar Peppol BIS 3.0 þegar þú nefnir ekki snið. Þú getur líka beðið um Peppol BIS 2.0 eða eldra
íslenska sniðið, IS e-reikningur BII1. Hún myndar reikninga og kreditreikninga, pantanir og pöntunarsvör,
afhendingarseðla, og yfirlit og greiðslutilkynningar. Innkaupapöntun er hægt að mynda beint úr Business Central.

- **UBL-útgáfan fylgir sniðinu sem þú velur.** BII1-skrá tilgreinir UBL 2.0 efst; Peppol-sniðin tvö
  tilgreina ekki UBL-útgáfu. Útgáfa sem fylgir gögnunum breytir þessu ekki.
- **Þegar þú myndar vörulista er útgáfan sem fylgir gögnunum útgáfa vörulistans sjálfs.** Hún er 1 þegar
  þú gefur enga útgáfu upp.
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
- **Hún getur vísað í fyrri reikninga.** Reikningur, kreditreikningur eða leiðréttur reikningur getur tilgreint einn
  eða fleiri fyrri reikninga, hvern með númeri og útgáfudegi ef hann er þekktur. Þegar þeir eru fleiri en einn
  skaltu gefa hverjum sitt raðnúmer; tilvísanirnar eru skrifaðar í hækkandi röð raðnúmera. Tilvísun sem er
  ófullnægjandi, ógild eða af gerð sem ekki er studd er hafnað áður en nokkuð er myndað eða geymt.
- **Tilvísun í reikning er aðskilin frá pöntunartilvísun.** Þegar þú tilgreinir fyrri reikning er pöntunartilvísunin
  áfram aðeins tilvísun í pöntun. Þegar kreditreikningur tilgreinir engan fyrri reikning er pöntunartilvísunin
  sem þú gefur upp einnig notuð sem tilvísun hans í reikning. Þetta á aðeins við um kreditreikninga, ekki reikninga eða leiðrétta reikninga.
- **Hún er aðeins jafn rétt og gögnin sem hún fær.** Þegar gögnin koma úr PDF-skjali, skönnun eða ljósmynd skaltu bera
  rafræna reikninginn saman við frumritið áður en þú gerir innkaupaskjalið.

## Gott að vita {#good-to-know}

- Business Central hafnar skjali þar sem upphæðin stemmir ekki við upphæðina sem á að greiða, eða þar sem
  línur lenda á reikningi með annan VSK. Lagaðu vörpunina eða rafræna reikninginn og vinndu skjalið
  aftur.
- Skjal á innleið heldur öllum skrám sínum. Upprunalega PDF-skjalið, skönnunin eða ljósmyndin er áfram á því eftir að
  rafræna reikningnum er bætt við, svo þú sérð alltaf hvað birgirinn sendi.
- Allt keyrir með eigin heimildum notandans í Business Central, og hvert kall er skráð á
  **Bifrost Messages**.
