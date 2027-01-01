---
title: "Viðskiptaatburðir: láttu Business Central segja öðrum kerfum þegar eitthvað gerist"
sidebar_label: "Viðskiptaatburðir"
sidebar_position: 13.5
description: "Skoðaðu, stofnaðu, breyttu og eyddu áskriftum að viðskiptaatburðum í Business Central með aðstoðarmanninum, verðu þær með sameiginlegu leyndarmáli og sjáðu hvernig atburður úr einu Business Central getur ræst keðju í öðru."
---

Þessar leiðbeiningar eru fyrir kerfisstjórann sem vill að annað kerfi viti þegar eitthvað gerist í
Business Central, án þess að spyrja aftur og aftur. Að þeim loknum getur þú séð um áskriftirnar með
aðstoðarmanninum og veist hvað viðtakandinn þarf að geta.

## Hvað er viðskiptaatburður? {#what-a-business-event-is}

Viðskiptaatburður er stutt skeyti sem Business Central sendir á vefslóð þegar eitthvað hefur gerst. Sá sem
vill fá skeytið stofnar **áskrift**: hvaða atburður og á hvaða slóð hann fer. Flestir atburðirnir
koma frá Microsoft og önnur forrit geta bætt við sínum eigin. Heiti þeirra eru aðeins á ensku. Nokkur dæmi frá
Microsoft:

| Atburður | Business Central sendir hann þegar |
|---|---|
| **Customer blocked** | Lokað er á afhendingu eða reikningsfærslu til viðskiptamanns |
| **Sales invoice posted** | Sölureikningur er bókaður |
| **Job queue task failed** | Verk í vinnsluröðinni mistekst |

Skeytið segir að eitthvað hafi gerst. Í því eru auðkenni og nokkur gildi, ekki öll færslan: þegar lokað er á
viðskiptamann fylgja auðkenni hans og hvernig lokað er á hann. Þar kemur líka fram hvenær þetta gerðist og í
hvaða fyrirtæki, og auðkenni notandans sem olli atburðinum. Viðtakandi sem þarf meira les það sjálfur úr
Business Central.

Skeytið er ekki sent fyrr en breytingin hefur verið vistuð. Ef hætt er við breytinguna er ekkert sent.

## Það sem þú getur notað í dag {#what-you-can-use-today}

Þú getur séð um áskriftir núna og sent atburði til hvaða viðtakanda sem tekur við þeim. Einn hluta er ekki
hægt að nota enn: að taka við viðskiptaatburðum úr öðru Business Central.

:::note[Ekki tilbúið enn]

