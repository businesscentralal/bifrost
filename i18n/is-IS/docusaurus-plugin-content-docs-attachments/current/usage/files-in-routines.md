---
title: "Vinna með skrár í aðstoðarmanni eða verkferli"
sidebar_position: 3
---

Aðstoðarmaður eða verkferli getur notað uppsetta geymslutengingu til að birta skráalista, lesa, stofna og færa skrár. Þessar leiðbeiningar hjálpa þér að velja skýran áfangastað og athuga hvað breyttist.

## Undirbúa vinnuna {#prepare-the-work}

[Stofnaðu tengingu og prófaðu hana](storage-setup.md). Ákveddu kóða tengingarinnar, möppuna og vænta niðurstöðu með þeim sem ber ábyrgð á skránum. Tiltækar aðgerðir fara eftir uppsettum forritum, tengli og heimildum þínum; skoðaðu lifandi aðgerðaskrá með aðstoðarmanninum.

:::tip[Dæmi um fyrirmæli]

„Hvaða skráareikninga getur þetta fyrirtæki notað?“

:::

Byrjaðu á nýrri tilraunaskrá í sérstakri möppu. Aðgangsupplýsingar eiga ekki heima í samtalinu eða skilgreiningu verkferlisins. Kerfisstjóri sér um þær á skráareikningnum.

:::tip[Dæmi um fyrirmæli]

„Er geymslutengingin virk og í hvaða möppu byrjar hún?“

:::

## Keyra lítið skráaverkefni {#run-a-small-file-task}

1. Veldu tenginguna og biddu aðstoðarmanninn að birta skrár í fyrirhugaðri möppu.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða skrár eru í tengingunni?“

   :::

2. Athugaðu skráarheitin áður en þú velur skrá til að lesa eða færa.
3. Fyrir nýja skrá skaltu tilgreina áfangastað og innihald eða upphlaðna skrá sem á að vista. Notaðu nýtt skráarheiti í fyrstu keyrslu.
4. Farðu yfir fyrirhugaða breytingu áður en þú heimilar að skipt sé út, fært eða eytt. Skýrt samþykki þarf til að skipta út skrá sem er þegar til; skrá sem tengist viðhengi á að meðhöndla í gegnum viðhengjaferlið.
5. Keyrðu verkefnið einu sinni og lestu niðurstöðuna. Fyrir vistað verkferli skaltu fara yfir valda tengingu og áfangastað áður en þú byrjar.
6. Birtu skráalistann á áfangastað aftur og athugaðu skrána sjálfa í geymslureikningnum. Eftir flutning skaltu athuga bæði upprunalega staðinn og áfangastaðinn. Opnaðu eða sæktu niðurstöðuna til að sannreyna innihaldið.

**Grunnslóð** tengingarinnar bætist við skráarslóðir. Notaðu afstæðar slóðir innan fyrirhugaðrar möppu og fáðu kerfisstjóra til að stilla heimildir hjá veitanda. Breytingar á slóð koma ekki í stað aðgangsstýringar reiknings.

:::tip[Dæmi um fyrirmæli]

„Hvað gerist ef ég bið um möppu utan tengingarinnar?“

:::

Kveiktu á tengingunni og settu grunnslóð áður en verkferli notar hana. Myndin sýnir fyrirtækisbundinn sýnishornsreikning sem byrjar í möppunni guides. Skráaskrifin sem voru prófuð fyrir þessar leiðbeiningar notuðu prófunarbakendann án skilríkja í [uppsetningu geymslu](storage-setup.md). Sá bakendi er til sannprófunar án skilríkja. Hann er ekki uppsetning fyrir rekstur.

![Virk geymslutenging með grunnslóðina guides og fyrirtækisbundinn sýnishornsreikning](/img/guides/is-is/attachments-files-in-routines-connection-enabled.png)

## Finna skrárnar sem þú þarft {#find-the-files-you-need}

Biddu aðstoðarmanninn að birta skrár í möppunni þar sem tengingin byrjar, eða í einni undirmöppu hennar. Listinn nær aðeins yfir það eina stig. Skrár í dýpri undirmöppum eru ekki með.

