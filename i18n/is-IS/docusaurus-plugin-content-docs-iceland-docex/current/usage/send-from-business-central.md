---
title: "Senda UBL-skjöl með Senda í Business Central"
sidebar_label: "Senda úr Business Central"
sidebar_position: 3
description: "Notandi velur Senda eða Bóka og senda í Business Central og skjalið fer út sem UBL: forstilling skjalasendingar vekur atburðinn Skjal sent, atburðurinn ræsir keðju og keðjan býr skjalið til og sendir það."
---

# Senda UBL-skjöl með Senda í Business Central

Þessar leiðbeiningar eru fyrir kerfisstjórann sem vill að sölu- eða innkaupaskjal fari út sem UBL-skjal
þegar notandi velur **Senda** eða **Bóka og senda** í Business Central. Að þeim loknum getur þú sett upp
forstillingu skjalasendingar, atburðarlínuna og keðjuna, valið hvort notandinn bíði eftir niðurstöðunni,
prófað uppsetninguna á öruggan hátt og hjálpað notanda þegar skjal fór ekki út.

Þrennt vinnur saman:

- **Forstilling skjalasendingar** þar sem **Bifröst keðja** er valin í **Rafrænt skjal**.
- Atburðurinn **Skjal sent**, sem ræsir keðju fyrir hvert skjal sem fer í gegnum þá forstillingu.
- **Keðja** sem býr UBL-skjalið til og sendir það.

Um það að senda rafræna reikninga án forstillingar skjalasendingar, með því að biðja aðstoðarmanninn
eða eftir tímaáætlun, sjá [Senda rafræna reikninga](./send-invoices.md) og
[Senda rafræna reikninga með keðju](./send-with-playbook.md).

## Hvernig þetta virkar {#how-it-works}

```mermaid
flowchart TD
  U["Notandi velur Senda eða Bóka og senda"] --> L{"Er kveikt á línu fyrir forstillinguna?"}
  L -- "nei" --> X["Hafnað: ekkert er bókað og ekkert er sent"]
  L -- "já" --> B["Með Bóka og senda er skjalið bókað. Business Central sendir síðan eftir öðrum leiðum forstillingarinnar"]
  B --> E["Skjal sent ræsir keðjuna með númeri skjalsins"]
  E --> S["Keðjan býr UBL-skjalið til og sendir það"]
  S -- "tekið við" --> R["Reikningur eða kreditreikningur sýnir stöðuna"]
  S -- "hafnað eða mistókst" --> H["Skjalið er áfram bókað. Manneskja leiðréttir og sendir aftur"]
```

Rafræn sending Business Central sjálfs er óvirk fyrir forstillingu með **Bifröst keðja**. Valkostir
forstillingarinnar fyrir prentara, tölvupóst og disk virka áfram og Business Central sendir eftir þeim
fyrst. Atburðurinn kemur á eftir, einu sinni fyrir hvert skjal.

