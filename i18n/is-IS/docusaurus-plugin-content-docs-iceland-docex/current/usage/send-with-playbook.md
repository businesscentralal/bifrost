---
title: "Senda rafræna reikninga með keðju"
sidebar_label: "Senda með keðju"
sidebar_position: 2
description: "Sendu einn bókaðan reikning eða kreditreikning, eða allt sem er ósent, með keðju og fylgstu með afhendingarstöðunni. Hvað hvert skref þarf og hvað er ólíkt milli neta."
---

# Senda rafræna reikninga með keðju

Þessar leiðbeiningar sýna hvernig keðja sendir bókaða sölureikninga og kreditreikninga sem rafræna
reikninga og fylgist með stöðu þeirra, og hvað hvert skref þarf. Þetta er yfirlit yfir verkflæðið. Um
það að senda einn reikning með því að biðja aðstoðarmanninn þinn, og um merkingu stöðugildanna, sjá
[Senda rafræna reikninga](./send-invoices.md). Um það að ræsa keðjuna þegar notandi velur **Senda** eða
**Bóka og senda** í Business Central, sjá
[Senda UBL-skjöl með Senda í Business Central](./send-from-business-central.md).

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation og Bifröst Ísland DocEx | DocEx býr til rafræna reikninginn og talar við netið |
| Bifröst Orchestrator | Hann keyrir keðjuna og tímasetur hana |
| Bifröst Attachments | Aðeins þegar keðjan býr sjálf til skrá rafræna reikningsins og sendir hana áfram. Sjá [Tvær leiðir til að senda](#two-ways-to-send) |
| Net sem er sett upp og prófað: Advania, InExchange, Unimaze eða Centara | Sjá [Áður en þú byrjar](./send-invoices.md#before-you-start) |
| Kennitölur fyrirtækisins og viðskiptamannanna | Netin finna sendanda og viðtakanda eftir þeim |
| Heimild til að senda skjöl í gegnum DocEx og til að keyra keðjur | Keðjan keyrir sem notandinn sem ræsir hana, eða sem notandinn sem tímasetning hennar keyrir sem. Sjá [Heimildir](/iceland-docex/#permissions) |
| Vinnsluröð sem er í gangi, fyrir tímasetta keðju | Tímasetning sem er stofnuð á meðan vinnsluröðin er ekki í gangi gerir ekkert |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Finna bókuð skjöl sem eru ósend"] --> B["2. Athuga viðtakandann"]
  B --> C["3. Senda"]
  C --> D["4. Bókaða skjalið sýnir auðkenni og stöðu"]
  D --> E["5. Lesa afhendingarstöðuna síðar"]
  B -. "ekkert móttökufang rafrænna reikninga" .-> P["Manneskja ákveður"]
  C -. "netið hafnar" .-> P
  E -. "afhending mistókst" .-> P
```

## Skrefin {#the-steps}

1. **Finndu skjölin.** Til að senda eitt skjal fær keyrslan númer þess. Til að senda allt sem er ósent
   les fyrsta skrefið bókuðu reikningana þar sem **Auðkenni skjalaskipta** er autt, eftir afmörkun sem þú
   velur, til dæmis á reikningsnúmer eða bókunardagsetningu. Næsta skref keyrir síðan einu sinni fyrir
   hvern þeirra.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða bókuðu sölureikningar frá þessari viku hafa ekki verið sendir sem rafrænir reikningar?“

   :::

2. **Athugaðu viðtakandann.** Bættu við athugunarskrefi sem stöðvar fyrir sendingu þegar
   viðskiptamaðurinn hefur enga kennitölu eða getur ekki tekið við rafrænum reikningum. Skjalið er þá
   áfram **Ekki sent** og keyrsluskýrslan nefnir það.

3. **Sendu.** Eitt skref sendir eitt skjal um eitt net. Notaðu eina keðju fyrir hvert net, eða eina
   grein fyrir hvert net innan keðju. Þegar eitt skjal af mörgum bregst eru hin samt send, og næsta
   keyrsla tekur aðeins þau sem eru enn ósend. Skjal sem netið svaraði ekki fyrir er eitt þeirra; sjá
   [Það sem getur farið úrskeiðis](#what-can-go-wrong).

   :::tip[Dæmi um fyrirmæli]

   „Keyrðu keðjuna sem sendir ósenda reikninga um Centara og segðu mér hve margir voru sendir og hverjir brugðust.“

   :::

4. **Bókaða skjalið sýnir niðurstöðuna.** Þegar netið tekur við skjalinu er **Auðkenni skjalaskipta**
   fyllt út og **Staða skjalaskipta** verður **Sent til skjalaskiptaþjónustu**. Skjal er sent einu sinni: annarri
   sendingu er hafnað áður en kallað er á netið og reitirnir breytast ekki.

5. **Lestu afhendingarstöðuna síðar.** Keðja getur ekki beðið innan keyrslu þar til staðan breytist.
   Notaðu aðra keðju, eða tímasetningu, sem les stöðuna hjá netinu fyrir skjöl sem eru enn **Sent til
   skjalaskiptaþjónustu** eða **Tenging við viðtakanda bíður**.

   :::tip[Dæmi um fyrirmæli]

   „Uppfærðu afhendingarstöðu rafrænu reikninganna sem við sendum í þessari viku og teldu upp þá sem mistókust.“

   :::

## Tvær leiðir til að senda {#two-ways-to-send}

| Leið | Hvað keðjan gerir | Staðfest í prófunum fyrir |
|---|---|---|
| **Netskrefið býr til rafræna reikninginn** | Eitt skref tekur númer bókaða skjalsins, býr til rafræna reikninginn og sendir hann | Advania, InExchange, Unimaze og Centara: reikninga og kreditreikninga, beint út frá númeri bókaða skjalsins |
| **Keðjan býr til skrána** | Skref lesa bókaða skjalið, búa til skrá rafræna reikningsins og hengja hana við bókaða skjalið. Síðasta skrefið skilar skránni til netsins | Unimaze: reikninga. Skráin var rétt búin til fyrir reikninga og kreditreikninga án afsláttar í Peppol BIS Billing 3.0 |

Notaðu fyrri leiðina þar sem hún er í boði: hún hefur færri skref og netskrefið beitir eigin athugunum.
Notaðu seinni leiðina þegar þú þarft skrána sjálfa, til dæmis til að geyma hana með bókaða skjalinu.

Öll fjögur netin styðja fyrri leiðina fyrir reikninga og kreditreikninga.

## Það sem er ólíkt milli neta

- **Hvað svar við sendingu sem tókst inniheldur.** Hvert net svarar á sinn hátt, svo skilyrðið fyrir
  því að sendingarskrefið hafi tekist er ólíkt. Innbyggða hjálpin við hverja aðgerð sýnir hvað svar
  hennar inniheldur. Ekki miða við almennt gildi á borð við „tókst“.
- **Staða eftir sendingu.** Advania og Unimaze geta skilað stöðunni **Tenging við viðtakanda bíður** á undan
  **Afhent viðtakanda**.
- **Prufusendingar.** Notaðu prófunarumhverfi netsins fyrst. Sum prófunarumhverfi leyfa aðeins fáar
  sendingar.

## Það sem getur farið úrskeiðis {#what-can-go-wrong}

- **Þegar sent.** Skrefið bregst áður en kallað er á netið. Lestu stöðuna í stað þess að senda aftur.
- **Netið hafnar skjalinu.** Skrefið bregst með skilaboðum netsins og bókaða skjalið er áfram **Ekki
  sent**. Leiðréttu gögnin og keyrðu aftur.
- **Ekkert svar frá netinu.** Athugaðu hvort útsendar HTTP-beiðnir séu leyfðar fyrir forritið. Í nýrri
  uppsetningu er slökkt á þeim. Sjá [Áður en þú byrjar](./send-invoices.md#before-you-start). Netið
  gæti hafa tekið við skjalinu þótt bókaða skjalið sé ekki merkt sem sent, og næsta keyrsla myndi þá
  senda það aftur. Spyrðu netið fyrst og hafðu skjalið utan afmörkunarinnar þar til svarið liggur
  fyrir.
- **Tímasetningin keyrir ekki.** Athugaðu vinnsluröðina. Sjá
  [Hafa eftirlit með vinnsluröðum](/orchestrator/usage/job-queue-supervision/).

## Næstu skref

- [Senda rafræna reikninga](./send-invoices.md): einn reikningur í einu, og stöðugildin
- [Senda UBL-skjöl með Senda í Business Central](./send-from-business-central.md): forstillingin, atburðurinn og keðjan
- [Taka á móti rafrænum skjölum með keðju](./receive-with-playbook.md): reikningar frá netinu og svör til birgis
- [Búa til og keyra keðjur](/orchestrator/usage/playbooks/)
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
