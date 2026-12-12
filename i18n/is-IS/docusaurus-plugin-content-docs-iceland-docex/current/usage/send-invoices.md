---
title: "Senda rafræna reikninga"
sidebar_label: "Senda rafræna reikninga"
sidebar_position: 1
description: "Athugaðu hvort viðskiptamaður geti tekið á móti rafrænum reikningi, sendu bókaðan sölureikning eða kreditreikning og fylgstu með afhendingunni hjá aðstoðinni."
---

# Senda rafræna reikninga

**Bókaður sölureikningur eða kreditreikningur fer út sem rafrænn reikningur á Peppol BIS 3.0 sniði.**
Þú biður aðstoðina að senda hann og að segja þér hvort hann hafi verið afhentur. Á bókuðum
sölureikningi er engin sérstök sendingaraðgerð fyrir þetta forrit, og síðan sýnir ekki stöðuna. Sömu
skref eiga við um bókaðan sölukreditreikning.

Þú þarft samning við eitt af netunum á **Uppsetning skjalaskipta**: **Advania**, **Unimaze** eða
**Centara**. Byrjaðu á prófunarumhverfi netsins og sendu eitt skjal frá upphafi til enda áður en þú
skiptir yfir í raunumhverfi.

## Áður en þú byrjar {#before-you-start}

1. Settu upp Bifröst Foundation og **Bifrost Iceland DocEx**, og leyfðu útsendar HTTP-beiðnir í
   [uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/). Ekkert fer til
   skjalaskiptanets fyrr en HTTP-beiðnir eru leyfðar.
2. Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning skjalaskipta** í flokknum **Forrit**. Sama síða
   opnast af síðunni **Bifröst**, undir **Tengt**, **Uppsetning skjalaskipta**. Hjálpin við síðuna er
   [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/).
3. Fyrir netið sem þú notar velur þú prófunarumhverfið, geymir innskráningarupplýsingarnar í földum
   glugga og keyrir tengingarprófunina. Síðan sýnir aðeins **Geymdar** eða **Ekki skráðar**. Hún sýnir
   leyndarmálið aldrei aftur.
   - **Advania:** umhverfi **Prófun**, síðan **Prófa Advania tengingu**.
   - **Unimaze:** umhverfi **Prófun**, síðan **Prófa Unimaze tengingu**.
   - **Centara:** umhverfi **Sandkassi**, síðan **Athuga Centara tengingu**. Centara notar
     biðlaraauðkenni og biðlaraleyndarmál, ekki notandanafn og lykilorð.
4. Í **Fyrirtækjaupplýsingum** er **Kennitala** kennitala fyrirtækisins. Netin þekkja fyrirtækið á
   henni. Viðskiptamaðurinn þarf líka kennitölu svo netið finni viðtakandann.
5. Biddu aðstoðina að athuga viðtakandann áður en þú sendir í fyrsta sinn: hvort viðskiptamaðurinn geti
   tekið á móti rafrænum reikningi, og hvaða tegundum skjala. Ef hann getur það ekki skaltu laga
   kennitöluna eða senda ekki.

**Advania** og **Unimaze** bjóða líka **Hermir**. Það val helst inni í Business Central og kallar ekki á
netið. Notaðu það aðeins til að æfa skrefin. Raunverulegt prófunarskjal notar **Prófun** og samninginn
þinn við netið.

![Uppsetning skjalaskipta með Advania og Unimaze á Hermir. Innskráningarupplýsingar eru Ekki skráðar þar til þú vistar þær.](/img/guides/is-is/iceland-docex-send-invoices-setup.png)

Þeir sem senda skjöl þurfa `BIFROST Full ori`.

## Senda bókaðan sölureikning {#send-a-posted-sales-invoice}

1. Bókaðu sölureikninginn í Business Central eins og þú gerir venjulega. Rafræni reikningurinn er
   byggður á bókaða skjalinu, ekki á opna reikningnum.
2. Biddu aðstoðina að senda þann bókaða reikning sem rafrænan reikning. Segðu til ef PDF-skjalið á að
   fylgja með. Nefndu reikningsnúmerið svo rétt skjal sé sent.
