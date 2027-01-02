---
title: "Skjalaviðhengi í ytri geymslu"
sidebar_position: 2
---

Þessar leiðbeiningar fjalla um skjalaviðhengi sem geymt er í gegnum geymslutengingu Bifröst. Viðhengið er áfram tengt færslunni í Business Central og notendur geta því opnað það á sama stað og áður.

## Áður en þú byrjar {#before-you-start}

[Settu geymslutenginguna upp og prófaðu hana](storage-setup.md). Þú þarft heimildir fyrir skjalinu og viðhenginu auk geymsluaðgerðarinnar. Notaðu nýja, meinlausa tilraunaskrá við fyrstu athugun.

:::tip[Dæmi um fyrirmæli]

„Hvaða geymslutengingu á að nota fyrir nýtt sýnishornsviðhengi?“

:::

Að bæta við viðhengi á venjulegri síðu í Business Central og að flytja innihald þess í ytri geymslu eru tvö aðskilin skref. Biddu aðstoðarmann eða notaðu samþykkt verkferli til að vista viðhengið í gegnum valda tengingu; ekki gera ráð fyrir að öll ný viðhengi flytjist sjálfkrafa.

## Bæta við skrá og athuga hana {#attach-a-file-and-check-it}

1. Opnaðu rétt skjal í Business Central og athugaðu númer þess og tegund.
2. Opnaðu viðhengin og bættu tilraunaskránni við með venjulegri viðhengisaðgerð.

   :::tip[Dæmi um fyrirmæli]

   „Eru einhverjar skrár þegar í tengingunni?“

   :::

3. Biddu aðstoðarmann eða keyrðu samþykkt verkferli til að flytja innihald viðhengisins í fyrirhugaða geymslutengingu. Tilgreindu skjalið og skrána skýrt og farðu yfir niðurstöðuna áður en þú heldur áfram.

   :::tip[Dæmi um fyrirmæli]

   „Færðu viðhengið GUIDE-ATT-1.txt á sölureikningi GUIDE-ATT-INV í geymslutenginguna GUIDE-TEST og segðu mér hvort innihaldið hafi verið vistað.“

   :::

4. Farðu aftur í viðhengi skjalsins. Athugaðu skráarheitið og opnaðu eða sæktu skrána með venjulegri viðhengisaðgerð.
5. Berðu innihald sóttu skrárinnar saman við tilraunaskrána. Athugaðu einnig áfangastaðinn í geymslureikningnum.

Bifröst heldur tengingu viðhengisins við skjalið og sækir innihaldið þegar þess þarf. Þar sem Business Central sýnir upplýsingar um ytri geymslu má nota þær ásamt skráarheitinu og niðurstöðu aðgerðarinnar. Forritið skráir hvort viðhenginu hafi verið útvistað; það bætir ekki sérstakri viðhengjasíðu eða nýjum útvistunarhnappi við hvert skjal.

Tilraunaskrá sem er vistuð í gegnum prófunarbakendann án skilríkja situr á **Viðhengi** skjalsins. Opnaðu hana þaðan og berðu hana saman við tilraunaskrána. Bakendinn er ekki uppsetning fyrir rekstur.

![Skjalaviðhengi vistað í gegnum prófunarbakenda án skilríkja](/img/guides/is-is/attachments-document-file.png)

Þegar þú velur tilraunaviðhengið er innihald þess sótt úr geymslutengingunni. Opnaðu sóttu textaskrána í vafranum eða textaritli og berðu innihaldið saman við upprunalegu skrána.

![Sótt tilraunaviðhengi opnað í vafranum](/img/guides/is-is/attachments-stored-attachments-opened.png)

## Lista viðhengi færslu {#list-the-attachments-of-a-record}

Aðstoðarmaðurinn getur listað það sem er viðhengt einni færslu, til dæmis viðskiptamanni, verkefni eða sölureikningi. Listinn les aðeins: hann opnar ekki skrárnar og ekki þarf geymslutengingu. Þú þarft **Bifröst geymsla** og réttindi til að lesa færsluna og viðhengi hennar.

1. Tilgreindu færsluna. Nýjasta viðhengið kemur fyrst.

   :::tip[Dæmi um fyrirmæli]

   „Listaðu viðhengi viðskiptamanns GUIDE-C1, þau nýjustu fyrst, með stærð og hver bætti þeim við.“

   :::

2. Lestu listann. Fyrir hvert viðhengi sýnir hann skráarheiti, tegund, stærð, hvenær það var tekið og af hverjum, myndatexta og hvort innihaldið er geymt í geymslu.
3. Biddu um eina tegund ef listinn er langur: ljósmynd, undirskrift, skjal eða raddskilaboð.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða myndir eru viðhengdar viðskiptamanni GUIDE-C1? Sýndu myndatextann og hvenær hver þeirra var tekin.“

   :::

4. Listi sýnir 100 viðhengi nema þú biðjir um annan fjölda, mest 1.000 í einu. Biddu um þau næstu ef svarið segir að fleiri séu til.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu næstu viðhengi viðskiptamanns GUIDE-C1.“

   :::

Tegund, tökutími og myndatexti eru aðeins vistuð þegar skráin er hengd við í gegnum Bifröst með þeim upplýsingum. Viðhengi sem var bætt við á síðunni í Business Central hefur ekkert af þessu: það er í heildarlistanum, raðað eftir því hvenær því var bætt við, en ekki í lista yfir eina tegund.

