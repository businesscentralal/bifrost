---
id: service-orders
title: "Þjónustupantanir frá tilboði að reikningi"
sidebar_label: "Þjónustupantanir"
sidebar_position: 1
description: "Breyttu þjónustutilboði í pöntun, úthlutaðu forða, gefðu út og bókaðu pöntunina og afturkallaðu afhendingar þegar skilyrði leyfa."
---

# Þjónustupantanir frá tilboði að reikningi

Fylgdu þessum leiðbeiningum til að skipuleggja vinnu út frá samþykktu þjónustutilboði, reikningsfæra hana og yfirfara niðurstöðurnar í Business Central. Þú getur beðið tengda aðstoð um að framkvæma skrefin og skoðað svo niðurstöðurnar á stöðluðum þjónustusíðum. Bifröst bætir ekki við sérstakri þjónustupöntunarsíðu.

Heiti á skjánum fara eftir tungumáli og staðfærslu Business Central. Í myndunum er íslenska valin sem viðmótstungumál en sum heiti á þjónustusíðum eru enn á ensku. **Release Status** heitir **Afgreiðslustaða** í íslenskri staðfærslu, **Release to Ship** heitir **Gefa út til afhendingar** og **Loaner No.** heitir **Nr. lánshlutar**.

## Afgreiðslustaða og bókað magn

**Afgreiðslustaða** breytist þegar þjónustupöntun er gefin út eða enduropnuð, en ekki með venjulegri reitabreytingu. Bókun viðheldur **Afhent magn**, **Reikningsfært magn**, **Notað magn** og samsvarandi stofnmagni. Ekki er hægt að yfirskrifa þetta bókaða magn með venjulegri breytingu í gegnum aðstoðarmann. Yfirfarðu bókuð þjónustuskjöl og notaðu leiðréttingarferli þjónustu þegar leiðrétta þarf bókaða vinnu.

## Dæmi um fyrirmæli

Opnaðu eða tilgreindu fyrst tilboðið eða pöntunina sem þú vilt vinna með. Þú getur síðan beðið tengdan aðstoðarmann um eftirfarandi:

- “Taktu saman þetta þjónustutilboð og lýstu verkinu sem er beðið um.”
- “Breyttu þessu samþykkta tilboði í þjónustupöntun og segðu mér pöntunarnúmerið.”
- “Hver getur unnið þetta verk í tvær klukkustundir á morgun? Sýndu mér tillögu að forða og útskýrðu valið.”
- “Úthlutaðu þeim forða á þjónustuvöruna í þessari pöntun í tvær klukkustundir í fyrramálið klukkan níu.”
- “Forskoðaðu afhendingu og reikningsfærslu þessarar þjónustupöntunar og taktu saman færslurnar sem yrðu til.”
- **Breyttu tilboðinu í pöntun:** “Breyttu þjónustutilboði W8A299-SQ1 í þjónustupöntun og segðu mér nýja pöntunarnúmerið.”
- **Gefðu pöntunina út:** “Gefðu út þjónustupöntun W8A299-SO1 og segðu mér afgreiðslustöðu hennar.”
- **Forskoðaðu, bókaðu og reikningsfærðu:** “Forskoðaðu bókun þjónustupöntunar W8A299-SO1 með kostinum Afhenda og reikningsfæra og taktu saman færslurnar. Ekki bóka strax.”
- **Lánaðu og taktu við lánsbúnaði:** “Lánaðu lánsbúnað W8A299-L1 á þjónustuvörulínu 10000 í þjónustupöntun W8A299-SO1.”
- **Lánaðu og taktu við lánsbúnaði (móttaka):** “Lánsbúnaður W8A299-L1 er kominn til baka. Taktu við honum og segðu mér hvenær láninu var lokað.”
- **Leiðréttu verð fyrir reikningsfærslu:** “Forskoðaðu verðleiðréttingu fyrir þjónustuvörulínu 10000 í pöntun W8A299-SO1 og sýndu mér núverandi og fyrirhugaða heildarupphæð.”

