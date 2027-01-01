---
id: production-orders
title: "Framleiðslupantanir frá upphafi til enda"
sidebar_label: "Framleiðslupantanir"
sidebar_position: 1
description: "Stofnaðu framleiðslupöntun út frá sölupöntun, endurnýjaðu hana, gefðu hana út, ljúktu henni og opnaðu hana aftur einu sinni í Business Central."
---

# Framleiðslupantanir frá upphafi til enda

Bifröst framleiðsla hefur engar eigin síður. Forritið vinnur það sem liggur að baki aðgerðum í stöðluðu
framleiðslusíðunum, svo þú fylgir framleiðslupöntun á síðum sem þú þekkir.
Þessi leiðbeining fer í gegnum eina pöntun, frá sölupöntuninni sem myndar eftirspurnina til loknu pöntunarinnar.

Þegar íslenska er valin þýðist skelin: **Heim**, **Stjórna**, **Sýna meira**, **Fleiri valkostir**, **Loka**,
**Vinnudagsetning** og **Athugasemdir**. Heiti framleiðslusíðnanna eru á ensku í þessari uppsetningu, eins og
á myndunum: **Firm Planned Prod. Order**, **Released Production Order** og **Finished Production Order**.

Áður en þú byrjar skaltu setja upp framleiðslu eins og þú gerir í dag: vöru með framleiðsluefnislista og
vinnsluleið, hvort tveggja **Vottað**, og vinnustöð með vinnudagatali. Heimildasamstæðurnar eru í
[yfirlitinu](/manufacturing/). Að breyta stöðu pöntunar og ljúka henni krefst bókunarheimildasamstæðunnar
ofan á aðalheimildasamstæðuna.

## Stofna pöntun út frá sölupöntun {#create-an-order-from-a-sales-order}

1. Gefðu út sölupöntunina. Aðeins útgefin sölupöntun getur stofnað framleiðslupantanir.
2. Biddu um framleiðslupantanir fyrir sölupöntunina. Þú velur aðra af tveimur leiðum:
   - **Ein pöntun fyrir hverja sölulínu**, hver tengd sinni línu.
   - **Ein pöntun fyrir alla sölupöntunina**, með eina pöntunarlínu fyrir hverja sölulínu.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu eina fastákveðna framleiðslupöntun fyrir hverja sölulínu á útgefinni sölupöntun GUIDE-474-SALES. Sýndu pantanirnar og tengsl þeirra við sölulínurnar.“
   :::

3. Pantanirnar eru stofnaðar sem **Fastákveðnar** og teknar frá fyrir sölulínurnar, þannig að eftirspurn og
   framboð haldast tengd.

Í stöðluðu síðunum gerirðu þetta úr sölupöntuninni: **Aðgerðir**, **Plan**, **Planning**, síðan **Create Prod. Order**.
Síðan spyr um stöðu nýju pöntunarinnar (Planned, Firm Planned eða Released) og tegund hennar (Item Order eða
Project Order). Bifröst framleiðsla velur það sama án glugga, svo niðurstaðan er sú sama. Skilaboð nefna nýju
pöntunina og hún birtist á **Firm Planned Prod. Order**.

![Fastákveðin framleiðslupöntun stofnuð út frá sölupöntun, með pöntunarlínu](/img/guides/is-is/manufacturing-production-orders-firm-planned.png)

Þú getur líka stofnað framleiðslupöntun fyrir vöru beint, án sölupöntunar.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu fastákveðna framleiðslupöntun fyrir fimm stykki af vörunni sem heitir GUIDE-474-FRAME, með skiladegi 31. mars 2027.“
:::

## Endurnýja pöntunina og athuga framboð {#refresh-the-order-and-check-availability}

**Endurnýjun** reiknar pöntunarlínur, íhluti úr framleiðsluefnislistanum og aðgerðir úr vinnsluleiðinni.
Endurnýjun er hafnað þegar framleiðsluefnislistinn eða vinnsluleiðin er ekki **Vottuð**, og skilaboðin segja
hvort og hvers vegna.

:::tip[Dæmi um fyrirmæli]
„Endurnýjaðu þessa fastákveðnu pöntun og segðu mér íhlutinn og dagsetningarnar.“
:::

Pöntun sem var stofnuð út frá sölupöntun er tekin frá fyrir sölulínuna. Ef þú endurnýjar hana með **Lines**
valkostinum á er því hafnað með skilaboðunum *Reserved Qty. (Base) must be equal to '0'* í pöntunarlínunni.
Endurnýjaðu hana með **Lines** af, þannig að aðeins vinnsluleið og íhlutir eru reiknuð aftur.

![Íhlutir framleiðslupöntunar eftir endurnýjun, með íhlutnum úr framleiðsluefnislistanum](/img/guides/is-is/manufacturing-production-orders-refreshed.png)

Athugaðu tvennt áður en þú gefur pöntunina út:

:::tip[Dæmi um fyrirmæli]
„Vantar eitthvað af íhlutum, og hvað á pöntunin að kosta?“
:::

- **Framboð íhluta** sýnir hvað vantar, að teknu tilliti til úttekta, svo þú sérð skort áður en framleiðsla hefst.
- **Tölfræði** sýnir áætlaðan kostnað og magn pöntunarinnar.

## Gefa pöntunina út {#release-the-order}

