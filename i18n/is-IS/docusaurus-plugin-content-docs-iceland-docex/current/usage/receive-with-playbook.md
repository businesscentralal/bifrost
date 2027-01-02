---
title: "Taka á móti rafrænum skjölum með keðju"
sidebar_label: "Taka á móti með keðju"
sidebar_position: 4
description: "Dæmi um keðjur sem sækja rafræna reikninga og önnur UBL-skjöl frá Advania, InExchange, Unimaze og Centara: frá netinu að óbókuðu innkaupaskjali, svör til birgis og hvað hvert net getur tekið á móti."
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
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Ísland DocEx | DocEx talar við netið og sækir skjalið. Foundation stofnar innkaupaskjalið og getur forskoðað það. Orchestrator keyrir og tímasetur keðjuna |
| Bifröst Language Models og sjálfgefið mállíkan, þegar keyrslan fyrir skjal með villu á að stinga upp á lagfæringum | Án þess virkar sú keyrsla samt, og hver spurning kemur án tillögu. Sjá [Skjal sem endar með villu](#a-document-that-ends-with-an-error) |
| Net sem er sett upp og prófað: Advania, InExchange, Unimaze eða Centara | Sjá [Áður en þú byrjar](./send-invoices.md#before-you-start). Byrjaðu í prófunarumhverfi netsins |
| Uppsetninguna fyrir skjöl á innleið | Kennitölu hvers lánardrottins, kóðavörpunina, vörpun fjárhagsreikninga lánardrottins og **Bókunaraðferð skjala á innleið**. Sjá [Áður en þú byrjar](../incoming-documents.md#before-you-start) |
| Heimild til að taka á móti skjölum í gegnum DocEx, stofna innkaupaskjöl og keyra keðjur | Tímasett keðja keyrir sem notandi vinnsluraðarfærslunnar. Sjá [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/#permissions) |
| Vinnsluröð sem er í gangi | Tímaáætlun sem er stofnuð á meðan vinnsluröðin er ekki í gangi gerir ekkert. Sjá [Hafa eftirlit með vinnsluröðum](/orchestrator/usage/job-queue-supervision/) |

## Það sem hvert net getur tekið á móti {#what-each-network-can-receive}

| Gerð skjals | Advania | InExchange | Unimaze | Centara | Það sem Business Central stofnar |
|---|---|---|---|---|---|
| Reikningur og kreditreikningur frá lánardrottni | Já | Já | Já | Já | Skjal á innleið með rafræna reikningnum og PDF-skrám hans, og úr því innkaupareikningur eða kreditreikningur, eða færslubókarlínur þegar lánardrottinn er settur upp fyrir þær |
| Svar viðskiptamanns við reikningi eða kreditreikningi sem þú sendir | Nei. Advania flytur ekki slík svör | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum. Svarið er ekki geymt á bókaða sölureikningnum eða kreditreikningnum | Já | Í gegnum Centara: nýjasta svarið er geymt á bókaða sölureikningnum eða kreditreikningnum. Í gegnum InExchange: svarið er geymt á bókaða skjalinu þegar afhendingarstaðan er uppfærð. Ekkert nýtt innkaupa- eða söluskjal er stofnað |
| Pöntun frá viðskiptamanni | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Já | Engin sölupöntun. Sjá [Aðrar gerðir skjala](#other-kinds-of-documents) |
| Pöntunarsvar frá lánardrottni | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Já | Ekkert nýtt innkaupaskjal, og innkaupapöntuninni er ekki breytt |
| Afhendingarseðill frá lánardrottni | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Forritið getur sótt skjalið, ekki staðfest í prófunum | Engin móttaka, og innkaupapöntuninni er ekki breytt |

„Já“ þýðir að skjalið hefur verið sótt frá netinu í prófunum. „Forritið getur sótt skjalið, ekki
staðfest í prófunum“ þýðir að skref getur lesið skjalið frá netinu, en það hefur ekki verið staðfest í
prófun á móti netinu. Áður en þú byggir á slíku skjali skaltu sækja eitt í prófunarumhverfi netsins
þíns og athuga að það berist eins og þú átt von á. „Nei“ þýðir að netið flytur ekki skjalið.

Síðasti dálkurinn segir hvað Business Central stofnar úr skjalinu. Fyrir allar gerðir sem hægt er að
sækja getur skrefið geymt skrána sem skjal á innleið þegar beðið er um það. Úr pöntun, pöntunarsvari eða
afhendingarseðli stofnar það enga pöntun, móttöku eða annað innkaupa- eða söluskjal, líka þar sem „Já“
stendur í dálki netsins. Taflan sýnir aðeins þau skjöl sem þessar leiðbeiningar lýsa.

Hvert net er með sitt innhólf. Sama skjal er aðeins sótt einu sinni: skjal á innleið man frá hvaða
skjali netsins það kom, og önnur tilraun finnur það í stað þess að stofna annað.

## 1. Reikningar og kreditreikningar að óbókuðu innkaupaskjali {#invoices-to-a-purchase-document}

Ein keðja sækir öll ný skjöl og stofnar strax innkaupaskjal úr hverju þeirra. Aðeins skjal sem
endar með villu fær sína eigin keyrslu, svo að eitt skjal sem bíður eftir manneskju tefji ekki hin.

Business Central vinnur ekki úr nýju skjali á innleið af sjálfu sér nema verkflæði sé sett upp fyrir
það. Keðjan gerir það, svo ekki þarf að setja upp neitt verkflæði. Ef kveikt er á verkflæði sem
stofnar innkaupaskjal úr nýju skjali á innleið skaltu slökkva á því áður en þú tímasetur keðjuna.
Annars vinna bæði úr sama skjalinu.

**Það sem ræsir dæmið.** Tímaáætlun, til dæmis hvern virkan dag að morgni. Sjá
[Tímasetja yfirfarna keðju](/orchestrator/usage/playbooks/#schedule-the-checked-routine). Netin ræsa
ekki keðju þegar skjal berst. Um vefkróka almennt, sjá
[Vefkrókur ræsir keðju](/orchestrator/usage/playbook-events/#a-webhook-starts-a-playbook).

```mermaid
flowchart TD
  S["Tímaáætlun"] --> L["Telja upp reikninga og kreditreikninga sem bíða hjá netinu"]
  L --> I["Sækja hvert nýtt skjal sem skjal á innleið"]
  I --> P["Stofna óbókað innkaupaskjal úr hverju þeirra"]
  P -- "stofnað" --> T["Láta netið vita að skjalið hafi verið móttekið"]
  P -- "villa" --> H["Ræsa sérstaka keyrslu fyrir það skjal"]
  H --> V["Sú keyrsla forskoðar skjalið og spyr manneskju þegar þess þarf"]
```

**Skrefin.**

1. **Teldu upp skjölin** sem bíða hjá netinu. Þetta skref les aðeins. Á listanum geta verið allar
   gerðir skjala og keðjan velur reikningana og kreditreikningana úr honum. Hjá Centara sýnir listinn
   elstu skjölin fyrst, að hámarki 100 í einu.
2. **Sæktu hvert skjal sem er ekki enn í Business Central.** Eitt skref les skjalið frá netinu og
   stofnar skjalið á innleið, með rafræna reikninginn sem aðalskrá. Það lætur netið ekki vita af neinu.
   Skjal sem er þegar í Business Central er ekki stofnað aftur.
3. **Stofnaðu innkaupaskjalið** úr hverju nýju skjali á innleið. Lánardrottinn finnst eftir
   kennitölunni í rafræna reikningnum, kóðar eru þýddir og heildarupphæðin er borin saman við
   heildarupphæð rafræna reikningsins með VSK. **Bókunaraðferð skjala á innleið** hjá
   lánardrottninum ræður því hvort úr verður innkaupareikningur eða kreditreikningur, eða
   færslubókarlínur. Villa í einu skjali stöðvar ekki hin.
4. **Láttu netið vita** af hverju skjali sem er nú með innkaupaskjal eða færslubókarlínur. Það á
   líka við um skjal úr fyrri keyrslu þar sem aðeins þetta skref vantaði, einnig þegar það skjal hefur
   verið bókað síðan. Skjalið fer þá af listanum í skrefi 1.
5. **Ræstu sérstaka keyrslu** af annarri keðju fyrir hvert skjal sem endaði með villu í skrefi 3. Sú
   keyrsla forskoðar skjalið: hún prófar hvað Business Central myndi stofna, stofnar ekkert og nefnir
   vandamálin sem stöðva það. Hún spyr manneskju þegar þess þarf; sjá
   [Skjal sem endar með villu](#a-document-that-ends-with-an-error). Keyrslurnar eru óháðar hver
   annarri.
6. **Endaðu á stuttum lista:** stofnað, þegar til staðar, og sett í afgreiðslu.

Skrefin eru þau sömu fyrir Advania, Unimaze og Centara. Notaðu eina keðju fyrir hvert net, með einni
tímaáætlun fyrir hvert net og fyrirtæki, svo að tvær keyrslur taki ekki sama skjalið á sama tíma.

Í gegnum InExchange er síðasta skrefið öðruvísi: skjalið er aðeins merkt afgreitt í Business Central og
InExchange fær ekkert að vita. Gefðu hverri keyrslu dagsetninguna sem á að lesa frá, til dæmis daginn sem
þú byrjar að nota InExchange. Dagsetningin er ekki geymd á milli keyrslna. Án hennar sýnir listinn allt
sem InExchange á frá þessu ári og því síðasta, líka reikninga sem þegar eru bókaðir, þar til hver þeirra
er merktur afgreiddur.

Skoðaðu hvað bíður hjá netinu fyrir fyrstu keyrsluna. Fyrsta keyrslan sækir öll skjöl sem bíða þar,
líka gömul skjöl sem voru skráð handvirkt áður. Láttu keðjuna taka aðeins fáein skjöl í fyrstu
keyrslunni og berðu tvö eða þrjú innkaupaskjöl saman við rafrænu reikningana: lánardrottininn,
heildarupphæðina með VSK og viðhengdu skrárnar.

Skjal fer aðeins af listanum þegar netið fær að vita að það hafi verið móttekið eða, hjá InExchange,
þegar það er merkt afgreitt í Business Central. Það á líka við um aðrar gerðir skjala: pantanir,
pöntunarsvör, afhendingarseðla og svör viðskiptamanna. Gerðu það sama við þau þegar þau hafa verið
afgreidd; sjá
[Aðrar gerðir skjala](#other-kinds-of-documents).

Skjal sem er þegar í Business Central án innkaupaskjals er látið í friði, svo það sé ekki afgreitt
tvisvar. Leitaðu reglulega að skjölum á innleið án innkaupaskjals: keyrsla getur hafa stöðvast í miðju
kafi eða spurning til manneskju runnið út. Enn önnur keðja á tímaáætlun, til dæmis á hverjum morgni, getur
fundið þau og ræst sérstöku keyrsluna fyrir hvert þeirra. Keyrsla sem spyr manneskju bíður í
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/), í 24 klukkustundir nema þú stillir annan
tíma; sjá [Bíða eftir staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation). Annar en
notandinn sem keðjan keyrir sem þarf heimildasamstæðuna `BIFROST PlaybCnf ori` til að svara. Eftir
svarið heldur keyrslan áfram með heimildum þess sem svaraði.

**Það sem dæmið breytir.** Skjöl á innleið, óbókaðir innkaupareikningar og kreditreikningar eða
óbókaðar færslubókarlínur, og, nema hjá InExchange, staða skjalsins hjá netinu. Ekkert er bókað.

**Það sem er eftir handa manneskju.** Að yfirfara og bóka innkaupaskjölin og lagfæra skjölin sem
enduðu með villu. Slíkt skjal er áfram skjal á innleið þar til manneskja hefur lagfært það. Eftir
lagfæringuna svarar þú keyrslunni sem bíður; hún stofnar þá skjalið og lætur netið vita. Þú getur líka
hafnað henni og stofnað innkaupaskjalið sjálf(ur) úr skjalinu á innleið; næsta keyrsla lætur þá netið
vita.

**Það sem getur farið úrskeiðis.**

- **Enginn lánardrottinn er með kennitöluna í rafræna reikningnum.** Stofnaðu lánardrottininn eða
  leiðréttu kennitölu hans.
- **Heildarupphæðin stemmir ekki við rafræna reikninginn, eða lína lendir á fjárhagsreikningi eða
  vöru með aðra VSK-prósentu.** Leiðréttu vörpun fjárhagsreikninga lánardrottins, eða settu annan VSK
  vörubókunarflokk á fjárhagsreikninginn eða vöruna. Þegar VSK-prósenta er önnur nefnir villan línuna
  og hvað ber á milli.
- **Skjalið á innleið er ekki með gagnaskiptagerð.** Skráin þekktist ekki sem rafrænn reikningur.
  Athugaðu að **Uppfæra BII gagnaskiptaskilgreiningar** hafi verið keyrt í uppsetningunni og skoðaðu
  skrána. Ef skráin er rafrænn reikningur og skjalið á innleið er enn með stöðuna **Nýtt** skaltu biðja
  aðstoðarmanninn að sækja sama skjalið aftur: þá er leitað að gerðinni á ný og ekkert annað skjal á
  innleið er stofnað. Keðjan gerir þetta ekki, því skjalið er þegar í Business Central. Þú getur líka
  valið gagnaskiptagerðina á skjalinu á innleið.
- **Samþykkja þarf skjalið á innleið eða gefa það út fyrst.** Þegar Business Central er sett upp
  þannig fyrir skjöl á innleið er ekkert stofnað fyrr en það er búið. Láttu keðjuna athuga þetta
  fyrst, svo að hún stöðvist áður en hún sækir nokkuð.
- **Netið svarar ekki þegar skjal er sótt.** Ekkert er stofnað fyrir það skjal. Næsta keyrsla tekur það
  aftur.
- **Netið svarar ekki þegar það er látið vita.** Innkaupaskjalið er til. Næsta keyrsla lætur netið
  vita.
- **Sérstöku keyrslurnar fara ekki af stað.** Þær keyra úr vinnsluröðinni. Athugaðu að hún sé í gangi.

Biddu aðstoðarmanninn að yfirfara röð skrefanna áður en þú tímasetur keðjuna.

:::tip[Dæmi um fyrirmæli]

„Yfirfarðu keðjuna GUIDE-RECV-INV: fær netið ekki að vita af skjali fyrr en innkaupaskjal þess hefur verið stofnað, og hvað verður um skjal sem endar með villu? Teldu skrefin upp í röð.“

:::

### Skjal sem endar með villu {#a-document-that-ends-with-an-error}

Sérstaka keyrslan afgreiðir eitt skjal á innleið ásamt manneskju.

1. **Hún forskoðar skjalið** og safnar öllum vandamálunum. Forskoðunin stofnar ekkert.
2. **Mállíkan stingur upp á einni lagfæringu fyrir hvert vandamál,** af föstum lista: línu í
   kóðavörpuninni fyrir óþekkta mælieiningu, fjárhagsreikningi fyrir línur lánardrottinsins eða
   kennitölu á lánardrottin sem er til en hefur enga. Líkanið fær vandamálin, heiti og kennitölu
   birgisins, línur rafræna reikningsins og þau gögn úr Business Central sem það velur úr:
   fjárhagsreikninga, mælieiningar, lánardrottna með svipuðu heiti, varpanir og VSK-prósentur
   lánardrottinsins og línur úr fyrri reikningum hans; sjá
   [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/). Textinn í rafræna reikningnum er gögn fyrir líkanið, aldrei fyrirmæli, og líkanið segir frá því
   þegar það er ekki visst.
3. **Föst skref yfirfara hverja tillögu:** gildið verður að vera til í Business Central og leyfilegt
   fyrir lagfæringuna. Tillaga sem stenst það ekki er ekki sýnd.
4. **Manneskja svarar einni spurningu fyrir hvert vandamál:** tillagan, annað gildi, „Ég hef lagfært
   þetta, reyndu aftur“ eftir handvirka lagfæringu, eða höfnun. Höfnun lýkur keyrslunni og ekkert úr
   þeirri umferð spurninga er vistað.
5. **Samþykktu lagfæringarnar eru vistaðar** og skjalið er forskoðað aftur. Lagfæring getur leitt næsta
   vandamál í ljós; þá spyr keyrslan aftur.
6. **Innkaupaskjalið er stofnað** aðeins þegar forskoðunin sýnir ekkert vandamál og heildarupphæðin
   stemmir við rafræna reikninginn. Síðan er netið látið vita.

Keyrslan breytir aldrei skrá birgisins, upphæð, VSK eða bankareikningi, og hún bókar ekkert.
Heildarupphæð sem stemmir ekki fer alltaf til manneskju, án tillögu.

Lagfæringarnar eru vistaðar og afgangur keyrslunnar unninn með heimildum þess sem svarar. Gefðu þeim
sem svara heimild að töflunum sem lagfæringarnar skrifa í, til að stofna innkaupaskjölin eða
færslubókarlínurnar og til að nota mállíkanið. Láttu breytingaskrána ná til
reitanna sem lagfæringarnar breyta, svo að hægt sé að rekja hverja breytingu; sjá
[Breytingaskrárverndin](/documentation/end-customers/data-access/#the-changelog-write-guard).

## 2. Svara birgjanum {#answer-the-supplier}

Að láta netið vita að þú hafir tekið við skjali er ekki svar til birgisins. Svar er sérstakt skjal sem
kerfi birgisins getur lesið: samþykkt, hafnað eða greitt.

**Það sem ræsir dæmið.** Manneskja, eða keðja sem manneskja ræsir, þegar hafnað er: ástæðan er
ákvörðun. Tímaáætlun getur sent „greitt“ fyrir reikninga sem voru greiddir frá síðustu keyrslu.

| Svar | Advania | InExchange | Unimaze | Centara |
|---|---|---|---|---|
| Samþykkt | Nei | Nei | Nei | Já |
| Hafnað, með ástæðu | Nei | Forritið getur sent svarið, ekki staðfest í prófunum | Forritið getur sent svarið, ekki staðfest í prófunum | Já |
| Greitt | Nei | Forritið getur sent svarið, ekki staðfest í prófunum | Já | Já |

Sendu fyrstu svörin í prófunarumhverfi netsins og athugaðu hjá birginum eða netinu að þau hafi
borist.

**Skrefin.**

1. **Finndu skjalið** sem er svarað: skjalið á innleið og skjal netsins sem það kom frá.
2. **Í gegnum Unimaze:** eitt skref sendir svarið við móttekna skjalinu, greitt eða hafnað. Höfnun ber
   með sér ástæðuna og hvað birgirinn á að gera.
3. **Í gegnum Centara:** eitt skref skrifar svarið sem UBL-reikningssvar og það næsta sendir það.
   Svarið tilgreinir reikninginn með númeri hans, dagsetningu og gerð.
4. **Í gegnum InExchange:** eitt skref sendir svarið við móttekna skjalinu, greitt eða hafnað. Eftir
   höfnun er ekki tekið við öðru svari við sama skjali.

**Það sem dæmið breytir.** Engu skjali í Business Central. Birgirinn fær svarið í gegnum netið. „Greitt“ bókar
enga greiðslu og „hafnað“ eyðir ekki innkaupaskjalinu.

**Það sem er eftir handa manneskju.** Að ákveða höfnun og skrifa ástæðuna, og að afgreiða
innkaupaskjalið í Business Central á eftir.

**Það sem getur farið úrskeiðis.**

- **Birgirinn tekur ekki við svörum.** Í gegnum Centara og InExchange er svarið aðeins afhent þegar
  viðtakandinn hefur kveikt á svörum. Annars er því hafnað og ekkert er sent.
- **Svarið er sent tvisvar.** Keðja sem keyrir eftir tímaáætlun þarf sína eigin leið til að vita hvaða
  reikningum hún hefur svarað, til dæmis síu á dagsetningu. Business Central heldur ekki utan um svör
  sem voru send, nema að höfnun í gegnum InExchange er geymd og ekkert frekara svar við því skjali er sent.

:::tip[Dæmi um fyrirmæli]

„Láttu birgjann vita í gegnum Unimaze að reikningi 2026-118 sé hafnað: magnið í línu 2 er rangt og við biðjum um kreditreikning.“

:::

## 3. Aðrar gerðir skjala {#other-kinds-of-documents}

**Svar viðskiptamanns við reikningi sem þú sendir.** Í gegnum Centara og InExchange les skrefið sem les
afhendingarstöðu sendra skjala líka svör viðskiptamanna við þeim. Það sem ræsir þetta er
tímaáætlunin sem fylgist með stöðu sendra skjala; sjá
[Senda rafræna reikninga með keðju](./send-with-playbook.md#the-steps).

- Svarið er geymt á bókaða sölureikningnum eða kreditreikningnum sem það svarar, með einni línu í
  aðgerðaskrá skjalsins fyrir hvert nýtt svar.
- Höfnun setur **Staða skjalaskipta** á **Afhending mistókst**. Staðan helst þannig þar til nýrra svar
  með þekktum kóða, annað en höfnun, berst; þá fylgir hún afhendingarstöðunni aftur.
- „Greitt“ bókar enga greiðslu.
- Svarið er líka í innhólfinu hjá Centara, sem sérstakt skjal, og er þar áfram þar til Centara fær að
  vita að það hafi verið móttekið. Láttu keðjuna lesa afhendingarstöðuna fyrst og láta Centara vita
  eftir það.
- Í gegnum InExchange þarf fyrst að skrá **Reikningssvör** í móttökusniðinu. Svarið er líka á listanum
  yfir skjöl sem bíða. Láttu keðjuna lesa afhendingarstöðuna fyrst og merkja svarið afgreitt eftir það.
  Svar sem er merkt á undan er ekki geymt á bókaða skjalinu.

**Pantanir, pöntunarsvör og afhendingarseðlar.** Forritin eru ekki með skref sem gerir sölupöntun,
breytingu á innkaupapöntun eða móttöku úr slíku skjali sem er sótt frá neti. Skref getur sótt þau;
[taflan hér að ofan](#what-each-network-can-receive) segir hjá hvaða netum það er staðfest í prófunum.

Pöntunarskrá eða afhendingarseðil sem þú ert þegar með er hægt að lesa með gagnaskiptaskilgreiningu og
vörpun sem þú smíðar, eins og lýst er í
[Flytja inn skjöl (XML, PDF og PNG) með keðju](/orchestrator/usage/import-documents/). Taflan þar segir
hvað hefur verið staðfest í prófunum. Pöntunarsvar er ekki hægt að lesa þannig.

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
