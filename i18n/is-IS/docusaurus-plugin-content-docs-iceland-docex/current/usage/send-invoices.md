---
title: "Senda rafræna reikninga"
sidebar_label: "Senda rafræna reikninga"
sidebar_position: 1
description: "Athugaðu hvort viðskiptamaður geti tekið á móti rafrænum reikningi, sendu bókaðan sölureikning eða kreditreikning og fylgstu með afhendingunni með aðstoðarmanninum þínum."
---

# Senda rafræna reikninga

**Bókaður sölureikningur eða kreditreikningur fer út sem rafrænn reikningur á Peppol BIS 3.0 sniði.**
Þú biður aðstoðarmanninn þinn að senda hann og að segja þér hvort hann hafi verið afhentur. Niðurstaðan
er geymd á bókaða skjalinu, í reitnum **Staða skjalaskipta**. Sömu skref eiga við um bókaðan
sölukreditreikning.

Þú þarft samning við eitt af netunum á **Uppsetning skjalaskipta**: **Advania**, **InExchange**,
**Unimaze** eða **Centara**. Byrjaðu í prófunarumhverfi netsins og sendu eitt skjal frá upphafi til enda áður en þú
skiptir yfir í **Raunumhverfi**.

## Áður en þú byrjar {#before-you-start}

1. Settu upp Bifröst Foundation og **Bifrost Iceland DocEx**, og leyfðu útsendar HTTP-beiðnir í
   [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/). Ekkert fer til
   skjalaskiptanets fyrr en HTTP-beiðnir eru leyfðar.
2. Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning skjalaskipta** í flokknum **Forrit**. Sama síða
   opnast á síðunni **Bifröst**, með hnappnum **Uppsetning** í valmyndastikunni eða úr **Tengt**. Hjálpin við síðuna er
   [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/).
3. Fyrir netið sem þú notar velur þú prófunarumhverfið, slærð innskráningarupplýsingarnar inn í reitina
   í flokki netsins og prófar tenginguna. Reitirnir eru faldir. Geymt lykilorð, API lykill eða
   biðlaraleyndarmál birtist sem átta punktar og geymda gildið er aldrei sýnt aftur.
   - **Advania:** umhverfið **Prófun**, **Notandanafn** og **Lykilorð**, síðan **Prófa Advania
     tengingu**.
   - **InExchange:** umhverfið **Prófun**, **Fyrirtækisauðkenni (UUID)** og **API lykill notanda**,
     síðan **Prófa InExchange tengingu**.
   - **Unimaze:** umhverfið **Prófun**, **Notandanafn** og **Lykilorð eða API lykill**, síðan **Prófa
     Unimaze tengingu**.
   - **Centara:** umhverfið **Prófunarumhverfi**, **Biðlaraauðkenni** og **Biðlaraleyndarmál**, síðan
     **Prófa Centara tengingu**.
4. Í **Fyrirtækjaupplýsingum** geymir **Kennitala fyrirtækis** kennitölu fyrirtækisins. Netin þekkja fyrirtækið á
   henni. Viðskiptamaðurinn sem fær reikninginn þarf líka kennitölu á viðskiptamannaspjaldinu, því
   rafræni reikningurinn er sendur á hana.

Þau sem senda skjöl þurfa heimildasamstæðuna `BIFROST Full ori`.

## Athuga viðtakandann {#check-the-recipient}

Áður en þú sendir viðskiptamanni rafrænan reikning í fyrsta sinn skaltu biðja aðstoðarmanninn að athuga
hvort viðskiptamaðurinn geti tekið á móti honum um netið þitt, og hvaða tegundum skjala. Ef
viðskiptamaðurinn getur ekki tekið á móti rafrænum reikningum skaltu leiðrétta kennitöluna eða senda
reikninginn á annan hátt.

:::tip[Dæmi um fyrirmæli]

„Getur viðskiptamaður 10000 tekið á móti rafrænum reikningum um Centara? Notaðu kennitöluna á
viðskiptamannaspjaldinu.“

:::

## Senda bókaðan sölureikning {#send-a-posted-sales-invoice}

1. Bókaðu sölureikninginn í Business Central eins og þú gerir venjulega. Rafræni reikningurinn er
   byggður á bókaða skjalinu, ekki á opna reikningnum.
2. Biddu aðstoðarmanninn að senda bókaða reikninginn sem rafrænan reikning. Nefndu reikningsnúmerið og
   netið svo rétt skjal fari rétta leið. Ef skrár sem eru hengdar við bókaða reikninginn eiga að fylgja
   með skaltu segja hverjar.

   :::tip[Dæmi um fyrirmæli]

   „Sendu bókaðan sölureikning 103037 sem rafrænan reikning um Unimaze.“

   :::

3. Um InExchange og Centara getur þú beðið aðstoðarmanninn að yfirfara rafræna reikninginn áður en hann er sendur.
   Yfirferðin telur upp allt sem þarf að leiðrétta og sendir ekkert.

   :::tip[Dæmi um fyrirmæli]

   „Yfirfarðu bókaðan sölureikning 103033 hjá Centara áður en hann er sendur og segðu mér hvað þarf að
   leiðrétta.“

   :::

