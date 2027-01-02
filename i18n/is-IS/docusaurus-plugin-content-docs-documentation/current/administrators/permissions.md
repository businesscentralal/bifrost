---
id: permissions
sidebar_position: 2
slug: /end-customers/permissions
title: "Heimildasamstæður og hlið"
sidebar_label: "Heimildasamstæður og hlið"
description: "Fyrir kerfisstjóra: heimildasamstæður Bifröst, og hvernig hliðin meðal þeirra virka ofan á eigin heimildir hvers notanda í Business Central."
---

# Heimildasamstæður og hlið

Þessi síða er fyrir kerfisstjórann sem veitir fólki og samþættingum aðgang að Bifröst. Hún lýsir heimildasamstæðum Bifröst
og því hvernig **hliðin** meðal þeirra virka ofan á eigin heimildir hvers notanda í Business Central. Hvaða töflur og reiti
fulltrúi má lesa og breyta er í [Stjórnaðu því hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/).
Stutta útgáfan er í [skrefi 2, Settu upp Business Central](/setup/#business-central).

Heimildasamstæðum er úthlutað í Business Central, á **Notendur** og **Microsoft Entra forrit**, af notanda sem má úthluta
heimildum.

## Tvö lög heimilda {#two-layers-of-permission}

Fulltrúi starfar sem notandinn í Business Central sem hann vinnur fyrir, og samþætting sem Microsoft Entra forritið sitt.
Hver beiðni er framkvæmd fyrir hönd þess auðkennis. Tvö lög ráða því hvað hann má:

1. **Heimildir og leyfi Business Central**: Business Central athugar heimildir notandans og forritsins fyrir
   aðgerðina, innan leyfis notandans.
2. **Heimildasamstæður Bifröst**: `BIFROST API ori` leyfir auðkenninu að kalla í Bifröst yfirleitt, og **hlið** opnar
   hverja aðgerð sem Bifröst heldur lokaðri jafnvel fyrir notanda sem gæti framkvæmt hana í biðlaranum, til dæmis bókun.

Aðgerðir Bifröst nota eigin heimildir forritsins innan Business Central leyfisins þíns. Þær geta stofnað eða breytt
færslum fyrir þína hönd þótt eigin heimildasamstæður þínar leyfi ekki sömu breytingu beint í Business Central.
Heimildayfirlitið í Bifröst sýnir eigin heimildir þínar; það takmarkar ekki hvað aðgerðir Bifröst geta gert.

Bæði lögin verða að leyfa aðgerð. Notandi sem má bóka sölureikninga í biðlaranum þarf samt bókunarhliðið til að bóka
í gegnum Bifröst. Hlið eitt og sér veitir ekki heimildir að viðskiptagögnum og víkkar ekki leyfi notandans.

### Fær notandi meiri réttindi með heimildasamstæðum Bifröst? {#does-a-bifröst-permission-set-give-a-user-more-rights}

Heimildasamstæðurnar veita aðgang að síðum og gögnum Bifröst sjálfs, auk aðgangsins frá `BIFROST API ori` sem lýst
er hér að neðan. Þetta er aðskilið frá því að aðgerð noti heimildir forritsins fyrir þína hönd:

- **Heimildasamstæður Bifröst ná yfir síður og gögn Bifröst sjálfs**: skilaboðin, uppsetninguna, minnið og annálana.
  Þær opna ekki sjálfar viðskiptamenn, vörur, fylgiskjöl eða færslur, en sjá breytingaskrána hér fyrir neðan.
- **Hliðin þrengja; þau víkka aldrei.** Bókunarhlið er aukaathugun ofan á eigin bókunarheimild notandans. Án
  þeirrar heimildar í Business Central bókar hliðið ekkert.
- **Aðgerðir Bifröst fylgja reglum Business Central.** Aðgerð getur notað heimildir forritsins til að stofna eða
  breyta færslum fyrir hönd notandans, innan leyfis hans. Það veitir notandanum ekki sömu beinu breytingaheimildir
  í biðlaranum.
- **`BIFROST Force ori`** hleypir breytingu framhjá takmörkunum Bifröst sjálfs: reitaaðgangi, og breytingaskrárvernd
  þegar hún er stillt á **Með þvingunarheimild**. Hún fer aldrei framhjá heimildum Business Central.
- **Undantekning 1: `BIFROST API ori` inniheldur heimildasamstæðu Business Central *View Change Log Entries***
  (Changelog - Read). Með henni getur notandinn lesið breytingaskrárfærslurnar, sem sýna gamla og nýja gildi hvers
  skráðs reits, í hverri töflu sem breytingaskráin nær til, til dæmis viðskiptamönnum, lánardrottnum, vörum og
  bankareikningum. Þetta gildir líka í Business Central biðlaranum, þótt eigin heimildir notandans nái ekki til
  þeirra taflna. Í gegnum Bifröst lesa þær aðeins breytingaskráraðgerðirnar (saga reits, endurheimt fyrra gildis), og
  aðeins fyrir töflur sem notandinn má lesa; almennur lestur skilar þeim aldrei. Sjá
  [Hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/).
- **Undantekning 2: `BIFROST API ori` getur lesið hluta uppsetningar sem svör um verð og framboð þurfa**: gjaldmiðla
  og gengi, VSK-bókunargrunna, fjárhagsgrunn, sölu- og viðskiptakröfugrunn, verðútreikningsgrunn, verð- og
  afsláttarflokka viðskiptamanna, afsláttarflokka vara, mælieiningar vara og lista yfir reiti, og hefur réttinn til
  að reikna söluverð og afslætti. Notandi með `BIFROST API ori` hefur þetta þótt hans eigin heimildir nái ekki til
  þess. Hann getur engu af því breytt.

## Heimildasamstæður Bifröst {#the-bifröst-permission-sets}

Á **Heimildasamstæður** leitarðu að *BIFROST* til að sjá þær allar.

![Heimildasamstæður Bifröst](/img/guides/is-is/permission-sets.png)

**Grunnsamstæður**: ein þeirra fyrir hvert auðkenni sem notar Bifröst.

| Samstæða | Fyrir | Hvað hún veitir |
|---|---|---|
| `BIFROST API ori` | Hvern þann einstakling eða samþættingu sem kallar í Bifröst | Að kalla í Bifröst, eigin skilaboð notandans, minni og athugasemdir, og uppsetninguna sem Bifröst les til að svara (gjaldmiðlar, verð, VSK-bókunargrunnur). Hún veitir líka lestur breytingaskrárfærslna ([sjá ofar](#does-a-bifröst-permission-set-give-a-user-more-rights)). Engin önnur viðskiptagögn |
| `BIFROST Read ori` | Þjónustufólk | Að skoða síður og annála Bifröst, og eigin skilaboð notandans. Hún breytir engum stillingum |
| `BIFROST Full ori` | Kerfisstjórar Bifröst | Öll eigin gögn og síður Bifröst, þar á meðal skilaboð allra notenda. Ekki bókunar-, samþykktar-, leyfis-, þvingunar-, spjall- eða upprunahliðin: kerfisstjóri úthlutar þeim sérstaklega, líka sjálfum sér. Hún inniheldur þó hliðið fyrir innkomna vefkróka og hliðið fyrir umsjón vefkróka, en ekki `Ext. Events - Subscr` |

**Hlið**: hvert opnar eina tegund aðgerða. Þau geyma engin gögn.

| Samstæða | Opnar |
|---|---|
| `BIFROST GL Post ori` | Bókun sem endar í fjárhag: færslubækur fjárhags, sölu- og innkaupaskjöl, leiðrétting og ógilding bókaðra reikninga, bankaafstemmingar, leiðrétting gengis, jöfnun og afturköllun jöfnunar viðskiptamanna- og lánardrottnafærslna, og bakfærsla bókunarfærslna og færslna |
| `BIFROST ItemPost ori` | Bókun birgðabóka |
| `BIFROST FA Post ori` | Bókun eignabóka |
| `BIFROST Job Post ori` | Bókun verkbóka og reikningsgerð úr verkfærslum |
| `BIFROST Res Post ori` | Bókun forðabóka |
| `BIFROST ApprAdm ori` | Að senda skjöl til samþykktar og hætta við samþykktarbeiðnir |
| `BIFROST LicAdm ori` | Leyfisaðgerðirnar á Uppsetningu Bifröst, og notkun. Sjá [Aðgangur leyfisstjóra](#license-administrator-access) |
| `BIFROST Force ori` | Að þvinga breytingu framhjá breytingaskrárvernd þegar hún er stillt á **Með þvingunarheimild**, og, í öllum stillingum verndarinnar, að breyta [grunnstillingarreitum fyrirtækisins](/documentation/end-customers/data-access/#company-configuration-fields) meðan það er sett upp. Aðeins fyrir þá sem setja upp fyrirtæki |
| `BIFROST Webhook ori` | Að taka á móti vefkrókum: fyrir auðkennið sem framsendir þá inn í Business Central |
| `BIFROST WebhAdm ori` | Að hafa umsjón með vefkrókum og áskriftum að viðskiptaatburðum. Hún inniheldur Microsoft-heimildasamstæðuna `Ext. Events - Subscr` (External Events - Subscribe). Hún opnar ekki móttöku innkominna vefkróka |
| `BIFROST Chat ori` | Að opna spjall Bifröst, sem [Bifröst mállíkön](/language-models/#permission-sets) bjóða |
| `BIFROST SrcApOwn ori` | Að samþykkja verkfæri (uppruna setu) fyrir sjálfan sig |
| `BIFROST SrcApAdm ori` | Að samþykkja verkfæri fyrir hvaða notanda sem er |
| `BIFROST SrcApCfg ori` | Sýnir **Tegund samþykktar** notanda þeim sem hafa ekki `BIFROST Full ori`. Sá sem hefur `BIFROST Full ori` getur breytt henni án þessarar samstæðu |
| `BIFROST ReqLgAdm ori` | Að kveikja og slökkva á **Villuleitarstilling beiðna** |

**Gagnasamstæður**: aukinn aðgangur að einu svæði gagna Bifröst.

| Samstæða | Veitir |
|---|---|
| `BIFROST CoMem ori` | Að breyta fyrirtækisminni og þýðingum |
| `BIFROST Transl. ori` | Að breyta þýðingum |
| `BIFROST Integr. ori` | Að stjórna útleiðandi samþættingarslóðum |
| `BIFROST ApprLog ori` | Að lesa samþykktaannálinn |

## Hvernig hlið virkar {#how-a-gate-works}

Hvert hlið er heimildasamstæða sem veitir eitt: heimild til að breyta töflu sem geymir engar færslur. Áður en Bifröst
framkvæmir aðgerð á bak við hlið spyr það Business Central hvort notandinn megi breyta þeirri töflu. Ef ekki, er engu
lesið, breytt eða bókað, og svarið nefnir heimildasamstæðuna sem vantar.

![BIFROST GL POST ORI inniheldur aðeins hlið sitt](/img/guides/is-is/posting-gate-set.png)

Af þessu leiðir:

- **Lesheimild á hlið opnar ekkert.** `BIFROST Read ori` getur lesið sum hlið til að sýna stillingar; það dugar ekki til
  að komast í gegnum þau.
- **SUPER kemst í gegnum öll hlið.** Haltu SUPER frá notendum og samþættingum sem vinna í gegnum Bifröst.
- **Hlið bætir engri gagnaheimild við.** Til að bóka sölureikning í gegnum Bifröst þarf notandinn heimild Business Central
  til að bóka söluskjöl *og* `BIFROST GL Post ori`. Forskoðun bókunar þarf líka hliðið.
- **Hlið virka í gegnum öryggishópa** eins og hver önnur heimildasamstæða: úthlutaðu hliðinu á hópinn. Nema
  `BIFROST ReqLgAdm ori`: úthlutaðu henni beint á notandann.
- **`BIFROST Full ori` opnar ekkert bókunarhlið** (aðeins vefkrókahliðin tvö). Kerfisstjóri sem bókar í
  gegnum Bifröst þarf líka bókunarhliðin.

:::warning SUPER og Bifröst
Við ráðleggjum að gefa ekki notendum með SUPER aðgang í gegnum Bifröst. SUPER kemst í gegnum öll hlið og allar
takmarkanir í reitaaðgangi, svo aðstoðarmaður sem vinnur sem sá notandi getur gert allt sem notandinn getur gert í
Business Central. Notaðu sérstakan aðgang til stjórnunar (uppsetning, heimildir), og gefðu aðganginum sem fólk vinnur
með í gegnum Bifröst aðeins þær heimildasamstæður sem það þarf. Samþættingum er ekki hægt að gefa SUPER.
:::

## Hvaða hlið opnar hvað {#which-gate-opens-what}

Þegar fulltrúi reynir eitthvað sem hlið notandans opna ekki, hafnar Bifröst með skilaboðum á borð við *Bókun hafnað: vantar
'BIFROST GL Post ori' heimildasamstæðu*, og biður notandann að fá kerfisstjóra til að úthluta henni.

| Notandinn vill að fulltrúinn | Heimild Business Central til að | Og hliðið |
|---|---|---|
| Lesi viðskiptamenn, vörur, skjöl, færslur | lesa þau | - (`BIFROST API ori`) |
| Stofni eða breyti sölupöntun | stofna og breyta söluskjölum | - |
| Bóki sölu- eða innkaupaskjal, færslubók fjárhags, bankaafstemmingu | bóka þau | `BIFROST GL Post ori` |
| Bóki birgðabók | bóka birgðabækur | `BIFROST ItemPost ori` |
| Sendi innkaupapöntun til samþykktar | nota samþykktir | `BIFROST ApprAdm ori` |
| Lesi notkun eða leyfi | - | `BIFROST LicAdm ori`, ásamt `BIFROST API ori` |

## Algengar samsetningar {#typical-combinations}

| Hver | Heimildasamstæður Bifröst |
|---|---|
| Sá sem spyr og undirbýr skjöl | `BIFROST API ori` |
| Bókari sem bókar líka í gegnum Bifröst | `BIFROST API ori`, `BIFROST GL Post ori` |
| Lagerstarfsmaður sem bókar birgðabækur | `BIFROST API ori`, `BIFROST ItemPost ori` |
| Innkaupafulltrúi sem sendir pantanir til samþykktar | `BIFROST API ori`, `BIFROST ApprAdm ori` |
| Samþætting (Entra forrit) | `BIFROST API ori`, og aðeins hlið þess sem hún gerir. Aldrei SUPER |
| Auðkennið sem framsendir vefkróka | `BIFROST API ori`, `BIFROST Webhook ori` |
| Sá sem hefur umsjón með vefkrókum | `BIFROST API ori`, `BIFROST WebhAdm ori` |
| Þjónustufólk | `BIFROST Read ori` |
| Leyfisstjóri | `BIFROST LicAdm ori`; líka `BIFROST API ori` til að lesa notkun eða leyfi í gegnum aðstoðarmann |
| Kerfisstjóri Bifröst | `BIFROST Full ori`, `BIFROST LicAdm ori`; `BIFROST ReqLgAdm ori` aðeins meðan villuleitað er |

Bættu við venjulegum heimildasamstæðum Business Central hvers notanda fyrir gögnin sem hann vinnur með, eins og fyrir
biðlarann.

## Aðgangur leyfisstjóra {#license-administrator-access}

Úthlutaðu `BIFROST LicAdm ori` (Leyfistjórnun) til þeirra sem stjórna leyfum Bifröst, fyrir hvert fyrirtæki sem þeir
þurfa að opna.

- **Að opna fyrirtæki.** Samstæðan inniheldur heimildasamstæðuna `LOGIN` frá Microsoft, grunnheimildirnar sem þarf til
  að opna fyrirtæki. Ekki þarf að úthluta `LOGIN` sérstaklega.
- **Að nota API Bifröst.** Til að lesa notkun eða leyfi í gegnum aðstoðarmann eða samþættingu þarf líka
  `BIFROST API ori`. `LOGIN` ein og sér veitir hvorki aðgang að API né leyfisstjórnun.
- **Það sem samstæðan veitir ekki.** Hún opnar Uppsetningu Bifröst aðeins til lestrar, með leyfisaðgerðunum. Með henni
  getur notandinn ekki breytt uppsetningunni, stýrt Bifröst, stjórnað notendum eða breytt viðskiptamönnum í Business
  Central.
- **Aðrar kröfur gilda áfram.** Samstæðan víkur ekki til hliðar kröfum um umhverfið, hlutverk fyrirtækisins,
  [notendaleyfissamninginn](/licensing/eula/), HTTP-beiðnir eða leyfisþjónustuna.

Ef leyfisstjóri fær heimildavillu þegar Business Central ræsist skaltu athuga hvort `BIFROST LicAdm ori` sé úthlutað
fyrir fyrirtækið sem verið er að opna. Ekki úthluta `SUPER`, `D365 BASIC` eða `BIFROST Full ori` til að komast fram hjá
villunni.

## Úthluta og athuga {#assign-and-check}

**Úthluta.** Opnaðu **Notendur**, opnaðu notandann og bættu samstæðunum við undir **Heimildasamstæður notanda**. Fyrir
samþættingu opnarðu **Microsoft Entra forrit** og forritið, og bætir þeim við þar. Breytingar gilda um beiðnir sem eru
gerðar eftir á.

**Athuga hlið.** Á notandaspjaldinu velurðu **Virkar heimildir** og finnur hliðið: það heitir eftir samstæðu sinni (til
dæmis **BIFROST GL Post ori**). Þegar **Breyta heimild** er *Já* er hliðið opið fyrir notandann.

## Úrræðaleit {#troubleshooting}

Hvað fulltrúi segir þegar heimildasamstæðu eða hlið vantar, og hvað á að gera, er í eina
[úrræðaleitartöflunni fyrir kerfisstjóra](/documentation/end-customers/administrators/#troubleshooting), ásamt öðrum
höfnunum sem notendur segja frá.

**Næst:** [Stjórnaðu því hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/)