3. Þegar netið tekur við segir aðstoðin **Sent í skjalaskiptaþjónustu**.
4. Skjal sem þegar hefur verið sent, bíður viðtakandans eða hefur verið afhent er ekki sent aftur.
   Biddu um að senda það aftur aðeins þegar þú meinar það.

![Bókaður sölureikningur 103033 fyrir Mock Buyer ehf. Síðan hefur enga sendingaraðgerð.](/img/guides/is-is/iceland-docex-send-invoices-posted.png)

## Fylgjast með stöðunni {#follow-the-status}

Biddu aðstoðina um stöðu bókaða sölureikningsins eða bókaða sölukreditreikningsins. Síðan sýnir ekki
stöðuna, svo svarið er hvernig þú fylgist með.

| Staða | Hvað hún þýðir |
|---|---|
| Ekki sent (autt eða **Ekki sent**) | Skjalið hefur ekki verið afhent skjalaskiptaneti. |
| **Sent í skjalaskiptaþjónustu** | Netið tók við skjalinu. |
| **Bíður tengingar við viðtakanda** | Netið er með skjalið og er enn að afhenda það. |
| **Afhent viðtakanda** | Viðtakandinn hefur skjalið. |
| **Afhending mistókst** | Netið gat ekki afhent skjalið. |

Biddu aðstoðina að endurnýja stöðu þess bókaða skjals. Þú getur líka beðið um söguna: hvað var prófað,
og hvað viðtakandinn sér. Með **Hermir** helst kallið inni í Business Central og bókaða skjalið er ekki
merkt sent.

## Algeng villur {#common-errors}

- **Þegar sent.** Aðstoðin hafnar sendingunni og segir þér núverandi stöðu skjalaskipta. Skjalið er
  óbreytt. Sendu það aftur aðeins með því að biðja sérstaklega um það.
- **Innskráningarupplýsingar vantar, eða tengingarprófunin mistókst.** Opnaðu **Uppsetning
  skjalaskipta**. Ef netið segir **Ekki skráðar** skaltu slá innskráningarupplýsingarnar inn aftur og
  prófa tenginguna fyrir það net.
- **Fyrirtækið eða viðskiptamaðurinn hefur enga kennitölu.** Fylltu út **Kennitala** í
  **Fyrirtækjaupplýsingum** og á viðskiptamanninum, og athugaðu viðtakandann aftur.
- **Viðskiptamaðurinn getur ekki tekið við þessu skjali.** Athugun viðtakanda segir það. Sendu ekki
  fyrr en viðskiptamaðurinn er skráður fyrir rafræna reikninga, eða sendu á annan hátt.
- **Netið svaraði ekki.** Kallið er í **Annáll beiðna**, með innskráningarupplýsingarnar faldar.
  Lagaðu tenginguna og reyndu sama bókaða skjalið aftur. Skjal sem aldrei fór úr Business Central er
  hægt að senda án þess að biðja um að þvinga sendinguna.

## Dæmi um það sem þú getur beðið um {#example-prompts}

Þetta var prófað í æfingafyrirtæki með **Hermir** valið, svo ekkert fór úr Business Central.

- *„Getur viðskiptamaðurinn með kennitöluna BIFT-MOCK-001 tekið á móti rafrænum reikningi?“* Aðstoðin
  segir að viðtakandinn geti tekið við.
- *„Sendu bókaðan sölureikning 103033 sem rafrænan reikning.“* Æfingakallið tekst. Bókaði reikningurinn
  er ekki merktur sendur, því ekkert var afhent skjalaskiptaneti.
- *„Hvað varð um skjalið sem netið er með?“* Æfingasvarið er að það hafi verið afhent.

## Áfram {#where-to-go-next}

Reikningar frá birgjum eru önnur leið:
[Skjöl á innleið frá upphafi til enda](/iceland-docex/incoming-documents/).

Peppol-kóðar og reikningarnir á mótteknum reikningi eru á
[BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/) og
[VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/).