4. Þegar netið tekur við skjalinu verður **Staða skjalaskipta** á bókaða reikningnum **Sent til
   skjalaskiptaþjónustu**.

![Bókaður sölureikningur 103037 áður en hann er sendur.](/img/guides/is-is/iceland-docex-send-invoices-posted.png)

Skjal er sent einu sinni. Bókuðu skjali sem þegar hefur verið sent er hafnað, og sending sem mistekst
er ekki endurtekin sjálfkrafa.

## Fylgjast með stöðunni {#follow-the-status}

Biddu aðstoðarmanninn að lesa afhendingarstöðuna hjá netinu. Svarið er skráð í **Staða skjalaskipta** á
bókaða sölureikningnum eða kreditreikningnum. Til að sjá reitinn opnar þú bókaða skjalið og velur
**Sýna meira** í **Almennt**. Á bókuðum sölureikningi birtist reiturinn ekki fyrr en reikningurinn
hefur verið sendur.

![Bókaður sölureikningur 103035 eftir sendingu, með Sýna meira opið. Staða skjalaskipta er Sent til skjalaskiptaþjónustu.](/img/guides/is-is/iceland-docex-send-invoices-sent.png)

:::tip[Dæmi um fyrirmæli]

„Uppfærðu afhendingarstöðu rafrænu reikninganna sem við sendum í þessari viku og segðu mér hverjir hafa
ekki verið afhentir.“

:::

| Staða | Hvað hún þýðir |
|---|---|
| **Ekki sent** | Skjalið hefur ekki verið afhent skjalaskiptaneti. |
| **Sent til skjalaskiptaþjónustu** | Netið tók við skjalinu. |
| **Tenging við viðtakanda bíður** | Netið er með skjalið og er enn að afhenda það. Á við um Advania og Unimaze. |
| **Afhent viðtakanda** | Skjalið er komið til viðtakanda. |
| **Afhending mistókst** | Netið gat ekki afhent skjalið. Hjá InExchange og Centara getur það líka þýtt að viðskiptamaðurinn hafi hafnað reikningnum eða kreditreikningnum. |

Þegar þú nefnir ekkert skjal eru aðeins skjöl athuguð sem eru enn með stöðuna **Sent til
skjalaskiptaþjónustu** eða **Tenging við viðtakanda bíður**. Tímasett keyrsla getur gert sömu athugun
fyrir þig. Um Advania, InExchange og Unimaze getur þú líka beðið um sögu skjals hjá netinu.

## Algengar villur {#common-errors}

- **Afhending um InExchange mistókst.** Biddu aðstoðarmanninn að senda reikninginn eða kreditreikninginn
  aftur. Það er aðeins hægt ef InExchange tók við skjalinu og tilkynnti síðan að afhending hefði mistekist.

  :::tip[Dæmi um fyrirmæli]

  „Sendu bókaðan sölureikning 103037 aftur um InExchange. Afhendingin mistókst.“

  :::

- **Þegar sent.** Sendingunni er hafnað og aðstoðarmaðurinn segir þér gildið í **Staða skjalaskipta**.
  Bókaða skjalið er óbreytt. Kannaðu hjá viðtakandanum hvort skjalið hafi borist og biddu kerfisstjóra
  Business Central að ákveða næsta skref.
- **Innskráningarupplýsingar vantar, eða tengingarprófunin mistókst.** Opnaðu **Uppsetning
  skjalaskipta**, sláðu innskráningarupplýsingarnar fyrir valið umhverfi inn aftur og prófaðu
  tenginguna við það net.
- **Fyrirtækið eða viðskiptamaðurinn hefur enga kennitölu.** Fylltu út **Kennitala fyrirtækis** í
  **Fyrirtækjaupplýsingum** og kennitöluna á viðskiptamanninum, og athugaðu viðtakandann aftur.
- **Viðskiptamaðurinn getur ekki tekið við þessu skjali.** Athugun viðtakanda segir það. Sendu ekki
  fyrr en viðskiptamaðurinn er skráður fyrir rafræna reikninga, eða sendu á annan hátt.
- **Netið svaraði ekki.** Kallið er skráð á síðunni **Annáll beiðna Bifröst**, með innskráningarupplýsingarnar
  huldar. Spyrðu netið hvort það hafi tekið við skjalinu áður en þú reynir aftur, svo sami reikningur
  fari ekki út tvisvar. Bókaða skjalið er þá ekki merkt sem sent, jafnvel þótt netið hafi tekið við því.

## Næstu skref {#where-to-go-next}

Reikningar frá birgjum fara aðra leið:
[Skjöl á innleið frá upphafi til enda](/iceland-docex/incoming-documents/).

Peppol-kóðar og reikningarnir á mótteknum reikningi eru stilltir í
[BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/) og
[VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/).
