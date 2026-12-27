---
id: license-types
title: "Tegundir leyfa"
sidebar_position: 2
description: "Leyfistegundirnar Prufuleyfi og Áskrift, prufuskilaboðin, skilaboðapottarnir tveir, vikmörk, lokun og mánaðarlegur kvóti, og hvernig leyfismálum sandkassa og uppsetninga á staðnum er háttað."
---

## Hvað er talið {#what-is-counted}

Kall telst sem **ein skilaboð** þegar hvort tveggja á við:

- kallið er gjaldskylt - sjá [Gjaldfrjáls köll](#free-calls);
- kallið tókst - JSON-svar þar sem `status` er ekki `Success` er ekki talið (svar sem er ekki JSON,
  t.d. PDF- eða CSV-skrá, telst hafa tekist).

Hvert gjaldskylt kall kostar nákvæmlega ein skilaboð, óháð því hvað það gerir.

### Gjaldfrjáls köll {#free-calls}

Þessi köll eru aldrei talin og þeim er aldrei hafnað vegna kvóta:

- uppgötvun og sjálfslýsing - listinn yfir skilaboðategundir, samningur tegundar, hver er ég;
- lestur og skrif minnisfærslna;
- meðhöndlun setu, t.d. samþykkt á uppruna setu;
- lestur breytingasögu og endurheimt gilda í reitum.

Þau eru aðeins gjaldfrjáls þegar þau tilheyra Bifröst-forriti frá Origo. Skilaboðategund sem annar
útgefandi bætir við er gjaldskyld hvað sem hún gerir. Gjaldfrjáls köll krefjast samt samþykkts
notendaleyfissamnings - sjá [Fyrir fyrsta kallið](#before-the-first-call).

Innkomin vefkrókaköll eru ekki gjaldfrjáls. Vel heppnað innkomið vefkrókakall telst sem ein gjaldskyld skilaboð og lýtur leyfis- og kvótahliðum. Þegar hlið hafnar kallinu kemur fram í svari vefkróksins að kallinu hafi verið hafnað.

### Tveir pottar {#two-pools}

Skilaboð eru talin í tveimur pottum, eftir því hver framkvæmdi kallið:

| Pottur | Notaður af |
|---|---|
| **Notandi** (User) | Köllum sem venjulegur notandi framkvæmir - gagnvirkt eða gegnum vefþjónustu. |
| **Forritsskráning** (App Registration) | Köllum sem Microsoft Entra forrit (þjónustuaðili) framkvæmir. |

### Gjaldfærslutegundir í áskrift {#charge-types}

Í áskrift er hvert skilaboð einnig skráð með **gjaldfærslutegund**, svo greina megi venjulega
notkun þína frá vinnu samstarfsaðilans. Gjaldfærslutegund
hvers notanda birtist í dálkinum **Gjaldfærslutegund** á síðunni
[Uppsetning notanda Bifröst](/help/foundation/bifrost-user-setup-list/). Fyrsta reglan sem á við
gildir:

| Gjaldfærslutegund | Notandinn er |
|---|---|
| **Þjónustuaðili** (Support) | notandi samstarfsaðila sem vinnur í leigjandanum þínum gegnum framselda samstarfsaðilaáskrift (Delegated Admin, Delegated Helpdesk, Dynamics 365 Admin Partner eða Delegated BC Admin) |
| **Forritsskráning** (App Registration) | Microsoft Entra forrit (þjónustuaðili) |
| **Innri** (Internal) | manneskja í leigjanda sem eigin samstarfsaðili bauð sem viðskiptavini - samstarfsaðilinn að nota Bifröst sjálfur |
| **Sýniumhverfi** (Demo) | manneskja í leigjanda sem samstarfsaðilinn merkti sem **sýniumhverfi** þegar hann bauð honum |
| **Notandi** (User) | allir aðrir - venjuleg notkun viðskiptavinar |

Innri og Sýniumhverfi eiga aðeins við um fólk sem annars væri **Notandi**; forritsskráning eða
framseldur notandi samstarfsaðila heldur Forritsskráningu eða Þjónustuaðila. Á leyfistegundinni
**Prufuleyfi** eru aðeins Notandi og Forritsskráning notuð.

Gjaldfærslutegundin er ákvörðuð þegar notandi byrjar að nota Bifröst í fyrirtæki og endurmetin fyrir
alla notendur fyrirtækisins með **daglegu notkunarsamstillingunni** (sem fyrsta gjaldskylda kall
dagsins ræsir) og með **Samstilla** á síðunni Uppsetning Bifröst. Eftir breytingu á leyfi eða
samstarfsaðila - nýtt samband við samstarfsaðila, uppsagt samband, notandi sem fær eða missir
framselda áskrift - gilda nýju gjaldfærslutegundirnar frá næstu daglegu samstillingu; veldu
**Samstilla** til að virkja þær strax.

## Fyrir fyrsta kallið {#before-the-first-call}

Hvert fyrirtæki verður að samþykkja **notendaleyfissamninginn** (EULA) í
[Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/) áður en Bifröst vinnur úr
nokkru kalli fyrir það. Fram að því er öllum köllum - líka uppgötvunarköllum - svarað með villunni
`EULA_REQUIRED`, sem vísar á leiðsögnina. Kerfisstjóri getur dregið samþykkið til baka með
**Afturkalla samþykki notendaleyfissamnings** á síðunni Uppsetning Bifröst; köllum er þá aftur
hafnað þar til leiðsögninni hefur verið lokið.

Einnig þarf að leyfa útleið HTTP-beiðnir fyrir Bifröst Foundation (leiðsögnin sér um það), því
leyfisathuganirnar eiga samskipti við leyfisþjónustuna.

## Prufuleyfi {#prepaid}

**Prufuleyfi** er tegund leyfis allra nýrra uppsetninga og allra leigjenda sem eru ekki
viðskiptavinir samstarfsaðila. Leigjandi byrjar með prufuskilaboðin. Skilaboð sem eru keypt eftir
prufuna tilheyra sömu leyfistegund.

- **Prufuskilaboð.** Í skýinu eru prufuskilaboðin (fjöldi þeirra er í [skrefi 2, Settu upp Business Central](/setup/#business-central))
  virkjuð einu sinni fyrir hvern Microsoft Entra leigjanda, þegar uppsetningarleiðsögninni lýkur í
  SaaS-raunumhverfi, eða næst þegar **Samstilla** er valið á síðunni Uppsetning Bifröst. Þar til þau hafa
  verið virkjuð er gjaldskyldum köllum svarað með villu um að *prufuleyfið hafi ekki verið virkjað*.
  Prufuskilaboðin tilheyra aðeins leyfistegundinni **Prufuleyfi**, ekki [áskrift](#subscription).
  Prufan í [uppsetningum á staðnum](#on-premises-installations) er annars konar.
- **Keyptur kvóti.** Í skýinu kaupir þú að prufunni lokinni fleiri skilaboð í hvorn pott: hafðu samband við Business Central samstarfsaðilann þinn.
  Uppsetning Bifröst sýnir tilkynningu þegar annar hvor potturinn fer undir 200 skilaboð.
- **Vikmörk.** Þegar pottur nær núlli er enn hægt að nota **100 skilaboð** í vikmörk; svörin bera þá
  viðvörun. Þegar vikmörkin eru líka uppurin er potturinn tæmdur.
- **Lokun.** Tæmdur pottur hafnar köllum með villunni um uppurinn kvóta - nema leyfissamningur
  leigjandans kveði á um að potturinn skuli halda áfram. Þá halda köllin áfram, eru áfram talin og
  skila áfram viðvöruninni. Staðan sem gervigreindaraðstoðarmaður
  les fyrir leyfisstjóra sýnir hvort tæmdur pottur lokar fyrir köll (sjá [Staða leyfisins skoðuð](#checking-the-licence)).

## Áskrift {#subscription}

Leigjandi er á áskriftarleyfi á meðan hann er **viðskiptavinur samstarfsaðila Bifröst** - frá því
að hann þiggur boð samstarfsaðilans þar til sambandinu lýkur. Tegund leyfis á við um allan
leigjandann: öll fyrirtæki hans eru á áskrift, líka fyrirtæki sem byrja að nota Bifröst síðar.

- **Reikningsfærsla.** Samstarfsaðilinn rukkar viðskiptavininn fyrir skilaboðin sem hann notaði í
  hverjum mánuði. Enginn kvóti er keyptur: pottarnir eru taldir en ekki takmarkaðir.
  [Mánaðarlegu kvótarnir](#monthly-quotas) eru leið viðskiptavinarins til að setja þak á reikninginn.
- **Engin virkjun prufuleyfis.** Virkjun prufuleyfis á ekki við um áskrift: köll bíða ekki eftir
  prufuleyfi og ekkert þarf að virkja. [Mánaðarlegir kvótar](#monthly-quotas) fyrirtækis og
  notanda gilda áfram og notkun er áfram talin.

Þegar sambandinu við samstarfsaðilann lýkur fer leigjandinn aftur á leyfistegundina **Prufuleyfi**. Breytingin tekur gildi þegar leyfisstjóri velur **Samstilla** á
síðunni Uppsetning Bifröst.

## Mánaðarlegir kvótar {#monthly-quotas}

Báðar tegundir leyfa geta sett þak á eigin mánaðarlega notkun:

- **Mánaðarlegur skilaboðakvóti fyrirtækis** á síðunni Uppsetning Bifröst - gjaldskyld skilaboð
  fyrirtækisins í almanaksmánuðinum. Í áskrift telur hann allar gjaldfærslutegundir nema
  **Forritsskráningu**, svo köll milli þjónusta stöðva aldrei notendurna þína; á leyfistegundinni
  **Prufuleyfi** telur hann báða pottana;
- **Mánaðarlegur skilaboðakvóti notanda** í Uppsetningu notanda Bifröst fyrir hvern notanda -
  gjaldskyld skilaboð þess notanda í almanaksmánuðinum, hver sem gjaldfærslutegund þeirra er.

Aðeins notendur með **BIFROST Full ori** eða **SUPER** geta breytt Mánaðarlegum skilaboðakvóta fyrirtækis.
Leyfisstjóri án þessara heimilda sér reitinn skrifvarinn, einnig í breytingaham. Kvóti notanda er
stilltur í Uppsetningu notanda Bifröst fyrir hvern notanda.

`0` (sjálfgefið) þýðir engin takmörk. Þegar kvóta er náð er köllum hafnað með villu um uppurinn
mánaðarlegan kvóta fram að næsta almanaksmánuði; svarið tilgreinir hvaða kvóti (`user` eða
`company`) stöðvaði kallið. Kvóti notanda er athugaður á undan kvóta fyrirtækis, og báðir á undan
skilaboðapottum leigjanda á leyfistegundinni **Prufuleyfi**. Þegar 100 eða færri skilaboð eru eftir af
mánaðarlegum kvóta bera árangursrík svör viðvörun.

### Hvernig mánaðarlegu kvótarnir eru taldir {#how-monthly-quotas-are-counted}

Business Central telur mánaðarlegu kvótana sjálft, út frá **Bifröst-skilaboðum** fyrirtækisins:
gjaldskyldum skilaboðum yfirstandandi almanaksmánaðar. Skil á notkun til leyfisþjónustunnar breyta
ekki þeirri tölu - skilaboð sem dagleg notkunarsamstilling hefur skilað teljast áfram með þar til
mánuðinum lýkur.

Geymdu Bifröst-skilaboð í minnst 31 dag ef þú
notar mánaðarlegu kvótana.

## Sandkassaumhverfi {#sandbox-environments}

Í **sandkassa** Business Central online er notkun skráð og tilkynnt.
Spurðu Business Central samstarfsaðilann þinn hvernig leyfismálum Bifröst er háttað í sandkassaumhverfum.

## Uppsetningar á staðnum {#on-premises-installations}

Uppsetning á staðnum (í eigin umhverfi) hefur eigið prufuleyfi og leyfi.

- **Prufuleyfi.** **Virkja prufuleyfi** eða **Ljúka** í
  [uppsetningarleiðsögninni](/help/foundation/bifrost-setup-wizard/) ræsir prufuleyfið. Það gildir í
  **90 daga eða fyrir 1.000 skilaboð**, hvort sem kemur fyrr, og er sameiginlegt öllum fyrirtækjum í
  umhverfinu. Ekki er hægt að ræsa það aftur.
- **Að prufuleyfinu loknu.** Köllum er hafnað þar til kerfisstjóri velur **Óska eftir leyfi** í
  Uppsetningu Bifröst og Origo samþykkir beiðnina. Prufuleyfi sem er í gangi heldur áfram á meðan
  farið er yfir beiðnina.
- **Leyfi.** Samþykkt leyfi takmarkast af fjölda notenda sem það leyfir, ekki af keyptum
  skilaboðapottum. Þegar leyfið er komið í notkun sýnir Business Central leyfistegundina **Áskrift**.

## Staða leyfisins skoðuð {#checking-the-licence}

- Upplýsingareiturinn **Leyfi** á síðunni Uppsetning Bifröst sýnir tegund leyfis, eftirstöðvar
  kvóta og gildi hvors potts, skilaboð sem enn hafa ekki verið tilkynnt og dagsetningu síðustu
  samstillingar. Sjá [Upplýsingareitinn Leyfi](/help/foundation/license-fact-box/).
- Gervigreindaraðstoðarmaður getur lesið sömu stöðu, og notkun leigjandans í yfirstandandi
  mánuði, í gegnum Bifröst. Uppsettar skilaboðategundir og samningar þeirra eru lesnir úr Business
  Central sjálfu: með MCP-tólunum `describe_domains` og `describe_message_type` eða á síðunni
  Bifröst-skilaboðagerðir.
