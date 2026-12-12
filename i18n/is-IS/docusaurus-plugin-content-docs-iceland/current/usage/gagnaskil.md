---
title: "Gagnaskil"
sidebar_position: 2
description: "Undirbúðu, yfirfarðu og sendu árleg gagnaskil til Skattsins: móttakendur, reiti, innlestrarlínur, hluthafa og arð, bifreiðagögn og stofnfé."
---

# Gagnaskil

Gagnaskil eru árlegu miðarnir sem sendir eru til Skattsins, svo sem launamiðar, verktakamiðar,
fjármagnstekjumiðar, hlutafjármiðar og bifreiðahlunnindi. Hver miðasending er geymd í Business Central sem
skilafærsla með móttakendum og gildum hvers reits.

## Hvað má senda {#what-can-be-submitted}

Forritið byggir og sendir þessar 13 tegundir miða. Veldu tekjuár og yfirfarðu upprunagögn áður en drög
eru byggð. Skilin reikna ekki laun sem vantar og búa ekki til innlesnar fjárhæðir.

| Tegund miða | Hvaðan smiðurinn sækir gögn |
| --- | --- |
| Launamiði | Launasundurliðun ársins og tengingar hennar við reiti launamiða. Bakfærð laun eru undanskilin. Berðu árlega staðgreiðslu saman við villuprófuð eða send mánaðarskil. |
| Verktakamiði | Greiðslur og endurgreiðslur til lánardrottna merktra **Verktaki gagnaskila**, eftir bókunardagsetningu; bakfærðar færslur eru undanskildar. Upprunafærslur greiðslna fylgja drögunum. |
| Bifreiðahlunnindi | **Bifreiðagögn**: móttakandi, bifreið og notkun á tekjuárinu. Yfirfarðu gögnin áður en þú byggir miðann. |
| Fjármagnstekjumiði | Línur fjármagnstekjuskattsskila ársins, lagðar saman eftir kennitölu móttakanda. Leiðréttu ógildar upprunalínur áður en þú byggir aftur. |
| Hlutafjármiði | **Hluthafaskrá** fyrir eign í árslok og fjárhagsfærslur tengds lánardrottins á arðs- og staðgreiðslureikningum í **Uppsetningu arðs**. |
| Stofnfjármiði | **Stofnfjárfærslur** fyrir tekjuárið og þessa tegund miða. |
| Stofnsjóðsmiði | **Stofnfjárfærslur** fyrir tekjuárið og þessa tegund miða; hafðu þær aðskildar frá stofnfjármiðum. |
| Almannaheillafélög | Viðskiptamannafærslur fyrir bókunarflokk gjafa sem valinn er í uppsetningu Íslands; kennitala þarf að vera á viðskiptamanni. |
| Lífeyrissjóðir | **Innlestrarlínur gagnaskila** fyrir tegund og ár. Iðgjaldalínur þurfa einnig kennitölu og númer sjóðs. |
| Sveitarfélög | Innlestrarlínur fyrir tegund og ár. |
| Tryggingafélög | Innlestrarlínur fyrir tegund og ár. |
| TR-miði | Innlestrarlínur fyrir tegund og ár. |
| Atvinnuleysisbætur | Innlestrarlínur fyrir tegund og ár. |

Fyrir síðustu fimm tegundirnar skráirðu línur á vinnublaði eða velur **Lesa inn CSV**. Hver lína
inniheldur kennitölu móttakanda, nafn, reit miðans og fjárhæð; sjóðsupplýsingar og lýsing fylgja þegar
þeirra er þörf. Fjárhæðir verða að vera í heilum krónum. Smiðurinn leggur saman eftir móttakanda og
reit, með aðskildum endurteknum hópum fyrir lífeyrissjóði. Óþekktur fjárhæðarreitur, sjóðsupplýsingar
sem vantar eða engar viðeigandi línur stöðva byggingu. Leiðréttu innlestrarlínurnar fyrst. Venjuleg drög
úr innlestri sem hafa þegar móttakendur má ekki byggja aftur: stofnaðu ný drög eða notaðu
leiðréttingarferlið eftir sendingu.

## Undirbúa skil {#prepare-a-submission}

Opnaðu **Gagnaskil**. Hver færsla sýnir tekjuár, tegund miða, kennitölu greiðanda og stöðu (Drög, Staðfest,
Sent, Samþykkt, Hafnað eða Leiðrétt).

![Listi gagnaskila með drögum að lífeyrissjóðsmiða](/img/guides/is-is/iceland-gagnaskil-submissions.png)

Opnaðu færslu til að sjá nánari upplýsingar, hvenær og hver staðfesti og sendi, og villutexta ef skilum var
hafnað.

![Drög að lífeyrissjóðsmiða](/img/guides/is-is/iceland-gagnaskil-submission.png)

Skil hafa **Móttakendur**, eina línu fyrir hvern einstakling eða fyrirtæki sem miðinn varðar, tengda
starfsmanni, lánardrottni, viðskiptamanni, tengilið, hluthafa eða innlesinni línu.