Til að þrengja listann skaltu gefa mynstur fyrir skráarheiti, til dæmis `*.csv` fyrir allar CSV-skrár. Hástafir og lágstafir skipta ekki máli. Þú getur gefið fleiri en eitt mynstur í sömu beiðni, til dæmis CSV- og textaskrár saman sem `*.csv|*.txt`. Mynstur virkar bæði á upphafsmöppuna og á undirmöppu, svo þú getur sameinað undirmöppu og mynstur. Mynstur sem passar ekki við neina skrá skilar tómum lista.

:::tip[Dæmi um fyrirmæli]

„Hvaða CSV- og textaskrár eru í möppunni GUIDE-TEST/incoming?“

:::

Þú getur líka takmarkað listann við 1 til 10000 skrár. Hámarkið er valfrjálst: án þess er hver skrá sem finnst birt. Svarið segir þér þegar listinn er ekki tæmandi, annaðhvort af því að hámarkinu var náð eða af því að geymslan hafði fleiri niðurstöður en ein skráning les. Þrengdu þá möppuna eða mynstrið og birtu listann aftur.

:::tip[Dæmi um fyrirmæli]

„Birtu í mesta lagi 50 CSV-skrár í GUIDE-TEST/incoming og segðu mér hvort listinn sé tæmandi.“

:::

Listanum er raðað eftir skráarheiti, óháð hástöfum og lágstöfum, og síðan eftir fullri slóð. Hver skrá í listanum hefur slóð sem þú getur notað óbreytta til að lesa, flytja inn, afrita í tímabundna geymslu eða eyða skránni.

Ef mynstur eða hámark er ekki gilt er beiðninni hafnað með skýringu og ekkert er birt. Sendu mynstur eins og `*.csv`, heila tölu frá 1 til 10000, eða slepptu öðru hvoru.

## Breyta geymslunni síðast {#change-storage-last}

Breytingar í geymslu eru ekki afturkallaðar með Business Central. Ef verkferli breytir bæði gögnum í Business Central og geymslu, til dæmis flytur inn skrá og fjarlægir hana svo, skaltu ljúka öllum skrefum í Business Central fyrst. Eyddu, færðu eða skrifaðu skrána sem allra síðasta skref, eftir að allar breytingar í Business Central hafa tekist.

Ef eyðingu er hafnað kemur villa í svarinu og skráin verður eftir í geymslunni. Skrá sem liggur að baki viðhengi er alltaf hafnað; meðhöndlaðu hana í gegnum [viðhengjaferlið](stored-attachments.md).

:::tip[Dæmi um fyrirmæli]

„Eyddu guide-rates.csv úr GUIDE-TEST, en aðeins eftir að þú hefur athugað gagnaskiptafærsluna fyrir hana.“

:::

## Athuga villu áður en reynt er aftur {#check-a-failure-before-retrying}

Óvirk tenging, óaðgengilegur reikningur, skrá sem vantar eða ónógar heimildir geta stöðvað aðgerð. Skoðaðu niðurstöðuna og viðeigandi færslu í beiðnaskrá Bifröst og leiðréttu síðan orsökina. Ef niðurstaðan er óljós, til dæmis eftir eyðingu sem svaraði ekki skýrt, skaltu skoða skráalistann áður en þú reynir aftur svo að lokið verk sé ekki endurtekið.

Fyrir skrár sem tengjast færslu í Business Central skaltu nota [viðhengjaferlið](stored-attachments.md). Fyrir skipulagðan inn- og útflutning skaltu nota [gagnaskipti](data-exchange.md).

## Næsta skref {#next-step}

Þegar litla prófunin tekst skaltu fara yfir vistaða verkferlið með ábyrgðaraðila þess og ákveða hver má keyra það og hvernig niðurstöður verða yfirfarnar. Sjá [Hvernig Bifröst virkar](/documentation/how-it-works/) um tengsl aðstoðarmanna, verkferla og uppsettra forrita.
