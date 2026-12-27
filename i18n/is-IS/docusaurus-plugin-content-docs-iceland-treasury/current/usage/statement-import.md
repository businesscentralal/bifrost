---
id: statement-import
title: "Innfærsla bankayfirlits í bankaafstemmingu"
sidebar_label: "Innfærsla yfirlits"
description: "Færðu bankayfirlit frá íslenska bankanum þínum inn í bankaafstemmingu í Business Central, lestu samantektina og afstemmdu línurnar."
---

# Innfærsla bankayfirlits í bankaafstemmingu

Notaðu þessar leiðbeiningar til að sækja yfirlit frá bankanum í **bankaafstemmingu** og afstemma það. Þetta virkar eins hjá
öllum bönkum sem forritið styður. Hver banki hefur sitt innflutningssnið og forritið bætir við því sem það þarf ofan á
staðlaða innfærslu í Business Central.

## Áður en þú byrjar

- Bankinn er settur upp á [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/) (sjá [Uppsetning](/iceland-treasury/#set-it-up)).
- Bankareikningurinn í Business Central hefur **Innflutningssnið bankayfirlits** bankans og reikningsnúmerið í bankanum í **Númer bankareiknings**.
- Þú hefur heimildasamstæðuna `BIFROST TStmt ori` eða `BIFROST Full ori`.

## Skref

1. Opnaðu **Afstemming bankareikninga** og veldu bankareikninginn.
2. Veldu **Flytja inn bankayfirlit**. Business Central sækir yfirlitið frá bankanum með innflutningssniði reikningsins.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir aðalreikninginn okkar?“

   :::

3. Eftir innfærsluna skaltu velja **Sýna samantekt** í tilkynningunni. Fyrir bankareikning sýnir síðan **Innfærsla yfirlits — samantekt**:
   - **Niðurstaða**: bankareikninginn, yfirlitsnúmerið og hve margar afstemmingarlínur voru stofnaðar.
   - **Aðvörun**: til dæmis ef upphafsstaða reiknuð úr fyrstu línu stemmir ekki.
   - **Stöður**: reiknaða opnunarstöðu og lokastöðu, stöðu frá banka, ráðstöfunarfé, yfirdráttarheimild og upphæð sem bíður bókunar.
   - **Reikningur**: reikningsnúmer, IBAN, mynt, eiganda og stöðu eins og bankinn skilaði.

   Innflutningur kortafærslna sýnir færri reiti. Sjá
   [Innfærsla yfirlits — samantekt](/help/iceland-treasury/statement-import-summary/#card-imports-from-landsbankinn).

   :::tip[Dæmi um fyrirmæli]

   „Stemmir reiknaða lokastaðan við stöðuna sem bankinn gaf upp?“

   :::

4. Lokaðu samantektinni. Innfærðu línurnar eru komnar í afstemminguna. Afstemmdu þær eins og venjulega í Business
   Central: paraðu hverja línu við færslu eða notaðu **Para sjálfvirkt**.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða línur í þessari afstemmingu hafa enga pörun enn?“

   :::

5. Þegar línurnar eru paraðar og staðan stemmir skaltu bóka afstemminguna eins og venjulega.

![Veldu upphafsdagsetningu](/img/guides/is-is/iceland-treasury-statement-import-date.png)

![Innfærsla yfirlits — samantekt](/img/guides/is-is/iceland-treasury-statement-import-summary.png)

*Dæmi: Yfirlit 2026-12 stofnaði fjórar afstemmingarlínur fyrir bankareikning BANK-01. Undir Niðurstaða sjást númer bankareiknings, númer yfirlits og fjöldi innfærðra lína.*

![Bankaafstemming](/img/guides/is-is/iceland-treasury-statement-import-reconciliation.png)

## Flytja inn kortafærslur frá Kardio {#import-card-transactions-from-kardio}

Þú getur afstemmt fyrirtækjakort frá Kardio á sama hátt og bankareikning. Hvert kort á sinn bankareikning í Business
Central.

### Settu upp bankareikninginn fyrir kortið

1. Settu Kardio upp sem kortaþjónustu. Reitirnir eru undir [Fyrirtækjakort](/help/iceland-treasury/treasury-setup/#company-cards).
2. Stofnaðu bankareikning fyrir kortið og veldu `KARDIO-CARD-IN` í **Innflutningssnið bankayfirlits**. Ef sniðið
   vantar skaltu velja **Endurbyggja uppsetningargögn** á línu Kardio á síðunni **Bifröst Ísland Fjárstýring - uppsetning**.
3. Settu kortakóðann frá Kardio í reitinn **Númer bankareiknings**. Há- og lágstafir skipta ekki máli. Reiturinn
   tekur 30 stafi: ef kóðinn er lengri skaltu setja inn fyrstu 30 stafina. Innflutningurinn stöðvast ef þeir eiga við
   fleiri en eitt kort með færslur á tímabilinu.
4. Hafðu **gjaldmiðilskóðann** auðan ef kortið er í heimagjaldmiðli. Annars seturðu inn gjaldmiðil kortsins.
5. Gefðu notandanum heimildasamstæðuna `BIFROST TCard ori` eða `BIFROST Full ori`.

### Hvað er flutt inn

- Lesið er frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, þó aldrei lengra en til dagsins í
  dag. Ef ekkert yfirlit hefur verið bókað á bankareikninginn er lesið eitt ár aftur í tímann frá þeirri dagsetningu.
  Ekki er beðið um upphafsdag.
- Hver kortafærsla verður ein lína með dagsetningu, upphæð, færsluauðkenni, söluaðila, korthafa, númeri
  fylgiskjals og athugasemdum. Viðbótarupplýsingar færslunnar byrja á kortanúmeri, upprunalegri upphæð og þóknun. Kaup eru í mínus og endurgreiðslur í plús. Upphæð línunnar er heildarupphæðin frá Kardio, að meðtalinni
  þóknun ef hún er einhver.
- Langur texti getur styst á línunni. Til að sjá allt sem Kardio sendi velur þú línuna og síðan **Sundurliðun** í
  valmyndinni **Bankayfirlitslínur**. Gildi sem er lengra en 250 stafir heldur áfram í tölusettum línum.
- Ef **Dags. yfirlits** er auð er dagsetning nýjustu línunnar sett þar inn.
- Kardio sýnir ekki hvort færsla er í bið eða hvort henni var hafnað og því getur innflutningurinn ekki sleppt slíkum færslum.
- Innflutningurinn stöðvast með villu og engar línur bætast við ef færsla er í öðrum gjaldmiðli en bankareikningurinn,
  ef færslu vantar auðkenni, upphæð eða dagsetningu, ef Kardio skilar villu eða ef fleiri færslur eru á einum degi en
  hægt er að lesa. Upphæðum er aldrei umbreytt.
- Ef ekkert er til að flytja inn koma kortakóðinn og tímabilið fram í skilaboðunum. Athugaðu kortakóðann ef þú áttir von
  á færslum.

### Hvernig lokastaðan er reiknuð

Kardio sendir ekki stöðu yfirlits. **Lokastaða yfirlits** er **Staða síðasta yfirlits** að viðbættri samtölu allra lína
á afstemmingunni. Ef síðasta staða er 10.000 og samtala línanna er -2.500 er lokastaðan 7.500. Talan er reiknuð út frá
línunum og sannar því ekki að allar færslur hafi borist. Berðu hana saman við stöðuna hjá Kardio. Veldu **Sýna samantekt** í tilkynningunni eftir innflutninginn til að opna samantektina.

![Innfærsla yfirlits — samantekt fyrir kort](/img/guides/is-is/iceland-treasury-statement-import-card-summary.png)

*Dæmi: Þrjár kortafærslur voru fluttar inn. Samantektin sýnir síðustu stöðu, samtölu línanna og reiknaða lokastöðu.*

### Flytja sama tímabil inn aftur

Færslu sem er þegar á opnu eða bókuðu yfirliti sama bankareiknings er sleppt, nema leyft sé að tvítaka færslur á
afstemmingunni. Kort frá Landsbankanum virka eins.

## Flytja inn kortafærslur frá Síminn Pay {#import-card-transactions-from-siminn-pay}

Þú getur afstemmt fyrirtækjakort frá Síminn Pay á sama hátt og bankareikning. Hvert kort á sinn bankareikning í
Business Central.

### Settu upp bankareikninginn fyrir Síminn Pay kort

1. Settu Síminn Pay upp sem kortaþjónustu. Reitirnir eru undir [Fyrirtækjakort](/help/iceland-treasury/treasury-setup/#company-cards).
2. Stofnaðu bankareikning fyrir kortið og veldu `SIMINN-CARD-IN` í **Innflutningssnið bankayfirlits**. Ef sniðið
   vantar skaltu velja **Endurbyggja uppsetningargögn** á línu Síminn Pay á síðunni **Bifröst Ísland Fjárstýring - uppsetning**.
3. Settu kortakóðann frá Síminn Pay í reitinn **Númer bankareiknings**. Há- og lágstafir skipta ekki máli. Reiturinn
   tekur 30 stafi: ef kóðinn er lengri skaltu setja inn fyrstu 30 stafina. Innflutningurinn stöðvast ef þeir eiga við
   fleiri en eitt kort með færslur á tímabilinu.
4. Hafðu **gjaldmiðilskóðann** auðan ef kortið er í heimagjaldmiðli. Annars seturðu inn gjaldmiðil kortsins.
5. Gefðu notandanum heimildasamstæðuna `BIFROST TCard ori` eða `BIFROST Full ori`.

### Hvað er flutt inn frá Síminn Pay

- Lesið er frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, þó aldrei lengra en til dagsins í
  dag. Ef ekkert yfirlit hefur verið bókað á bankareikninginn er lesið eitt ár aftur í tímann frá þeirri dagsetningu.
  Ekki er beðið um upphafsdag.
- Aðeins samþykktar færslur eru fluttar inn. Færslum sem eru í bið, var hafnað, voru afturkallaðar eða bakfærðar er
  sleppt.
- Hver færsla verður ein lína með dagsetningu, upphæð, færsluauðkenni, söluaðila, korthafa og athugasemd. Kaup eru í
  mínus og endurgreiðslur í plús. Dagsetningin miðast við UTC.
- Upphæð línunnar er færsluupphæðin frá Síminn Pay. Þóknun og uppgjörsupphæð eru ekki hluti af henni. Þær sjást í
  sundurliðun línunnar, uppgjörsupphæðin sem upprunaleg upphæð án gjaldmiðils.
- Til að sjá allt sem innflutningurinn geymir frá Síminn Pay, til dæmis deild og flokk, velur þú línuna og síðan
  **Sundurliðun** í valmyndinni **Bankayfirlitslínur**. Gildi sem er lengra en 250 stafir heldur áfram í tölusettum
  línum.
- Innflutningurinn stöðvast með villu og engar línur bætast við ef:
  - færsla er í öðrum gjaldmiðli en bankareikningurinn. Upphæðum er aldrei umbreytt og því geta kaup erlendis stöðvað
    innflutninginn.
  - færslu vantar auðkenni, upphæð, gjaldmiðil eða dagsetningu, eða auðkennið er lengra en 50 stafir.
  - staða færslu er óþekkt eða færslan er hvorki kaup (`DEBIT`) né endurgreiðsla (`CREDIT`).
  - kaup á kortinu, eða endurgreiðslur á kortinu, eru bæði með jákvæðar og neikvæðar upphæðir.
  - Síminn Pay skilar villu.
- Ef ekkert er til að flytja inn koma kortakóðinn og tímabilið fram í skilaboðunum. Athugaðu kortakóðann ef þú áttir von
  á færslum.

### Lokastaða og samantekt fyrir Síminn Pay

Síminn Pay sendir ekki stöðu yfirlits. **Lokastaða yfirlits** er **Staða síðasta yfirlits** að viðbættri samtölu allra
lína á afstemmingunni. Ef síðasta staða er 10.000 og samtala línanna er -2.500 er lokastaðan 7.500. Talan er reiknuð út
frá línunum og sannar því ekki að allar færslur hafi borist. Veldu **Sýna samantekt** í tilkynningunni til að sjá báðar
stöðurnar og fjölda lína.

### Flytja sama tímabil frá Síminn Pay inn aftur

Færslu sem er þegar á opnu eða bókuðu yfirliti sama bankareiknings er sleppt, nema leyft sé að tvítaka færslur á
afstemmingunni. Kort frá Landsbankanum virka eins.

## Hvað forritið gerir eftir innfærsluna {#what-the-app-does-after-the-import}

Þegar yfirlit hefur verið fært inn ber Bifröst það saman við greiðslubunka og kröfur sem það fylgist með: greiðsla eða
kröfugreiðsla sem sést á yfirlitinu er merkt greidd á rakningarsíðunum. Þessi samanburður er sá sami og fyrir hvert yfirlit
sem þú lest, svo þú þarft ekki að merkja neitt handvirkt. Sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

:::tip[Dæmi um fyrirmæli]

„Merkti yfirlitið einhverjar greiðslur frá okkur sem greiddar?“

:::

## Gott að vita

- Yfirlit er aðeins fært inn í bankaafstemminguna; Bifröst bókar það ekki.
- Aðvörun á samantektinni stöðvar ekki innfærsluna. Berðu saman reiknuðu stöðuna og stöðuna frá bankanum áður en þú bókar.
- Innfærsla sendir ekkert til bankans; hún les aðeins.
- Þú getur hafið innflutninginn á síðu bankaafstemmingarinnar eins og í skrefunum hér að ofan. Aðstoðarmaður getur líka hafið hann: þegar þú biður hann að hefja bankaafstemmingu fyrir bankareikninginn og gefur honum dagsetningu yfirlitsins sækir Bifröst yfirlitið til bankans með innflutningssniði reikningsins. Fyrir reikningsyfirlit frá Arion banka, Íslandsbanka, Kviku banka, Landsbankanum eða sparisjóði er lesið frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, og aldrei lengra en til gærdagsins. Ef bankareikningurinn hefur ekkert bókað yfirlit er lesið eitt ár aftur í tímann, eða hjá Arion banka þann fjölda daga sem skráður er fyrir innflutning færslna á bankareikningnum, ef fjöldi er skráður. Innflutningur kortafærslna frá Landsbankanum, Kardio eða Síminn Pay les til dagsetningar yfirlitsins, aldrei lengra en til dagsins í dag, og spyr ekki um upphafsdagsetningu. Um innflutning kreditkortafærslna frá Arion banka gilda sömu reglur og um reikningsyfirlit þaðan. Aðstoðarmaður sem tengist Business Central utan frá er ekki spurður um upphafsdagsetningu. Í [Bifröst-spjalli](/language-models/chat/) inni í Business Central skaltu flytja fyrsta yfirlit bankareiknings inn á síðu bankaafstemmingarinnar. Biddu aðeins einu sinni um þetta. Ef fyrsta beiðnin flutti inn línur bætir önnur beiðni fyrir sama bankareikning ekki við þá afstemmingu: hún stofnar aðra afstemmingu og keyrir innflutninginn aftur. Sjá [Stemma af bankareikning](/foundation/standard-processes/bank-reconciliation/).

  :::tip[Dæmi um fyrirmæli]

  „Stofnaðu bankaafstemmingu fyrir bankareikninginn BANK-01 með dagsetningu yfirlits 31. janúar 2027.“

  :::

## Næstu skref

- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- Síður bankanna: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) · [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) · [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