Opinbera slóðin til að taka við viðskiptaatburðum úr öðru Business Central er ekki tilbúin enn. Kaflinn
[Úr einu Business Central í annað](#from-one-business-central-to-another) sýnir hvernig þetta mun virka.

:::

## Það sem þarf {#what-is-needed}

- **Aðstoðarmaður** sem er tengdur við Bifröst; sjá [Tengdu aðstoðarmanninn](/setup/#connect-your-ai).
- **Heimildasamstæðan** `Ext. Events - Subscr` frá Microsoft fyrir notandann sem stofnar áskriftina.
  Business Central sýnir heiti hennar með hástöfum í listanum yfir heimildasamstæður.
- **Lesheimild á gögnum atburðarins**, til dæmis á viðskiptamönnum fyrir **Customer blocked**.
- **Slóð** sem byrjar á `https://`. Sá sem rekur viðtakandann lætur þig fá hana.
- **Sameiginlegt leyndarmál**; sjá [Sameiginlega leyndarmálið](#the-shared-secret).

## Sjá um áskriftir með aðstoðarmanninum {#manage-subscriptions}

Aðstoðarmaðurinn vinnur í umhverfinu og fyrirtækinu sem eru valin, nema þú nefnir annað í beiðninni. Áskrift
tilheyrir einu fyrirtæki: til að fá sama atburð úr tveimur fyrirtækjum þarf tvær áskriftir.

Í raunumhverfi biður aðstoðarmaðurinn þig að staðfesta áður en hann stofnar áskrift, breytir slóð eða
eyðir. Hann gerir það líka þegar hann sér ekki hverrar gerðar umhverfið er. Lestu fyrirtækið, atburðinn og
slóðina áður en þú staðfestir.

### Skoða hvaða atburðir eru til {#see-which-events-exist}

Listinn fer eftir því hvaða forrit eru uppsett.

:::tip[Dæmi um fyrirmæli]

„Hvaða viðskiptaatburðum um viðskiptamenn og sölureikninga getum við gerst áskrifendur að í þessu fyrirtæki?“

:::

### Skoða áskriftirnar {#see-the-subscriptions}

:::tip[Dæmi um fyrirmæli]

„Sýndu áskriftir að viðskiptaatburðum í þessu fyrirtæki, með atburði og slóð.“

:::

### Stofna áskrift {#subscribe}

Settu þína eigin slóð og þitt eigið leyndarmál í stað textans í hornklofunum.

:::tip[Dæmi um fyrirmæli]

„Stofnaðu áskrift að viðskiptaatburðinum Customer blocked í þessu fyrirtæki. Sendu hann á [slóð viðtakandans] og notaðu sameiginlega leyndarmálið [leyndarmálið þitt].“

:::

Business Central prófar ekki slóðina þegar áskriftin er stofnuð, svo að innsláttarvilla gefur engin
skilaboð. Skoðaðu áskriftina í listanum og prófaðu síðan atburðinn í sandkassa: lokaðu á viðskiptamann þar og
athugaðu hvort viðtakandinn fékk skeytið.

### Breyta slóðinni {#change-the-address}

Slóðin er það eina sem hægt er að breyta. Atburðurinn, fyrirtækið og leyndarmálið haldast óbreytt.

:::tip[Dæmi um fyrirmæli]

„Láttu áskriftina að viðskiptaatburðinum Customer blocked í þessu fyrirtæki senda á þessa nýju slóð í staðinn: [ný slóð].“

:::

### Eyða áskrift {#delete}

Eftir það hættir Business Central að senda atburðinn á þessa slóð. Öðrum áskriftum er ekki breytt.

:::tip[Dæmi um fyrirmæli]

„Eyddu áskriftinni að viðskiptaatburðinum Customer blocked í þessu fyrirtæki sem sendir á [slóð viðtakandans].“

:::

## Sameiginlega leyndarmálið {#the-shared-secret}

Business Central setur leyndarmálið inn í hvern atburð og undirritar ekkert. Leyndarmálið er því eina sönnunin
fyrir því hver sendi atburðinn: hver sem þekkir slóðina og leyndarmálið getur sent falska atburði.

- **Hafðu það langt og tilviljanakennt:** að minnsta kosti 24 stafi af handahófi, til dæmis úr lykilorðastjóra.
- **Notaðu það aðeins fyrir þessa áskrift.** Þú slærð það inn í samtalið við aðstoðarmanninn, svo notaðu aldrei
  lykilorð eða lykil sem opnar eitthvað annað. Tveir viðtakendur mega ekki deila leyndarmáli.
- **Viðtakandinn verður að athuga það** í hverjum atburði og hafna atburði þar sem leyndarmálið er rangt eða
  vantar.
- **Viðtakandinn má hvorki geyma það né senda það áfram.** Það fylgir hverjum atburði, svo fjarlægja þarf það
  áður en atburðurinn er vistaður eða sendur lengra.
- **Listinn sýnir aðeins fyrstu fjóra stafina** og síðan stjörnur, svo að ekki er hægt að fletta
  leyndarmálinu upp eftir á. Gættu þess að sá sem rekur viðtakandann hafi fengið það.
- **Ekki er hægt að breyta því.** Til að fá nýtt leyndarmál stofnar þú nýja áskrift með því og eyðir þeirri
  gömlu.

Áskrift rennur ekki út. Eyddu henni þegar enginn notar hana lengur.

## Úr einu Business Central í annað {#from-one-business-central-to-another}

Hitt kerfið getur líka verið Business Central. Þá berst atburðurinn sem **Vefkrókur móttekinn** og atburðarlína
ræsir keðju. **Þetta er ekki hægt að nota enn:** opinbera slóðin til að taka við viðskiptaatburðum
úr öðru Business Central er ekki tilbúin enn.

```mermaid
flowchart TD
  A["Fyrirtækið sem sendir: lokað er á viðskiptamann"] --> B["Áskrift"]
  B --> C["Slóð sem tekur við atburðum (ekki tilbúin enn)"]
  C --> D["Fyrirtækið sem tekur við: atburðurinn Vefkrókur móttekinn"]
  D --> E{"Passar atburðarlína?"}
  E -- "nei" --> N["Ekkert ræsist"]
  E -- "já" --> P["Keðjan keyrir"]
```

Þú býrð atburðarlínuna til í fyrirtækinu sem tekur við, á síðunni **Keðjuatburðir Bifrastar**:

1. Stofnaðu línu með atburðinum **Vefkrókur móttekinn** og veldu keðjuna.

   ![Atburðarlína með atburðinum Vefkrókur móttekinn, óvirk](/img/guides/is-is/orchestrator-business-events-line.png)

2. Veldu **Uppsetning**. Skráðu `businesscentral` í **Uppruni** og tæknilegt heiti atburðarins í **Tegund**. Það
   er án bila: `CustomerBlocked` fyrir **Customer blocked**. Aðstoðarmaðurinn sýnir það í listanum yfir
   atburðina.

   ![Uppsetning línunnar með upprunanum businesscentral og tegundinni CustomerBlocked](/img/guides/is-is/orchestrator-business-events-setup.png)

3. Veldu **Færibreytur** og bættu við gildunum sem keðjan þarf. Veldu tegundina **Úr atburðinum** og skrifaðu
   hvar gildið er, til dæmis `@data.body.payload.CustomerId` fyrir auðkenni viðskiptamannsins.
4. Hakaðu við **Virk**. Það gerir manneskja á síðunni; aðstoðarmaðurinn getur það ekki.

[Ræsa keðju þegar eitthvað gerist](./playbook-events.md#a-webhook-starts-a-playbook) skýrir línuna, heimildir
hennar og hvernig keðjan keyrir.

## Gott að vita {#good-to-know}

Þetta á við um alla viðtakendur:

- **Sami atburður getur komið oftar en einu sinni.** Viðtakandinn þarf að geta tekið við atburði tvisvar án
  þess að vinna verkið tvisvar.
- **Nokkrir atburðir geta komið saman.** Business Central sendir alltaf lista, líka þegar aðeins einn atburður
  er í honum.
- **Business Central reynir aftur** þegar viðtakandinn svarar ekki eða svarar með villu. Sami atburður er
  sendur aftur á um það bil hálfrar mínútu fresti, í um 5 mínútur eftir að hann varð.
- **Atburður getur tapast.** Ef viðtakandinn staðfestir ekki móttöku á þeim tíma kemur atburðurinn ekki aftur.
  Áskriftin er áfram í listanum og ekkert í henni sýnir að atburður hafi tapast. Láttu atburð ekki
  vera einu leiðina til að finna verkefni: láttu keðju á tímaáætlun leita að því sem fór fram hjá.
- **Auðkennið tilheyrir fyrirtækinu sem sendir.** Sami viðskiptamaður er með annað auðkenni í öðru fyrirtæki.
  Keðja í fyrirtækinu sem tekur við þarf fyrst að finna númer viðskiptamannsins í fyrirtækinu sem sendir.
- **Ekki búa til hringrás.** Tvö fyrirtæki mega ekki senda hvort öðru atburði sem ræsa hver annan, til dæmis
  tvær keðjur sem breyta sama viðskiptamanni fram og til baka.

Microsoft lýsir atburðunum í
[Business events on Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/business-events-overview)
(á ensku).

## Næstu skref {#next-steps}

- [Ræsa keðju þegar eitthvað gerist](./playbook-events.md) um atburðarlínuna í fyrirtækinu sem tekur við.
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md) áður en þú smíðar keðjuna.
- [Fyrir forritara](/documentation/end-customers/developers/#get-told-when-it-is-done) um atburðina tvo um skilaboð Bifrastar.
