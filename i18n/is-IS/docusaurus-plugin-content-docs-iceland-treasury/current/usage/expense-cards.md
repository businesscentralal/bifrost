---
id: expense-cards
title: "Færslur fyrirtækjakorta"
sidebar_label: "Fyrirtækjakort"
description: "Fluttu inn færslur fyrirtækjakorta frá Arion banka, Landsbankanum, Kardio eða Síminn Pay, varpaðu þeim á reikninga og víddir og stofnaðu skjöl í Business Central."
---

# Færslur fyrirtækjakorta

Notaðu þessar leiðbeiningar til að flytja inn færslur fyrirtækjakorta fyrirtækisins, varpa þeim á reikninga,
lánardrottna og víddir, stofna óbókuð skjöl úr þeim, bóka skjölin og tilkynna kortaþjónustunni niðurstöðuna.

## Áður en þú byrjar

- Bankinn eða kortaþjónustan er sett upp á [**Bifröst Ísland Fjárstýring - uppsetning**](/help/iceland-treasury/treasury-setup/).
  Kardio og Síminn Pay er lýst undir [Fyrirtækjakort](/help/iceland-treasury/treasury-setup/#company-cards).
- Þú hefur heimildasamstæðuna `BIFROST TCard ori`. Til að bóka úr færslulistanum þarf einnig
  `BIFROST TCrdPost ori` og eigin bókunarheimildir í Business Central. Sjá
  [Heimildir](/iceland-treasury/#permissions).
- Þú veist hvaða bókarsniðmát og bókarkeyrslu línurnar fara í, ef þú stofnar bókarlínur.

## Varpaðu færslunum

Á síðunni [**Bifröst**](/help/foundation/bifrost/) velurðu **Uppsetning** og síðan **Varpanir fyrirtækjakorta**. Síðan finnst ekki í leit. Hver lína varpar gildi frá kortaþjónustunni á Business Central. Hafðu **Uppruna** auðan
fyrir sjálfgefna vörpun sem gildir fyrir allar þjónustuveitur. Línur af tegundinni **Söluaðili** og **Uppsetning uppruna**
þurfa alltaf **Uppruna**.

1. Veldu **Tegund vörpunar**: Flokkur, Teymi/deild, Korthafi, Kort, Skattkóði, Vídd þjónustuveitu,
   Söluaðili eða Uppsetning uppruna.
2. Færðu inn **Kóða þjónustuveitu**. Fyrir Söluaðila er það heiti söluaðilans eins og það er á færslunni; hafðu reitinn auðan
   fyrir sjálfgefinn lánardrottin upprunans. Fyrir Uppsetningu uppruna er reiturinn auður.
3. Færðu inn það sem hann varpast á: **Fjárhagsreikningsnr.**, **VSK vörubókunarflokk**, **Víddarkóða** og
   **Víddargildiskóða**, **Starfsmannsnr.**, **Tegund mótreiknings** og **Mótreikningsnr.**, og fyrir
   innkaupareikning **Lánardrottinsnr.**, **Greiðsluháttarkóða** og **Bóka sem**, eftir þörfum.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða innfluttu færslum hefur ekki enn verið varpað á reikning?“

   :::

![Varpanir fyrirtækjakorta](/img/guides/is-is/iceland-treasury-expense-cards-mappings.png)

Það sem skjal þarf áður en hægt er að stofna það:

| Skjal | Varpanir sem það þarf |
| --- | --- |
| Færslubókarlína | Lína af tegundinni **Flokkur** með kostnaðarreikningnum og lína af tegundinni **Kort** með mótreikningnum. Ef engin flokkslína finnst er reikningur kortalínunnar notaður, og síðan reikningur korthafalínunnar. Ef kortalínan hefur engan mótreikning er mótreikningur korthafalínunnar notaður. Mótreikningurinn má ekki vera starfsmaður. Bankareikningur með gjaldmiðilskóða verður að vera í gjaldmiðli kortafærslunnar. |
| Færslubókarlína fyrir einkanotkun | Lína af tegundinni **Korthafi** með **Starfsmannsnr.**, og mótreikningurinn eins og fyrir aðrar færslubókarlínur. Línan fer á reikning starfsmannsins en ekki á kostnaðarreikning. |
| Innkaupareikningur | Það sama og færslubókarlína, og einnig lína af tegundinni **Söluaðili** með **Lánardrottinsnr.** og lína af tegundinni **Uppsetning uppruna** með **Greiðsluháttarkóða**. Mótreikningur þess greiðsluháttar verður að vera sami fjárhagsreikningur og mótreikningur kortsins, og sá reikningur má ekki vera lokaður og verður að leyfa beina bókun. |

Lína af tegundinni **Skattkóði** ákveður VSK vörubókunarflokkinn og gengur fyrir flokkslínunni.
Línur af tegundunum **Korthafi**, **Teymi/deild** og **Vídd þjónustuveitu** setja víddir.
[Varpanir fyrirtækjakorta](/help/iceland-treasury/expense-card-mappings/) lýsir hverri tegund vörpunar og hverjum reit.

## Fluttu inn og yfirfarðu færslurnar

1. Opnaðu **Færslur fyrirtækjakorta**.
2. Veldu undir **Innflutningsvalkostir** **Uppruna**, **Frá dagsetningu** og **Til dagsetningar**.
3. Veldu **Flytja inn**. Aðgerðin sækir færslurnar og stofnar engin skjöl. Hver færsla er lína með uppruna, færsluauðkenni þjónustuveitu, stöðu, dagsetningu,
   söluaðila, upphæð, gjaldmiðli, korti, notanda, flokki og teymi. Færslu sem þegar hefur verið flutt inn er ekki bætt við aftur; á meðan staða hennar er **Ný** er hún uppfærð ef þjónustuveitan hefur breytt henni.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér færslur fyrirtækjakorta sem voru fluttar inn í þessum mánuði.“

   :::

4. Veldu **Upplýsingar færslu** til að sjá síðuna **Færsla fyrirtækjakorts** með hlutanum **Víddir þjónustuveitu**, sem sýnir víddirnar sem þjónustuveitan sendi.
5. Yfirfarðu línurnar með stöðuna **Ný**. **Breyta einkanotkun** merkir línu sem einkanotkun eða tekur merkið af.
   **Hunsa** leggur línu til hliðar með stöðuna **Hunsuð** og **Aftur í yfirferð** gerir hana **Ný** aftur.

Ef þjónustuveitan er með fleiri en 100 færslur á tímabilinu er innflutningnum hafnað. Veldu styttra tímabil.

![Færslur fyrirtækjakorta með innflutningsvalkostum og tveimur innfluttum færslum](/img/guides/is-is/iceland-treasury-expense-cards-list.png)

![Færsla fyrirtækjakorts](/img/guides/is-is/iceland-treasury-expense-cards-card.png)

## Stofnaðu skjöl úr innfluttum færslum

Innflutningur og skjalastofnun eru aðskilin skref. Skjalastofnun sækir engar færslur frá þjónustuveitunni
og bókar ekkert.

1. Veldu línurnar með stöðuna **Ný** sem þú hefur yfirfarið.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða færslur eru enn með stöðuna Ný?“

   :::

2. Veldu **Bóka sem** undir **Innflutningsvalkostir**: **Færslubók fjárhags** eða **Innkaupareikningur**. Þegar þú velur
   **Uppruna** fær **Bóka sem** gildið úr línunni Uppsetning uppruna fyrir þann uppruna, eða **Færslubók fjárhags** ef hún er ekki til. Fyrir færslubókarlínu færir þú inn **Heiti bókarsniðmáts** og **Heiti bókarkeyrslu**.
3. Veldu **Stofna valin skjöl** og staðfestu fjölda skjalanna.

Hver færsla fær skjal á innleið og eitt óbókað skjal:

- **Færslubók fjárhags** stofnar eina bókarlínu í keyrslunni og staðan verður **Bókarlína stofnuð**.
- **Innkaupareikningur** stofnar einn innkaupareikning á lánardrottin söluaðilans og staðan verður
  **Reikningur stofnaður**. Færsla sem er merkt **Einkanotkun** getur ekki orðið innkaupareikningur. Veldu **Færslubók fjárhags** fyrir hana.

Skjalið er í gjaldmiðli kortafærslunnar, líka þegar lánardrottinn, viðskiptamaður eða starfsmaður er með annan
gjaldmiðil. Færsla án gjaldmiðils er í staðbundnum gjaldmiðli.

Þegar þjónustuveitan afhendir kvittanir, eins og Landsbankinn gerir, eru þær hengdar við skjalið á innleið.
Ef vörpun vantar fyrir einhverja línuna stöðvast aðgerðin og skilaboðin segja hvað þarf að ljúka við.

**Stofna valin skjöl** er eina aðgerðin á síðunni sem stofnar skjöl og hún biður alltaf um staðfestingu
fyrst. **Flytja inn** stofnar aldrei skjal, sama hvaða línur eru valdar.

## Bókaðu skjölin

Athugaðu fyrst lánardrottin, reikninga, VSK og víddir hvers skjals. Bókaðu síðan á annan hvorn veginn:

- Bókaðu færslubókina eða innkaupareikninginn í Business Central eins og þú gerir venjulega. **Opna bók** opnar
  bókarkeyrslu valinnar línu.
- Veldu línurnar, veldu **Bóka valin skjöl** og staðfestu fjölda skjalanna. Til þess þarf `BIFROST TCrdPost ori` og eigin bókunarheimildir.
  Fyrir bókarlínur velur þú allar línur sem eiga bókarlínu í keyrslunni. Ef aðrar línur eru líka í keyrslunni
  er bókun hafnað: notaðu sérstaka keyrslu. Ef ekki er hægt að bóka eitt af völdu skjölunum er ekkert þeirra bókað.

Í báðum tilvikum verður staðan **Bókuð** og **Bókað fylgiskjalsnr.** sýnir skjalið.

## Tilkynntu þjónustuveitunni bókunina

Hægt er að láta Kardio og Landsbankann vita hvaða færslur eru bókaðar. Veldu bókaðar línur frá einum uppruna og
veldu **Tilkynna bókaðar færslur** og staðfestu fjölda færslnanna. Þá er kveikt á **Tilkynnt þjónustuveitu** og lína er aðeins tilkynnt
einu sinni. Arion banki og Síminn Pay taka ekki við þessari tilkynningu.

## Stöður

Færsla hefur stöðuna Ný, Bókarlína stofnuð, Reikningur stofnaður, Bókuð eða Hunsuð. **Einkanotkun** sýnir
að færslan er merkt sem einkanotkun.

:::tip[Dæmi um fyrirmæli]

„Sýndu mér færslurnar sem eru merktar sem einkanotkun.“

:::

## Gott að vita

- Þú getur ekki breytt reitum færslu á síðunum. Notaðu aðgerðirnar á listanum.
- Aðstoðarmaður getur unnið sömu verk og aðgerðirnar á listanum: flutt inn, sýnt færslurnar, stungið upp á vörpunum
  og skráð þær, merkt færslu sem einkanotkun eða hunsaða, stofnað óbókuðu skjölin, bókað þau og tilkynnt þau.
  Áður en hann skráir varpanir, merkir færslur, stofnar skjöl, bókar eða tilkynnir segir hann til hve margra atriða
  breytingin nær og þann fjölda þarf að staðfesta. Hann getur aðeins bókað fyrir notanda sem hefur
  `BIFROST TCrdPost ori` og bókunarheimildir í Business Central.
- Í lista innfluttra færslna fær aðstoðarmaður aðeins upphæðina, dagsetninguna og stöðuna fyrir færslu sem er
  merkt **Einkanotkun**, og hulinn notandakóða fyrir aðrar færslur.

## Næstu skref

- [Færslur fyrirtækjakorta](/help/iceland-treasury/expense-cards/) og
  [Varpanir fyrirtækjakorta](/help/iceland-treasury/expense-card-mappings/): allir reitir og aðgerðir
- [Arion banki](/iceland-treasury/banks/arion/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/)
- [Kortagreiðslur og greiðsluhlekkir](/iceland-treasury/usage/card-payments/)
