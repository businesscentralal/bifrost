---
title: "Taka á móti rafrænum skjölum með keðju"
sidebar_label: "Taka á móti með keðju"
sidebar_position: 4
description: "Dæmi um keðjur sem sækja rafræna reikninga og önnur UBL-skjöl frá Advania, Unimaze og Centara: frá netinu að óbókuðu innkaupaskjali, svör til birgis og hvað hvert net getur tekið á móti."
---

# Taka á móti rafrænum skjölum með keðju

Þessar leiðbeiningar eru fyrir kerfisstjórann sem vill að keðja sæki rafræn skjöl frá neti, í stað
þess að biðja aðstoðarmann um hvert þeirra. Hér eru þrjú dæmi: reikningar og kreditreikningar frá
netinu að óbókuðu innkaupaskjali, svör til birgis og aðrar gerðir skjala. Hvert dæmi segir hvað ræsir
það, hverju það breytir, hvað er eftir handa manneskju og hvað getur farið úrskeiðis.

Ekkert dæmanna bókar neitt. Um keðju sem heldur áfram að bókun, sjá
[Innkaupareikningar, frá innhólfi til bókunar](/orchestrator/usage/playbooks-in-daily-use/#purchase-invoices).
Um sömu vinnu með aðstoðarmanni, eitt skjal í einu, sjá
[Skjöl á innleið frá upphafi til enda](../incoming-documents.md). Um sendingu, sjá
[Senda rafræna reikninga með keðju](./send-with-playbook.md).

Ráðgjafi Origo getur sett keðju fyrir þetta upp í umhverfinu þínu, eða þú getur smíðað þína eigin út
frá skrefunum hér á eftir.

## Það sem þú þarft {#what-you-need}

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Ísland DocEx | DocEx talar við netið og sækir skjalið. Foundation forskoðar og stofnar innkaupaskjalið. Orchestrator keyrir og tímasetur keðjuna |
| Net sem er sett upp og prófað: Advania, Unimaze eða Centara | Sjá [Áður en þú byrjar](./send-invoices.md#before-you-start). Byrjaðu í prófunarumhverfi netsins |
| Uppsetninguna fyrir skjöl á innleið | Kennitölu hvers lánardrottins, kóðavörpunina, vörpun fjárhagsreikninga lánardrottins og **Bókunaraðferð skjala á innleið**. Sjá [Áður en þú byrjar](../incoming-documents.md#before-you-start) |
| Heimild til að taka á móti skjölum í gegnum DocEx, stofna innkaupaskjöl og keyra keðjur | Tímasett keðja keyrir sem notandi vinnsluraðarfærslunnar. Sjá [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/#permissions) |
| Vinnsluröð sem er í gangi | Tímaáætlun sem er stofnuð á meðan vinnsluröðin er ekki í gangi gerir ekkert. Sjá [Hafa eftirlit með vinnsluröðum](/orchestrator/usage/job-queue-supervision/) |

## Það sem hvert net getur tekið á móti {#what-each-network-can-receive}

| Gerð skjals | Advania | Unimaze | Centara | Það sem Business Central stofnar |
|---|---|---|---|---|
| Reikningur og kreditreikningur frá lánardrottni | Já | Já | Já í forritinu; ekki staðfest gagnvart netinu | Skjal á innleið með rafræna reikningnum og PDF-skrám hans, og úr því innkaupareikningur eða kreditreikningur, eða færslubókarlínur þegar lánardrottinn er settur upp fyrir þær |
| Svar viðskiptamanns við reikningi eða kreditreikningi sem þú sendir | Nei. Advania flytur ekki slík svör | Ekki staðfest í prófunum. Ekkert er geymt í Business Central | Já í forritinu; ekki staðfest gagnvart netinu | Í gegnum Centara: svarið er geymt á bókaða sölureikningnum eða kreditreikningnum. Ekkert skjal er stofnað |
| Pöntun frá viðskiptamanni | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Engin sölupöntun. Sjá [Aðrar gerðir skjala](#other-kinds-of-documents) |
| Pöntunarsvar frá lánardrottni | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Ekkert. Innkaupapöntuninni er ekki breytt |
| Afhendingarseðill frá lánardrottni | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Ekki staðfest í prófunum | Engin móttaka, og innkaupapöntuninni er ekki breytt |

Hvert net er með sitt innhólf. Sama skjal er aðeins sótt einu sinni: skjal á innleið man frá hvaða
skjali netsins það kom, og önnur tilraun finnur það í stað þess að stofna annað.

## 1. Reikningar og kreditreikningar að óbókuðu innkaupaskjali {#invoices-to-a-purchase-document}

**Það sem ræsir dæmið.** Tímaáætlun, til dæmis hvern virkan dag að morgni. Sjá
[Tímasetja yfirfarna keðju](/orchestrator/usage/playbooks/#schedule-the-checked-routine).

```mermaid
flowchart TD
  F["Sækja listann yfir skjöl sem bíða hjá netinu"] --> E{"Fyrir hvert skjal: er það þegar í Business Central?"}
  E -- "nei" --> I["Stofna skjal á innleið með rafræna reikningnum"]
  E -- "já" --> X["Nota skjalið á innleið sem er til"]
  I --> V["Forskoðun: hvað yrði úr skjalinu og hvað stöðvar það?"]
  X --> V
  V -- "engin vandamál" --> P["Stofna óbókaða innkaupaskjalið"]
  V -- "vandamál" --> W["Skjalið er áfram í listanum handa manneskju"]
  P --> T["Láta netið vita að skjalið hafi verið móttekið"]
```

**Skrefin.**

1. **Sæktu listann** yfir skjöl sem bíða hjá netinu. Þetta skref les aðeins.
2. **Sæktu hvert skjal.** Eitt skref les skjalið frá netinu og stofnar skjalið á innleið, með rafræna
   reikninginn sem aðalskrá. Það lætur netið ekki vita af neinu. Skjal sem er þegar í Business Central
   er ekki stofnað aftur; skrefið skilar skjalinu á innleið sem er til.
3. **Forskoðaðu.** Eitt skref prófar hvað Business Central myndi stofna úr skjalinu á innleið og
   stofnar ekkert. Það svarar hvort hægt sé að stofna skjalið, hvaða haus og línur það fengi, og hverju
   vandamáli sem stöðvar það: lánardrottinn sem finnst ekki eftir kennitölunni í rafræna reikningnum,
   kóði sem ekki er hægt að þýða, heildarupphæð sem stemmir ekki við upphæðina sem birgirinn biður um
   að fá greidda. Forskoðunin fylgir **Bókunaraðferð skjala á innleið** hjá lánardrottninum og sýnir því
   innkaupareikning eða kreditreikning, eða færslubókarlínur.
4. **Stofnaðu innkaupaskjalið** þegar forskoðunin sýnir engin vandamál. Þegar hún sýnir vandamál
   stofnar keðjan ekkert fyrir það skjal og heldur áfram með það næsta.
5. **Láttu netið vita** að skjalið hafi verið móttekið. Hafðu þetta skref síðast, og aðeins á leiðinni
   þar sem skref 4 tókst. Skjalið fer þá af listanum í skrefi 1.

**Sömu skref virka fyrir öll þrjú netin.** Með Advania og Unimaze er þetta eina leiðin. Með Centara er
líka til styttri leið: eitt skref tekur á móti öllu innhólfinu og, fyrir hvert skjal, stofnar skjalið á
innleið, stofnar innkaupaskjalið þegar **Bókunaraðferð skjala á innleið** hjá lánardrottninum er
**Innkaupaskjal**, og lætur Centara fyrst þá vita. Það skref er ekki með forskoðun: það stofnar
innkaupaskjalið beint og skjal sem mistekst er áfram í innhólfi Centara. Hjá lánardrottni með
**Fjárhagsbók** stofnar það skjalið á innleið og lætur Centara vita; færslubókarlínurnar eru stofnaðar
með sérstöku skrefi. Notaðu skrefin hér að ofan með Centara þegar þú vilt forskoða fyrst.

**Hvenær netið fær að vita** er helsti munurinn á netunum:

| | Advania og Unimaze | Centara, með skrefunum hér að ofan | Centara, með skrefinu sem tekur á móti innhólfinu |
|---|---|---|---|
| Hver lætur netið vita | Sérstakt skref sem þú setur í keðjuna | Sérstakt skref sem þú setur í keðjuna | Skrefið sjálft |
| Hvenær | Þar sem þú setur skrefið. Settu það á eftir innkaupaskjalinu | Þar sem þú setur skrefið. Settu það á eftir innkaupaskjalinu | Eftir að færslan er til í Business Central |
| Skjal með vandamál | Það er áfram í listanum hjá netinu á meðan netið hefur ekki verið látið vita. Næsta keyrsla finnur skjalið á innleið og forskoðar það aftur | Eins | Það er áfram í innhólfi Centara og er talið upp sem misheppnað í hverri keyrslu, þar til orsökin er lagfærð eða manneskja ákveður að merkja það móttekið |
| Ekki tókst að láta netið vita | Keyrðu skrefið aftur | Keyrðu skrefið aftur; óhætt er að endurtaka það | Næsta keyrsla stofnar ekkert og lætur Centara vita |

**Það sem dæmið breytir.** Skjöl á innleið, óbókaðir innkaupareikningar og kreditreikningar eða
óbókaðar færslubókarlínur, og staða skjalsins hjá netinu. Ekkert er bókað.

**Það sem er eftir handa manneskju.** Að yfirfara og bóka innkaupaskjölin og lagfæra skjölin með
vandamál. Skjal með vandamál er áfram skjal á innleið þar til manneskja hefur lagfært það:
forskoðunin nefnir hvert vandamál og keðjan lagfærir ekkert sjálf. Næsta keyrsla forskoðar það aftur.

**Það sem getur farið úrskeiðis.**

- **Enginn lánardrottinn er með kennitöluna í rafræna reikningnum.** Stofnaðu lánardrottininn eða
  leiðréttu kennitölu hans.
- **Heildarupphæðin stemmir ekki við upphæðina til greiðslu, eða lína lendir á reikningi með öðrum
  VSK.** Leiðréttu vörpun fjárhagsreikninga lánardrottins.
- **Skjalið á innleið er ekki með gagnaskiptagerð.** Skráin þekktist ekki sem rafrænn reikningur og
  því er ekkert að forskoða. Athugaðu að **Uppfæra BII gagnaskiptaskilgreiningar** hafi verið keyrt í
  uppsetningunni og skoðaðu skrána.
- **Samþykkja þarf skjalið á innleið eða gefa það út fyrst.** Þegar Business Central er sett upp
  þannig fyrir skjöl á innleið segir forskoðunin það, og ekkert er stofnað fyrr en það er búið.
- **Skjalið á innleið er þegar með innkaupaskjal.** Þetta gerist þegar fyrri keyrsla stofnaði það og
  ekki tókst að láta netið vita. Þá er ekkert að forskoða; láttu keðjuna fara beint í að láta netið
  vita.
- **Netið var látið vita of snemma.** Skjal sem var merkt móttekið áður en innkaupaskjal þess var til
  kemur ekki lengur upp í listanum. Skjalið á innleið er enn í Business Central, svo ljúktu því þaðan.
- **Netið svarar ekki.** Ekkert er stofnað fyrir það skjal í þeirri keyrslu. Næsta keyrsla tekur það
  aftur.

Biddu aðstoðarmanninn að yfirfara röð skrefanna áður en þú tímasetur keðjuna.

:::tip[Dæmi um fyrirmæli]

„Yfirfarðu keðjuna GUIDE-RECV-INV: forskoðar hún hvert skjal á innleið áður en hún stofnar innkaupaskjalið, og fær netið fyrst að vita eftir að innkaupaskjalið hefur verið stofnað? Teldu skrefin upp í röð.“

:::

## 2. Svara birgjanum {#answer-the-supplier}

Að láta netið vita að þú hafir tekið við skjali er ekki svar til birgisins. Svar er sérstakt skjal sem
kerfi birgisins getur lesið: samþykkt, hafnað eða greitt.

**Það sem ræsir dæmið.** Manneskja, eða keðja sem manneskja ræsir, þegar hafnað er: ástæðan er
ákvörðun. Tímaáætlun getur sent „greitt“ fyrir reikninga sem voru greiddir frá síðustu keyrslu.

| Svar | Advania | Unimaze | Centara |
|---|---|---|---|
| Samþykkt | Nei | Nei | Já |
| Hafnað, með ástæðu | Nei | Já í forritinu; ekki staðfest gagnvart netinu | Já |
| Greitt | Nei | Já í forritinu; ekki staðfest gagnvart netinu | Já |

**Skrefin.**

1. **Finndu skjalið** sem er svarað: skjalið á innleið og skjal netsins sem það kom frá.
2. **Í gegnum Unimaze:** eitt skref sendir svarið við móttekna skjalinu, greitt eða hafnað. Höfnun ber
   með sér ástæðuna og hvað birgirinn á að gera.
3. **Í gegnum Centara:** eitt skref skrifar svarið sem UBL-reikningssvar og það næsta sendir það.
   Svarið tilgreinir reikninginn með númeri hans, dagsetningu og gerð.

**Það sem dæmið breytir.** Engu í Business Central. Birgirinn fær svarið í gegnum netið. „Greitt“ bókar
enga greiðslu og „hafnað“ eyðir ekki innkaupaskjalinu.

**Það sem er eftir handa manneskju.** Að ákveða höfnun og skrifa ástæðuna, og að afgreiða
innkaupaskjalið í Business Central á eftir.

**Það sem getur farið úrskeiðis.**

- **Birgirinn tekur ekki við svörum.** Í gegnum Centara er svarið aðeins afhent þegar viðtakandinn
  hefur kveikt á svörum. Annars hafnar netið því og ekkert er sent.
- **Svarið er sent tvisvar.** Keðja sem keyrir eftir tímaáætlun þarf sína eigin leið til að vita hvaða
  reikningum hún hefur svarað, til dæmis síu á dagsetningu. Business Central heldur ekki utan um svör
  sem voru send.

:::tip[Dæmi um fyrirmæli]

„Láttu birgjann vita í gegnum Unimaze að reikningi 2026-118 sé hafnað: magnið í línu 2 er rangt og við biðjum um kreditreikning.“

:::

## 3. Aðrar gerðir skjala {#other-kinds-of-documents}

**Svar viðskiptamanns við reikningi sem þú sendir.** Í gegnum Centara tekur skrefið sem tekur á móti
innhólfinu líka við þessum svörum, og skrefið sem les afhendingarstöðuna les nýjasta svarið. Það sem
ræsir þetta er sama tímaáætlun og í dæmi 1, eða tímaáætlunin sem fylgist með stöðu sendra skjala; sjá
[Senda rafræna reikninga með keðju](./send-with-playbook.md#the-steps).

- Svarið er geymt á bókaða sölureikningnum eða kreditreikningnum sem það svarar, með einni línu í
  aðgerðaskrá skjalsins fyrir hvert nýtt svar.
- Höfnun setur **Staða skjalaskipta** á **Afhending mistókst**. Önnur svör láta stöðuna óbreytta.
- „Greitt“ bókar enga greiðslu.
- Svar sem ekki er hægt að para við skjal sem þú sendir er áfram í innhólfinu og er talið upp sem
  misheppnað. Manneskja skoðar það og ákveður hvort merkja eigi það móttekið.

**Pantanir, pöntunarsvör og afhendingarseðlar.** Forritin eru ekki með skref sem gerir sölupöntun,
breytingu á innkaupapöntun eða móttöku úr slíku skjali sem er sótt frá neti, og móttaka þeirra hefur
ekki verið staðfest í prófunum á neinu neti. Í gegnum Centara er pöntunarsvar í innhólfinu tilgreint í
niðurstöðu keyrslunnar og merkt móttekið; Business Central er ekki með neitt skjal til að sýna það á.

Skrá af einni þessara gerða sem þú ert þegar með er hægt að lesa með gagnaskiptaskilgreiningu og
vörpun sem þú smíðar sjálf(ur), eins og lýst er í
[Flytja inn skjöl (XML, PDF og PNG) með keðju](/orchestrator/usage/import-documents/). Taflan þar segir
hvað hefur verið staðfest í prófunum.

**Það sem er eftir handa manneskju.** Allt sem leiðir af skjalinu: sölupöntunin, breytingin á
innkaupapöntuninni eða móttakan.

:::tip[Dæmi um fyrirmæli]

„Hvaða svör hafa viðskiptamenn sent við reikningunum okkar í gegnum Centara í þessum mánuði? Sýndu reikningsnúmerið, svarið og ástæðuna.“

:::

## Næstu skref {#next-steps}

- [Skjöl á innleið frá upphafi til enda](../incoming-documents.md): sama vinna með aðstoðarmanni, og uppsetning lánardrottna og reikninga
- [Flytja inn skjöl (XML, PDF og PNG) með keðju](/orchestrator/usage/import-documents/): frá skrá að óbókuðu skjali
- [Keðjur í daglegri notkun: dæmi](/orchestrator/usage/playbooks-in-daily-use/#purchase-invoices): öll leiðin frá innhólfi til bókunar
- [Senda rafræna reikninga með keðju](./send-with-playbook.md) og [Senda UBL-skjöl með Senda í Business Central](./send-from-business-central.md)