Þegar Business Central afritar viðhengi, af því að þú bókar innkaupa- eða söluskjal, breytir tilboði eða standandi pöntun í pöntun eða reikning eða endurnefnir viðskiptamann, heldur afritið tegundinni, tökutímanum, sendandanum og myndatextanum. Þegar öðru viðhenginu er eytt breytast upplýsingar hins ekki. Skjöl sem voru bókuð með eldri útgáfu appsins fá upplýsingarnar ekki til baka.

:::tip[Dæmi um fyrirmæli]

„Hengdu guide-visit.jpg úr GUIDE-TEST við viðskiptamann GUIDE-C1 sem mynd sem var tekin í dag kl. 10:15, með myndatextanum Aðalinngangur.“

:::

## Viðhengi innkominna skjala {#incoming-document-attachments}

1. Opnaðu rétt innkomið skjal og bættu við tilraunaviðhengi.
2. Ef vinna á úr skjalinu skaltu velja rétt aðalviðhengi og rétta tegund gagnaskipta.
3. Láttu samþykktan aðstoðarmann eða verkferli flytja innihald viðhengisins í gegnum geymslutenginguna.

   :::tip[Dæmi um fyrirmæli]

   „Færðu viðhengið GUIDE-INCOMING.txt á innkomna skjalinu sem við völdum í GUIDE-TEST og athugaðu hvort enn sé hægt að opna það.“

   :::

4. Opnaðu viðhengið aftur af innkomna skjalinu og athugaðu að hægt sé að lesa það.
5. Fylgdu leiðbeiningum um [gagnaskipti](data-exchange.md) við innflutning og farðu yfir niðurstöðu vinnslunnar. Flutningur í geymslu vinnur ekki sjálfkrafa úr innkomna skjalinu.

Innkomið skjal getur notað aðalviðhengi úr geymslu við skilgreinda gagnaskiptavinnslu. Valin tegund og skilgreining gagnaskipta þurfa eftir sem áður að passa við skrána. Skjalið hér að neðan notar tilraunaskrána incoming-note.txt úr prófunarbakendanum án skilríkja. Engar greiðsluupplýsingar lánardrottins eru útfylltar.

![Innkomið skjal með aðalviðhengi úr geymslu](/img/guides/is-is/attachments-incoming-document.png)

## Þegar skjal er bókað, því breytt í annað skjal eða færsla endurnefnd {#when-a-document-is-posted-converted-or-renamed}

Business Central afritar viðhengi þegar þú bókar innkaupa- eða söluskjal, breytir tilboði í pöntun eða sölureikning, breytir standandi pöntun í pöntun eða endurnefnir viðskiptamann. Afrit af viðhengi í geymslu opnast eins og upprunalega viðhengið og bæði nota sömu skrána í geymslunni.

- Þegar viðhengi er eytt, eða innihald þess flutt aftur í Business Central, hefur það aðeins áhrif á það viðhengi. Skráin er áfram í geymslunni á meðan annað viðhengi notar hana.
- Þegar síðasta viðhengið er fjarlægt er skránni aðeins eytt ef Bifröst stofnaði hana. Skrá sem var þegar í geymslunni áður en hún var hengd við er varðveitt.
- Notendur geta opnað viðhengi í geymslu, bókað skjöl með slíkum viðhengjum og eytt þeim skjölum, án nokkurra geymsluheimilda í Bifröst. Ef slíkur notandi eyðir síðasta viðhenginu sem notar skrá er skráin áfram í geymslunni.

:::tip[Dæmi um fyrirmæli]

„Sýndu viðhengi bókaða innkaupareikningsins GUIDE-472-PI og segðu mér hver þeirra eru geymd í geymslu.“

:::

## Ef ekki er hægt að opna skrána {#if-the-file-cannot-be-opened}

Athugaðu að tengingin sé virk og að reikningurinn og skráin séu enn tiltæk. Fáðu kerfisstjóra til að prófa tenginguna og athuga aðgangsheimildir. Ekki eyða viðhenginu eingöngu til að reyna aftur að opna það.

:::tip[Dæmi um fyrirmæli]

„Hvað gerist ef mappan sem er nefnd er utan tengingarinnar?“

:::

Meðhöndlaðu tengdar skrár í gegnum viðhengjaferlið. Ef heiti þeirra er breytt eða þeim eytt beint hjá veitanda getur Business Central misst aðgang að innihaldinu. Eyðing viðhengis getur einnig fjarlægt vistað innihald þess; fylgdu varðveislureglum fyrirtækisins.

## Reitir sem geymsluferlið sér um

Geymsluaðgerðir viðhengja viðhalda **Geymt hið ytra**, **Ytri hleðsludagur**, **Ytri skráarleið** og **Geymt í gagnagrunni**. Ekki er hægt að breyta þessum reitum með venjulegri reitabreytingu í gegnum aðstoðarmann. Notaðu geymsluferli viðhengja til að færa eða sækja efni; breyting á merkingu eða slóð ein og sér færir ekki skrá.

## Næsta skref {#next-step}

Sjá [skrár í aðstoðarmönnum og verkferlum](files-in-routines.md) fyrir aðrar skráaraðgerðir eða farðu aftur í [yfirlit viðhengja](/attachments/).