## Undirbúðu vinnuna

1. Farðu yfir [forsendur þjónustustjórnunar](../index.md#before-you-start).
2. Opnaðu **Þjónustutilboð** með leitinni í Business Central. Stofnaðu eða veldu tilboðið fyrir vinnuna sem viðskiptamaðurinn hefur samþykkt.
3. Athugaðu viðskiptamann, greiðanda og þjónustuvörulínur. Kerfisstjóri þarf að hafa sett upp númeraröð fyrir þjónustupantanir.
4. Ákveddu hvaða forða, dagsetningu, tímafjölda, varahluti og gjöld verkið krefst. Athugaðu bókunardagsetningu og magn á þjónustulínunum áður en þú bókar.

Þjónustuvörulína tilgreinir tækið sem er til viðgerðar eða viðhalds. Þjónustulínur hennar tilgreina forða, varahluti og gjöld. Úthlutun forða ráðstafar fyrirhuguðum vinnustundum á þjónustuvörulínuna en reikningsfærir þær ekki.

![Þjónustutilboð SQ000001 fyrir tilbúinn viðskiptamann með einni þjónustuvörulínu, sýnt í Business Central með íslensku viðmóti.](/img/guides/is-is/service-management-service-orders-quote.png)

## Breyttu tilboðinu í pöntun

1. Segðu aðstoðinni hvaða þjónustutilboði á að breyta. Tilgreindu tilboðsnúmerið og biddu hana um að gera þjónustupöntun.
2. Skráðu nýja pöntunarnúmerið. Opnaðu **Þjónustupantanir** með leitinni og opnaðu pöntunina.
3. Athugaðu að viðskiptamaður og þjónustuvörulínur samsvari samþykkta tilboðinu. Notaðu nýja pöntunarnúmerið í næstu skrefum.
4. Ef niðurstaðan segir að úthluta þurfi forða aftur skaltu gera það á nýju pöntuninni áður en þú gefur hana út.

Umbreytingin notar staðlaða ferlið **Gera pöntun** í Business Central. Það stofnar þjónustupöntun og fjarlægir tilboðið. Ef beiðni rennur út á tíma eða niðurstaðan er óljós skaltu leita að nýju pöntuninni áður en þú biður aftur um umbreytingu.

## Úthlutaðu forða

1. Tilgreindu pöntunina og þjónustuvörulínuna sem vinna á við. Biddu aðstoðina um tillögur að forða fyrir fyrirhugað tímabil.
2. Yfirfarðu hæfni, þjónustusvæði og lausa tíma. Tillögur breyta engu.
3. Veldu forða eða forðaflokk. Biddu aðstoðina um að úthluta fyrirhuguðum vinnustundum á pöntunarlínuna og tilgreindu dagsetningu og tíma verksins.
4. Opnaðu úthlutanir fyrir valda þjónustuvörulínu á pöntuninni. Athugaðu forða, úthlutunardagsetningu og úthlutaðar vinnustundir.
5. Ef áætlunin breytist skaltu biðja um að breyta úthlutuninni og yfirfara nýjan forða og tímafjölda.

Úthlutun utan þjónustusvæðis er hafnað nema þú samþykkir hana sérstaklega. Leiðréttu svæðið eða samþykktu undantekninguna að yfirlögðu ráði. Ekki er hægt að úthluta á pantanir eða þjónustuvörulínur sem er lokið með þessu ferli.

![Úthlutun forða á þjónustupöntun: virk úthlutun upp á 20 klukkustundir fyrir einn forða á þjónustuvörulínunni, sýnd með íslensku viðmóti.](/img/guides/is-is/service-management-service-orders-allocation.png)

## Gefðu pöntunina út

1. Yfirfarðu viðskiptamann, þjónustuvörulínur, úthlutanir og þjónustulínur á síðunni **Þjónustupantanir**.
2. Biddu aðstoðina um að gefa pöntunina út. Athugaðu reitinn **Afgreiðslustaða** á pöntuninni; hann á að sýna að pöntunin sé gefin út til afhendingar.
3. Ef breyta þarf útgefinni pöntun skaltu biðja um að opna hana aftur, gera breytingarnar og gefa hana út á ný þegar hún er tilbúin.

Útgáfa og enduropnun nota staðlaðar athuganir Business Central. Pöntun sem þegar er útgefin er ekki gefin út aftur. Staða verks og afgreiðslustaða eru ekki það sama: útgáfa pöntunar þýðir ekki ein og sér að viðgerð sé lokið eða að hún hafi verið reikningsfærð.

## Forskoðaðu, bókaðu og reikningsfærðu

1. Athugaðu þjónustulínur, verð, bókunardagsetningu og magn til afhendingar, notkunar eða reikningsfærslu.
2. Biddu aðstoðina um að forskoða bókunina með þeim bókunarkosti sem þú ætlar að nota. Yfirfarðu færslurnar og leystu villur frá Business Central áður en þú heldur áfram. Forskoðun bókar ekki færslur.
3. Veldu bókunarkost sérstaklega:

   | Bókunarkostur | Hvenær hann á við |
   | --- | --- |
   | **Afhenda** | Bóka á afhendinguna og reikningsfæra síðar. |
   | **Reikningsfæra** | Reikningsfæra á magn sem þegar hefur verið afhent. |
   | **Afhenda og reikningsfæra** | Bóka á afhendingu og reikning saman. |
   | **Afhenda og nota** | Bóka á afhendingu og notkun án reiknings. |

4. Staðfestu pöntunina og bókunarkostinn við aðstoðina. Bókun krefst sérstakrar bókunarheimildar sem er lýst í [forsendunum](../index.md#before-you-start).
5. Skráðu númer bókuðu skjalanna. Opnaðu **Bókaðar þjónustuafhendingar** með leitinni og síðuna **Bókaðir þjónustureikningar** ef þú reikningsfærðir. Athugaðu viðskiptamann, línur, magn og heildarupphæðir.

Bókun breytir bókhaldi og birgðum. Það afturkallar ekki bókun að endurtaka beiðnina. Ef niðurstaðan er óljós skaltu skoða bókuð skjöl og eftirstöðvar magns á pöntuninni áður en þú reynir aftur. Business Central getur fjarlægt pöntun þegar allt verkið hefur verið bókað; notaðu númer bókuðu skjalanna til að finna niðurstöðuna.

Ef reikningsfæra á nokkrar samræmanlegar afhendingar saman skaltu biðja aðstoðina um að safna þeim á óbókaðan þjónustureikning. Yfirfarðu reikninginn, forskoðaðu bókun hans og staðfestu bókunina sérstaklega.

![Bókaður þjónustureikningur sem varð til úr pöntuninni, með viðskiptamanni, pöntunarnúmeri og forðalínu, sýndur með íslensku viðmóti.](/img/guides/is-is/service-management-service-orders-posted-invoice.png)

## Afturkallaðu afhendingu eða notkun þegar skilyrði leyfa

1. Opnaðu **Bókaðar þjónustuafhendingar** og finndu afhendinguna sem á að leiðrétta. Tilgreindu línurnar og athugaðu hvort þær hafi verið reikningsfærðar eða notaðar.
2. Ef magnið hefur verið afhent en hvorki notað né reikningsfært skaltu biðja aðstoðina um að afturkalla afhendingarlínurnar.
3. Ef magnið hefur verið notað en ekki reikningsfært skaltu biðja um að afturkalla notkun í staðinn.
4. Yfirfarðu afhendinguna og valdar línur og staðfestu svo afturköllunina.
5. Opnaðu bókuðu afhendinguna aftur og athugaðu leiðréttingarlínurnar. Opnaðu upprunalegu þjónustupöntunina og yfirfarðu magnið sem skilað var á hana áður en þú skipuleggur eða bókar verkið á ný.

Afturköllun varðveitir bókuðu afhendinguna og bætir við leiðréttingarfærslum. Upprunalega pöntunarlínan þarf enn að vera til og Business Central þarf að leyfa bakfærslu vörufærslnanna. Ekki er hægt að afturkalla afhendingarlínur sem stofnuðu þjónustuvörur. Ekki er heldur hægt að leiðrétta reikningsfærðar línur með afturköllun afhendingar eða notkunar; notaðu kreditreikning þjónustu til að leiðrétta reikningsfærðar upphæðir.

Notaðu sérstaka, óreikningsfærða afhendingu þegar þú prófar afturköllun í fyrsta sinn. Afhending sem þegar hefur verið reikningsfærð samkvæmt kaflanum hér á undan hentar ekki sem dæmi um afturköllun afhendingar.

![Bókaðar afhendingarlínur þjónustu eftir afturköllun: upphaflega línan og leiðréttingarlína með neikvæðu magni, sýndar með íslensku viðmóti.](/img/guides/is-is/service-management-service-orders-undo-result.png)

## Lánaðu og taktu við lánsbúnaði

1. Tilgreindu þjónustuvörulínuna á opnu þjónustupöntuninni og veldu tiltækan lánsbúnað. Athugaðu að hann sé hvorki lokaður né þegar í útláni og að enginn lánsbúnaður sé þegar í útláni á línunni.
2. Biddu aðstoðina um að lána búnaðinn á pöntunarlínuna.
3. Opnaðu **Lánsbúnaður** með leitinni og skoðaðu útlánsstöðu búnaðarins og lánasögu hans.
4. Þegar viðskiptamaðurinn skilar búnaðinum skaltu biðja aðstoðina um að taka við honum. Tilgreindu lánsbúnaðinn, pöntunarlínu hans eða bókaða afhendingarlínu.
5. Athugaðu að láninu sé lokið og að móttökudagsetning og tími hafi verið skráð.

Útlán hefst á þjónustuvörulínu pöntunar. Við móttöku má einnig finna lánið út frá bókaðri afhendingarlínu eða númeri lánshlutar. Taktu við lánsbúnaði sem er í útláni áður en annar búnaður er lánaður á sömu línu; það skráir ekki skil að breyta númeri lánshlutar beint.

## Leiðréttu verð fyrir reikningsfærslu

1. Tilgreindu þjónustuvörulínuna á pöntuninni eða tilboðinu. Athugaðu að hún sé með þjónustuverðflokk og viðeigandi verðleiðréttingaruppsetningu.
2. Biddu aðstoðina um að forskoða verðleiðréttingu fyrir línuna.
3. Yfirfarðu þjónustulínurnar sem leiðréttingin nær yfir, núverandi upphæð, fyrirhugaða upphæð, afslætti og meðferð virðisaukaskatts. Athugaðu hvort uppsetningin miðast við fast verð, hámark eða lágmark.
4. Beittu leiðréttingunni þegar forskoðunin samsvarar umsömdu verði. Yfirfarðu þjónustulínurnar í Business Central áður en þú bókar.
5. Ef nota á staðlað verð aftur skaltu biðja um að endurstilla leiðréttu línurnar og yfirfara svo endurreiknað verð og afslætti.

Forskoðun verðs breytir engu. Ekki er hægt að leiðrétta eða endurstilla reikningsfærðar línur. Endurstilling endurreiknar staðlað verð; hún tryggir ekki að handfært verð frá því fyrir leiðréttinguna komi aftur. Ef engar línur falla undir leiðréttinguna eða uppsetningu vantar skaltu leiðrétta þjónustuverðuppsetninguna áður en þú reynir aftur.

Næst: skoðaðu styttri dæmi í [notkunardæmunum](../user-scenarios.md) eða farðu aftur í [yfirlit þjónustustjórnunar](../index.md).