![Móttakendur á drögunum](/img/guides/is-is/iceland-gagnaskil-recipients.png)

**Reitir** geyma gildi hvers reits miðans fyrir hvern móttakanda. **Sýna uppruna** opnar færsluna í
Business Central sem gildið kom úr. Fyrir miða úr öðru kerfi notarðu **Lesa inn CSV** á innlestrarlínum og
yfirfer línurnar áður en skilin eru búin til.

![Reitir á drögunum](/img/guides/is-is/iceland-gagnaskil-field-values.png)

## Hluthafar, arður, bifreiðar og stofnfé {#shareholders-dividends-car-data-and-co-op-capital}

- **Hluthafaskrá (hlutafjármiði)** og **Uppsetning arðs** geyma hluthafa, hlutafé og jöfnunarhlutabréf
  og fjárhagsreikningana fyrir arð og staðgreiðslu af honum.

![Hluthafaskráin](/img/guides/is-is/iceland-gagnaskil-shareholders.png)

![Uppsetning arðs](/img/guides/is-is/iceland-gagnaskil-dividend-setup.png)

- **Bifreiðagögn** geyma bifreiðar og notkun þeirra fyrir bifreiðahlunnindamiðann.

![Bifreiðagögn](/img/guides/is-is/iceland-gagnaskil-car-data.png)
- Færslur stofnfjár renna í stofnfjármiðann.

Skráðu tíu stafa **Kennitölu**, nafn, nafnverð hlutafjár í árslok, jöfnunarhlutabréf og arð skattlagðan
sem laun fyrir hvern hluthafa og ár. **Fjöldi hluta** er til upplýsingar og er ekki sendur. Tengdu
**Lánardrottinsnr.** við lánardrottin arðgreiðslna. Í **Uppsetningu arðs** velurðu bókunarreikninga:
debetstaða arðsreiknings og kreditstaða staðgreiðslureiknings fyrir lánardrottin og ár verða fjárhæðir
miðans. Þær eru lesnar úr fjárhag; skráning eignarhluta bókar ekki arð. Sjá
[reitahjálp gagnaskila](/help/iceland/iceland-gagnaskil/).

## Skilja reit eða villu {#understand-a-field-or-a-refusal}

Aðstoðarmaðurinn getur útskýrt merkingu reits, reit RSK, einingu, leyfð gildi, formerki og uppruna í
Business Central. Lestu skýringuna áður en þú fyllir reit. Villuprófun tilgreinir reit, reit RSK,
móttekið gildi, vænt gildi og næsta skref. Fjárhæð í heilum krónum má til dæmis ekki hafa aukastafi;
kennitala getur einnig fallið á vartölustaf. Leiðréttu tilgreindan uppruna eða reit móttakanda og
villuprófaðu aftur. Bættu við skyldureit sem vantar í stað þess að nota óskylda fjárhæð.

## Yfirfara og senda {#review-and-send}

Yfirfarðu móttakendur og reiti fyrir villuprófun. Staðbundin villuprófun færir drög í **Staðfest
villulaust**; staðfest drög má færa aftur í **Drög** til breytinga. Villuprófun aðstoðarmannsins
athugar einnig hjá Skattinum án sendingar eða breytingar á vistaðri stöðu. Notaðu **Prófunarumhverfi**
Skattsins við skipulagða þjónustuprófun; staðbundnar athuganir nota **Hermingu** án þjónustukalla.

Sending villuprófar aftur. Yfirfarðu fjölda móttakenda og staðfestu sérstaklega áður en aðstoðarmaðurinn
sendir gagnaskil. Sendingarauðkenni og kvittun eru varðveitt á skilunum. **Sent** merkir að sending
hafi farið fram; síðan kemur **Samþykkt** eða **Hafnað**, með villutexta sem útskýrir höfnunina.
Athugaðu vistaða stöðu áður en þú reynir aftur eftir óvissa sendingu.

Leiðrétting er ný **Drög** sem vísa í upprunaleg skil í stöðunni **Sent**, **Samþykkt** eða **Hafnað**.
Hún getur afritað skilin eða leiðrétt einn móttakanda. Yfirfarðu og endurbyggðu eftir því sem við á
fyrir upprunann, villuprófaðu og sendu. Upprunalegu skilin haldast óbreytt; stofnun leiðréttingar
færir þau ekki sjálfkrafa í stöðuna **Leiðrétt**.

## Dæmi um fyrirmæli {#example-prompts}

Notaðu prófunarfyrirtæki og skiptu árinu út fyrir ár eigin yfirfarinna innlestrarlína.

- **Undirbúa skil:** „Búðu til drög að lífeyrissjóðsmiða fyrir 2025 úr innlestrarlínum. Ekki villuprófa hjá þjónustuveitu eða senda.“
- **Undirbúa skil (yfirferð):** „Sýndu mér þessi drög að lífeyrissjóðsmiða og móttakendur þeirra.“
- **Skilja reit eða villu:** „Útskýrðu reit lífeyrisgreiðslu á þessum drögum, reit RSK og uppruna, og hvort hann þurfi heilar krónur.“