Þegar pöntunin fer í **Útgefin** er hún tiltæk á verkstæðinu og þú getur bókað notkun og afköst. Staðlað
stöðubreyting Business Central keyrir, með afhendingaraðferðum íhluta og vinnustöðva eins og venjulega.
Fastákveðin pöntun fer í Útgefna; útgefin pöntun fer ekki aftur til baka. Business Central gefur útgefnu
pöntuninni númer úr eigin númeraröð, svo númerið sem þú sást á fastákveðnu pöntuninni breytist.

:::tip[Dæmi um fyrirmæli]
„Íhlutinn vantar á lager. Á ég að gefa pöntunina út í dag eða bíða þar til hann er kominn inn? Ekki ljúka pöntuninni.“
:::

![Útgefin framleiðslupöntun með pöntunarlínu](/img/guides/is-is/manufacturing-production-orders-released.png)

## Prenta skjöl fyrir verkgólfið {#print-the-shop-floor-documents}

Biddu um skjal fyrir pöntunina og þú færð það sem PDF:

| Skjal | Til hvers það er |
|---|---|
| Verkspjald | Aðgerðir pöntunarinnar, með tíma og íhlutum sem hver þeirra þarf. |
| Efniskaupatillaga | Íhlutir sem þarf að sækja á lager, með eftirstöðvum magns. |
| Vöntunarlisti | Íhlutir sem ekki eru til á lager í því magni sem pöntunin þarf. |
| Tínslulisti | Íhlutir sem á að tína fyrir pöntunina, eftir vörum. |

:::tip[Dæmi um fyrirmæli]
„Prentaðu verkspjaldið og tínslulistann fyrir útgefnu pöntunina.“
:::

Verkspjaldið, efniskaupatillagan og vöntunarlistinn nota skýrsluna sem fyrirtækið hefur valið á síðunni
**Skýrsluval – Framleiðsla**, með útliti hennar. Tínslulistinn notar alltaf stöðluðu skýrsluna.
Ef útlitið er Excel-útlit notar PDF-skjalið Word-útlit skýrslunnar í staðinn, eða RDLC-útlit ef skýrslan á
ekkert Word-útlit. Þetta gildir aðeins um þetta PDF-skjal. Útlitið sem fyrirtækið hefur valið breytist ekki.

Þú getur beðið um annað tungumál með kóða af síðunni **Tungumál**.

Prentun breytir engu í Business Central. Ef ekkert er til að prenta, til dæmis vöntunarlisti fyrir pöntun sem
ekkert vantar í, færðu skilaboð um það í stað auðrar síðu. Þú þarft eina af heimildasamstæðunum
`BIFROST Read ori`, `BIFROST Mfg ori` eða `BIFROST Full ori` og hlutverk í Business Central sem leyfir þér að
lesa framleiðslupantanir og skýrsluval og keyra skýrsluna.

## Ljúka pöntuninni {#finish-the-order}

Þegar pöntun er lokið er bókuð afturvirk notkun, vinna í vinnslu er leiðrétt og pöntunin fer í **Lokið**.
Ekki er hægt að afturkalla það, nema með einni enduropnun sem lýst er hér að neðan.

Athugaðu fyrst. Athugunin breytir engu og segir hvað myndi stöðva eða vara við:

| Niðurstaða | Merking |
|---|---|
| Afköst vantar | Lína hefur minni afköst en magn hennar. Bókaðu afköstin, eða ljúktu samt ef það er ætlunin. |
| Notkun vantar | Íhlutur hefur minni notkun en búist var við. Bókaðu hana, eða ljúktu samt ef það er ætlunin. |
| Notkun eða afkastageta bókuð án afkasta | Ekki er hægt að ljúka pöntuninni fyrr en afköst eru bókuð, nema þú lýkur sérstaklega án afkasta. |
| Útistandandi verktakainnkaupapöntun | Móttaktu eða eyddu innkaupapöntuninni fyrst. |
| Útistandandi tínsla fyrir íhluti | Skráðu eða eyddu tínslunni fyrst. |

Aðeins **útgefinni** pöntun er hægt að ljúka. Ef pöntunin breytist á meðan henni er lokið er engu breytt og
þú reynir aftur.

![Lokuð framleiðslupöntun](/img/guides/is-is/manufacturing-production-orders-finished.png)

## Opna lokna pöntun aftur {#reopen-a-finished-order}

Lokna pöntun má opna aftur **einu sinni**. Hún fer aftur í **Útgefin** svo þú getir bókað afköst eða notkun
sem vantaði, og engar færslur eru bókaðar við enduropnunina sjálfa. Enduropnun er hafnað þegar:

- pöntunin hefur þegar verið opnuð aftur einu sinni,
- lína hefur engin bókuð afköst, eða
- pöntunin hefur verðmætisfærslur með verðmatsdagsetningu fyrir *Elsta leyfða verðmatsdagsetning* í
  birgðauppsetningu.

Þegar þú hefur bókað það sem vantaði skaltu ljúka pöntuninni aftur. Haltu áfram með
[Bóka notkun og afköst](./production-journal.md).

## Stöðu- og lokareitir {#status-and-completion-fields}

Stöðu-, loka- og enduropnunaraðgerðir framleiðslupöntunar viðhalda **Staða**, **Lokið dags.** og **Enduropnað**. Ekki er hægt að stilla þessa reiti með venjulegri breytingu í gegnum aðstoðarmann. Ljúktu viðeigandi framleiðsluferli og yfirfarðu stöðuna og færslurnar sem verða til; breyting á stöðureit kemur ekki í stað þess að ljúka pöntun eða enduropna hana.