## Það sem þú þarft {#what-you-need}

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Ísland DocEx | Orchestrator er með atburðinn og keyrir keðjuna. DocEx býr UBL-skjalið til og talar við netið |
| Net sem er sett upp og prófað: Advania, InExchange, Unimaze eða Centara | Sjá [Áður en þú byrjar](./send-invoices.md#before-you-start). Byrjaðu í prófunarumhverfi netsins |
| Kennitölur | **Kennitala fyrirtækis** í **Fyrirtækjaupplýsingum** og kennitala hvers viðskiptamanns eða lánardrottins sem fær skjal. Netin finna sendanda og viðtakanda eftir þeim |
| Keðju sem virkar þegar þú keyrir hana handvirkt | Sjá [Búa til og keyra keðjur](/orchestrator/usage/playbooks/) |
| `BIFROST EventAdm ori` og heimild til að breyta forstillingum skjalasendingar | Fyrir þann sem setur þetta upp. `BIFROST EventAdm ori` veitir engin réttindi að forstillingunum |
| Fyrir hvern notanda sem sendir skjöl: `BIFROST Full ori`, réttindi til að keyra keðjur og réttindi að því sem keðjan gerir | Keðjan keyrir sem notandinn sem sendir skjalið. Sjá [Heimildasamstæður](/orchestrator/#permission-sets) |
| `BIFROST EventUse ori` fyrir þá notendur, þegar línan keyrir í bakgrunni | Hún veitir réttindi til að setja verk í vinnsluröðina. Án hennar ræsist engin bakgrunnskeyrsla |
| Vinnsluröð sem er í gangi, þegar línan keyrir í bakgrunni | Sjá [Hafa eftirlit með vinnsluröðum](/orchestrator/usage/job-queue-supervision/) |

## Hvaða skjöl {#which-documents}

Atburðurinn nær yfir sex skjöl. Þetta geta forritin gert við hvert þeirra:

| Skjal | Notandinn velur | UBL-skjal | Net |
|---|---|---|---|
| Bókaður sölureikningur | **Bóka og senda** á reikningnum eða pöntuninni, eða **Senda** á bókaða reikningnum | Reikningur á Peppol BIS 3.0 sniði. Eitt skref býr hann til út frá númeri bókaða reikningsins og sendir hann | Advania, InExchange, Unimaze eða Centara |
| Bókaður sölukreditreikningur | **Bóka og senda** á kreditreikningnum, eða **Senda** á bókaða kreditreikningnum | Kreditreikningur á Peppol BIS 3.0 sniði, á sama hátt | Advania, InExchange, Unimaze eða Centara |
| Innkaupapöntun | **Senda** á innkaupapöntuninni | Pöntun. Eitt skref býr skrána til út frá númeri innkaupapöntunarinnar | Skráin er búin til. Afhending hennar til nets hefur ekki verið staðfest í prófunum, og Advania tekur ekki við pöntunum |
| Bókuð söluafhending | **Senda** á bókuðu afhendingunni, eða **Bóka og senda** á pöntun sem afhendir | Afhendingarseðill. Skref lesa afhendinguna og línur hennar og eitt skref býr skrána til úr þeim gögnum | Skráin er búin til. Afhending hennar til nets hefur ekki verið staðfest í prófunum |
| Sölutilboð | Aðstoðarmaður eða keðja sendir tilboðið með forstillingunni | Ekkert. DocEx er ekki með skref sem býr til UBL-skjal úr sölutilboði | |
| Pöntunarstaðfesting | Aðstoðarmaður eða keðja sendir pöntunarstaðfestinguna með forstillingunni | Ekkert. DocEx er ekki með skref sem býr til UBL-skjal úr sölupöntun | |

- **Reikningar og kreditreikningar fara alla leið.** Það sem eftir er af þessum leiðbeiningum notar þá
  sem dæmi.
- **Innkaupapantanir og afhendingar enda á skránni.** Keðjan getur búið UBL-skrána til og geymt hana,
  til dæmis sem viðhengi við innkaupapöntunina. Semdu við netið þitt áður en þú býrð til síðasta
  skrefið og prófaðu það í prófunarumhverfi netsins. Því sem skráin þarf að innihalda er lýst í
  [UBL-myndun](/iceland-docex/incoming-documents/#ubl-rendering).
- **Tilboð og pöntunarstaðfestingar** gefa atburðinn aðeins þegar Bifröst sendir þau með
  forstillingunni, til dæmis þegar þú biður aðstoðarmanninn að senda tilboð. Tölvupóstsaðgerðir
  Business Central á tilboðinu og pöntuninni nota ekki forstillinguna og ræsa því enga keðju. Lína
  fyrir þessi skjöl getur ræst keðju sem gerir eitthvað annað, til dæmis keðju sem lætur sölumann vita
  að tilboðið sé farið út.
- Þegar **Bóka og senda** á pöntun bæði afhendir og reikningsfærir sendir Business Central reikninginn
  og spyr síðan hvort senda eigi afhendinguna líka. Hvort um sig er einn atburður. Ef þú svarar játandi
  og engin lína nær yfir afhendingar segir tilkynning að engin keðja hafi verið ræst fyrir afhendinguna.

## Búa til keðjuna {#build-the-playbook}

Búðu til eina keðju fyrir hverja gerð skjals. Ráðgjafi Origo getur sett keðju fyrir þetta upp í
umhverfinu þínu, eða þú getur smíðað þína eigin út frá skrefunum hér á eftir.

**Það sem keðjan fær frá atburðinum:** gerð skjalsins, númer þess, kóða forstillingarinnar og númer
viðskiptamanns eða, fyrir innkaupapöntun, númer lánardrottins. Númer viðskiptamanns er það sem
Business Central sendir skjalið til. Fyrir reikning eða kreditreikning er það viðskiptamaðurinn sem
reikningsfært er á. Fyrir afhendingu er það viðskiptamaðurinn sem selt er til þegar **Bóka og senda**
er valið á pöntuninni, og viðskiptamaðurinn sem reikningsfært er á þegar **Senda** er valið á bókuðu
afhendingunni. Þegar það skiptir máli skaltu láta keðjuna lesa viðskiptamanninn úr afhendingunni
sjálfri. Keðjan fær líka hver sendi skjalið og hvenær. Skrefin nota þessi gildi eins og hvert annað inntak, svo að sendingarskrefið sendir nákvæmlega
það skjal sem notandinn sendi.

**Skrefin fyrir reikning eða kreditreikning:**

1. **Athugaðu viðtakandann.** Athugunarskref spyr netið hvort viðskiptamaðurinn geti tekið við
   rafrænum reikningum. Þegar svarið er nei fer keðjan í skrefið **Stöðva með villu**.
2. **Sendu.** Eitt skref tekur númer bókaða skjalsins, býr rafræna reikninginn til og sendir hann um
   eitt net. Sjá [Tvær leiðir til að senda](./send-with-playbook.md#two-ways-to-send).
3. **Stöðvaðu með villu sem notandinn getur lesið.** Láttu **Næsta skref (misbrestur)** í
   sendingarskrefinu vísa á skrefið **Stöðva með villu**. Skrifaðu **Villutexti** þess fyrir notandann:
   hvaða skjal þetta er, að það sé bókað, að keðjan hafi ekki getað staðfest að það hafi verið sent, og
   að spyrja þurfi netið áður en nokkur sendir það aftur þegar netið svaraði ekki. Textinn getur nefnt
   númer skjalsins úr atburðinum og ástæðuna úr svari sendingarskrefsins.

**Fyrir innkaupapöntun** býr eitt skref pöntunina til út frá númeri innkaupapöntunarinnar. Það þarf
**Kennitala fyrirtækis** og lands- og svæðiskóðann í **Fyrirtækjaupplýsingum**, kennitölu
lánardrottinsins og alþjóðlegan staðlakóða á hverri mælieiningu í línunum.

**Fyrir afhendingu** lesa skref bókuðu afhendinguna og línur hennar og eitt skref býr afhendingarseðilinn
til úr þeim. Viðskiptamaðurinn þarf kennitölu og hver lína þarf vörunúmer seljanda, eininguna og númer
pöntunarlínunnar.

Hafðu þetta í huga:

- Keðja bíður ekki eftir afhendingunni. Lestu afhendingarstöðuna með annarri keðju eða eftir
  tímaáætlun, eins og lýst er í [Senda rafræna reikninga með keðju](./send-with-playbook.md#the-steps).
- Ekki er hægt að kveikja á línu sem keyrir strax þegar keðjan er með skref sem reynir aftur síðar eða
  bíður eftir að manneskja staðfesti.
- Nákvæmar stillingar hvers skrefs eru í hjálpinni sem fylgir forritunum. Biddu aðstoðarmanninn að
  yfirfara keðjuna áður en þú tengir hana við atburðinn.

  :::tip[Dæmi um fyrirmæli]

  „Yfirfarðu keðjuna GUIDE-UBL-INV: fer skrefið sem sendir reikninginn í skrefið Stöðva með villu þegar það mistekst?“

  :::

## Setja upp forstillinguna og atburðarlínuna {#set-up-the-profile-and-the-line}

### Með leiðbeiningunum Setja upp atburð {#with-the-guide}

1. Á [síðunni **Bifröst**](/help/foundation/bifrost/) skaltu velja **Uppsetning** og síðan
   **Keðjuatburðir**, og velja **Setja upp atburð**.
2. Veldu **Þegar sölu- eða innkaupaskjal er sent**, síðan keðjuna og skjölin.
3. Veldu forstillingu skjalasendingar sem er þegar með **Bifröst keðja**, eða kveiktu á
   **Búa til nýja forstillingu**. Ný forstilling er með Nei fyrir prentara, tölvupóst og disk og hún er
   aldrei gerð að sjálfgefinni forstillingu.
4. Veldu **Í bakgrunni** eða **Strax** í **Keyrsla**; sjá [Í bakgrunni eða strax](#async-or-sync).
5. Lestu yfirferðina og veldu **Ljúka**. Hafðu slökkt á **Kveikja núna** þar til þú hefur prófað keðjuna.

Hverju skrefi leiðbeininganna er lýst í
[Með leiðbeiningunum Setja upp atburð](/orchestrator/usage/playbook-events/#set-up-event).

### Í höndunum {#by-hand}

1. Opnaðu listann yfir forstillingar skjalasendingar og stofnaðu forstillingu, eða opnaðu þá sem þú
   vilt nota. Veldu **Bifröst keðja** í **Rafrænt skjal**. Stilltu prentara, tölvupóst og disk eins og
   þú vilt hafa þá; þeir virka eins og áður. Annað á síðunni er Business Central sjálfs; sjá
   [Setja upp forstillingar skjalasendingar](https://learn.microsoft.com/is-is/dynamics365/business-central/sales-how-setup-document-send-profiles)
   hjá Microsoft.
2. Á **Keðjuatburðir Bifrastar** skaltu skrá nýja línu með atburðinum **Skjal sent** og keðjunni þinni.
3. Veldu **Uppsetning** og veldu **Forstilling skjalasendingar** og **Skjal**. Lína með autt **Skjal**
   ræsir keðjuna fyrir öll skjöl í listanum, líka fyrir afhendingu eða tilboð, svo hafðu reitinn aðeins
   auðan þegar keðjan ræður við þau öll.
4. Veldu **Í bakgrunni** eða **Strax** í **Keyrsla**, skoðaðu **Forskoða** og hakaðu við **Virk**.

Reitum línunnar er lýst í [Setja upp línu](/orchestrator/usage/playbook-events/#set-up-a-line).

### Velja forstillinguna þar sem hún er notuð {#choose-the-profile}

Hvorki leiðbeiningarnar né línan breyta viðskiptamanni eða lánardrottni. Veldu forstillinguna
sjálf(ur):

- **Á viðskiptamanninum:** **Forstilling skjalasendingar** á viðskiptamannaspjaldinu. Söluskjöl sem
  eru reikningsfærð á þann viðskiptamann nota hana þá.
- **Á lánardrottninum:** **Forstilling skjalasendingar** á spjaldi lánardrottins. Innkaupapantanir til
  þess lánardrottins nota hana þá.
- **Sem sjálfgefna forstillingu:** sjálfgefna forstillingin er notuð fyrir alla viðskiptamenn og
  lánardrottna sem eru ekki með eigin forstillingu. Gerðu forstillinguna ekki sjálfgefna fyrr en línan
  hefur verið prófuð.

Glugginn sem opnast þegar notandi sendir sýnir valkosti þeirrar forstillingar. Í honum er enginn reitur
fyrir aðra forstillingu. Notandinn lætur valkostina óbreytta: þegar einum þeirra er breytt í glugganum
er sendingunni hafnað.

## Í bakgrunni eða strax {#async-or-sync}

**Keyrsla** í línunni ræður því hvort notandinn bíður.

| | **Í bakgrunni** | **Strax** |
|---|---|---|
| Notandinn | Heldur strax áfram að vinna | Bíður þar til keðjan er búin |
| Þegar allt gengur vel | Notandinn sér ekkert frekar | Tilkynning segir að keðjan hafi keyrt |
| Þegar keðjan endar á skrefinu **Stöðva með villu** | Keyrslan mistekst í bakgrunni. Notandinn er ekki látinn vita | Notandinn fær villu með nákvæmlega þínum texta |
| Þegar keðjan getur ekki gefið svar, til dæmis ef skref mistekst eða heimild vantar | Vinnsluraðarfærslan fær stöðuna Villa. Notandinn er ekki látinn vita | **Ef athugun er ekki möguleg** ræður: **Stöðva** gefur villu sem nefnir línuna og ástæðuna, **Halda áfram** gefur tilkynningu |
| Hver þarf að fylgjast með | Einhver fylgist með keyrslunum; sjá [Fylgjast með stöðunni](#follow-the-status) | Notandinn sem sendir |

- **Skjalið er áfram bókað.** Business Central bókar skjalið áður en atburðurinn kemur, svo að villa
  frá keðjunni afturkallar ekki bókunina, og það sem aðrir valkostir forstillingarinnar voru búnir að
  senda er áfram sent. Þegar sendingarskrefið tókst ekki er skjalið ekki merkt sem sent. Hægt er að
  senda það aftur þegar netið hafnaði því. Þegar netið svaraði ekki skaltu spyrja netið fyrst.
- **Mörg skjöl í einni sendingu.** Hvert skjal gefur einn atburð. Þegar lína sem keyrir strax stöðvar
  sendinguna er engin keðja ræst fyrir skjölin sem eftir eru í þeirri sendingu.
- **Notaðu Strax þegar notandinn þarf að vita undir eins** að skjal fór ekki út, og hafðu keðjuna
  stutta: notandinn bíður á meðan netið svarar. Notaðu **Í bakgrunni** þegar notendur eiga ekki að
  bíða, og ákveddu hver fylgist með keyrslunum.

Meira um kostina tvo er í
[Í bakgrunni eða strax](/orchestrator/usage/playbook-events/#in-the-background-or-at-once).

## Prófa á öruggan hátt {#test-it-safely}

1. Vinndu í sandkassa, með netið stillt á prófunarumhverfi sitt í **Uppsetning skjalaskipta**.
2. Settu forstillinguna aðeins á einn prófunarviðskiptamann. Gerðu hana ekki að sjálfgefinni
   forstillingu.
3. Veldu **Forskoða** í atburðarlínunni. Þá sérðu hvað línan myndi senda keðjunni fyrir raunverulegt
   skjal sem hún nær yfir. Ekkert er keyrt. Þú getur líka spurt aðstoðarmanninn.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu hvað atburðarlínan GUIDE-UBL-INV-001 myndi senda keðjunni sinni og segðu mér hvort eitthvað kemur í veg fyrir að hægt sé að kveikja á línunni.“

   :::

4. Hakaðu við **Virk**, bókaðu prófunarreikning á prófunarviðskiptamanninn með **Bóka og senda** og
   lestu það sem notandinn sér.
5. Opnaðu bókaða reikninginn og lestu **Staða skjalaskipta**. Veldu síðan **Senda** á sama reikningi
   einu sinni enn: sendingarskrefið hafnar skjali sem er þegar sent.
6. Prófaðu hvað notandi sér þegar eitthvað fer úrskeiðis, til dæmis með viðskiptamanni án kennitölu.

## Fylgjast með stöðunni og senda aftur {#follow-the-status}

- **Í atburðarlínunni:** **Síðasta keyrsla** og **Síðasta niðurstaða**. **Vinnsluröð** og
  **Atburðaskrá vinnsluraðar** opna bakgrunnskeyrslur línunnar.
- **Í [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/):** hver keyrsla með skrefum sínum,
  líka eftir villu.
- **Á bókaða sölureikningnum eða kreditreikningnum:** **Staða skjalaskipta**. Á báðum
  birtist reiturinn eftir að skjalið hefur verið sent. Hvar hann er og hvað gildin merkja er
  skýrt í [Fylgjast með stöðunni](./send-invoices.md#follow-the-status).

Spyrðu aðstoðarmanninn hvernig keyrslur línunnar gengu.

:::tip[Dæmi um fyrirmæli]

„Ræsti atburðarlínan GUIDE-UBL-INV-001 keðjuna sína í dag og hvernig enduðu keyrslurnar?“

:::

Til að senda aftur:

- **Skjal sem var ekki sent:** leiðréttu orsökina og veldu **Senda** á bókaða skjalinu aftur.
  Atburðurinn ræsir keðjuna aftur.
- **Bakgrunnskeyrsla sem mistókst:** þú getur líka endurræst vinnsluraðarfærslu hennar. Þá keyrir öll
  keðjan aftur frá fyrsta skrefi, sem notandinn sem endurræsir hana. Endurræstu hana ekki þegar netið
  svaraði ekki; sjá næsta atriði.
- **Þegar netið svaraði ekki:** spyrðu netið hvort það hafi tekið við skjalinu og sendu aðeins aftur ef svo
  er ekki. Bókaða skjalið er þá ekki merkt sem sent, jafnvel þótt netið hafi tekið við því.

## Það sem getur farið úrskeiðis {#what-can-go-wrong}

| Það sem gerist | Hvers vegna | Hvað á að gera |
|---|---|---|
| Villa um að forstillingin sé ekki með neina virka atburðalínu og að ekkert hafi verið sent | Ekki er kveikt á neinni línu fyrir forstillinguna í þessu fyrirtæki. Slökkt er á línu þegar henni er breytt, með **Slökkva á öllum atburðum** og í afriti af fyrirtæki eða umhverfi. Með **Bóka og senda** er ekkert bókað | Kveiktu á línunni á **Keðjuatburðir Bifrastar** eða settu aðra forstillingu á viðskiptamanninn eða lánardrottininn |
| Sama villa, og notandinn breytti valkosti í glugganum | Breyttu valkostirnir eru ekki lengur forstilling línunnar | Sendu aftur og láttu valkostina í glugganum óbreytta |
| Tilkynning um að engin keðja hafi verið ræst fyrir skjalið | Engin lína nær yfir þá gerð skjals, töflusía línunnar á ekki við það, eða notandinn hefur ekki réttindi til að ræsa bakgrunnskeyrslu | Bættu við línu fyrir skjalið, leiðréttu síuna eða úthlutaðu `BIFROST EventUse ori` |
| Villa um að ekki hafi tekist að framkvæma athugunina, með línunni og ástæðu | Línan keyrir strax og keðjan gat ekki gefið svar: skref mistókst, notandinn má ekki keyra keðjur eða heimild fyrir skrefi vantar | Lestu ástæðuna og keyrsluna í Keyrsluskrá keðju |
| Textinn í skrefinu þínu **Stöðva með villu** | Keðjan stöðvaðist af ásettu ráði | Farðu eftir textanum |
| Notandinn sér ekkert og bókaði reikningurinn sýnir enga **Staða skjalaskipta** | Línan keyrir í bakgrunni og keyrslan mistókst | Lestu **Síðasta niðurstaða** í línunni og vinnsluraðarfærsluna |
| Sendingarskrefið mistekst vegna þess að skjalið var sent áður | Bókaður reikningur eða kreditreikningur er sendur einu sinni | Lestu stöðuna í stað þess að senda aftur |
| Sendingarskrefið mistekst með skilaboðum netsins | Netið hafnaði skjalinu | Leiðréttu gögnin og sendu aftur |

Fleiri orsakir sem tengjast netinu eru í
[Það sem getur farið úrskeiðis](./send-with-playbook.md#what-can-go-wrong) og
[Algengar villur](./send-invoices.md#common-errors). Um það að stöðva allar línur í einu, sjá
[Slökkva á öllu](/orchestrator/usage/playbook-events/#turn-everything-off).

## Næstu skref {#next-steps}

- [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/): allir atburðirnir og reitir línu
- [Senda rafræna reikninga með keðju](./send-with-playbook.md): sendingarskrefið, afhendingarstaðan og netin
- [Senda rafræna reikninga](./send-invoices.md): uppsetning netsins og stöðugildin
- [Taka á móti rafrænum skjölum með keðju](./receive-with-playbook.md): hin áttin
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
