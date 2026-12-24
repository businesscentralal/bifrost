---
title: "Skilagrein: lífeyrir, séreign og stéttarfélög"
sidebar_position: 10
description: "Yfirfarðu skil lífeyris, séreignar og félagsgjalda úr reiknuðum launum."
---

# Skilagrein: lífeyrir, séreign og stéttarfélög

Skilagrein er íslenski staðallinn fyrir greiðslu iðgjalda til lífeyrissjóða, stéttarfélaga og annarra
sjóða í gegnum innheimtuaðila. Bifröst Ísland geymir grunngögnin fyrir hann í Business Central.

## Sjóðir, félög og innheimtuaðilar {#funds-unions-and-collectors}

Opnaðu **Uppsetning Bifröst Ísland** og notaðu aðgerðirnar **Lífeyrissjóðir**, **Stéttarfélög**,
**Lífeyrisaukar**, **Endurhæfingarsjóðir** og **Innheimtuaðilar**. Á hverri síðu er **Endurnýja** sem sækir
núverandi lista frá opinberum listum miðlægrar þjónustu Skilagreinar (api.skilagrein.is). Gömlu
XML-skrárnar eru ekki lengur lesnar og engin varaleið er í þær. Á **Innheimtuaðilar skilagreinar** geymir **Skrá lykilorð
vefþjónustu** lykilorð innheimtuaðila og **Eyða lykilorði vefþjónustu** fjarlægir það; síðan sýnir aðeins
hvort lykilorð sé geymt.

![Listi lífeyrissjóða í skilagrein](/img/guides/is-is/iceland-skilagrein-pension-funds.png)

![Listi stéttarfélaga í skilagrein](/img/guides/is-is/iceland-skilagrein-unions.png)

![Listi innheimtuaðila í skilagrein](/img/guides/is-is/iceland-skilagrein-collectors.png)

Á síðunni um innheimtuaðila eru einnig dálkar fyrir nýju útgáfu Skilagreinar:

- **Tekur við nýrri útgáfu** sýnir hvort innheimtuaðilinn hafi opnað fyrir nýju útgáfuna.
- **Uppflettislóð** er slóð innheimtuaðilans fyrir nýju útgáfuna. Tóm slóð þýðir að innheimtuaðilinn
  hefur ekki opnað nýju útgáfuna.
- **Auðkenni nýrrar útgáfu skráð** sýnir hvort biðlaraauðkenni og biðlaraleyndarmál fyrir nýju útgáfuna eru
  skráð. Skráðu þau með **Skrá auðkenni nýrrar útgáfu**.
- **Sendingarleið** sýnir hvernig skilagrein fer til innheimtuaðilans í dag: **XML**, **Ný útgáfa** eða
  **Stöðvað**. **Ástæða sendingarleiðar** segir hvers vegna.
- **Tengiliður vegna auðkenna** sýnir hvern á að biðja um auðkenni, þegar innheimtuaðilinn birtir tengilið.
- **Samþykkt vistföng** sýnir einu vistföngin sem mega fá biðlaraleyndarmál innheimtuaðilans.
- **Útgáfa í notkun** og **Stillingar nýrrar útgáfu** sýna hvaða útgáfa er í gildi í dag og hvort hægt var að
  lesa stillingar innheimtuaðilans.
- **Rennur út** er dagsetningin sem miðlæga þjónustan gefur upp fyrir færslu innheimtuaðilans, ef hún
  gefur upp dagsetningu.

Hjálparsíðan [Innheimtuaðilar skilagreinar](/help/iceland/iceland-skilagrein/#what-the-route-means) útskýrir
hverja leið og ástæðu, hvernig auðkenni eru skráð og hvenær þarf að samþykkja vistföng.

Ef ekki tekst að lesa miðlægu listana eða þeir eru ógildir (til dæmis tómir, ófullkomnir eða með tvítekið
númer) stöðvast uppflettingin með skýrum skilaboðum og næsta skrefi. Bifröst sýnir aldrei stuttan eða
tóman lista í staðinn. Reyndu **Endurnýja** aftur síðar; ef það mistekst áfram skaltu hafa samband við þjónustuver.

## Færslutegundir nýju útgáfunnar {#entry-types-of-the-new-version}

Biddu aðstoðarmanninn þinn um að telja upp færslutegundir nýju útgáfu Skilagreinar. Fyrir hverja tegund
færðu kóða, lýsingu og hver greiðir (starfsmaður eða launagreiðandi), ásamt gamla eins stafs kóðanum
þar sem hann er til. Tegundirnar K2, M2 og T2 eiga engan gamlan kóða. Skilagreinar sem sendar eru sem XML
nota áfram gömlu kóðana.

:::tip[Dæmi um fyrirmæli]
„Teldu upp færslutegundir nýju útgáfu Skilagreinar og sýndu hverjar eiga gamlan eins stafs kóða.“
:::

## Undirbúa og senda skil {#prepare-and-send-a-return}

[Reiknaðu laun](/iceland/usage/payroll/) fyrst. Bifröst flokkar reiknaðan lífeyri, félagsgjöld, séreign
og önnur sjóðsiðgjöld eftir innheimtuaðila, sjóði og tegund framlags. Hlutur starfsmanns og launagreiðanda
er aðskilinn. Endurreikningur eða bakfærsla launa endurbyggir samtölurnar; ekki bæta sömu iðgjöldum
handvirkt við aftur.

1. Opnaðu **Launaseðilslínur** og afmarkaðu við ár og mánuð. Yfirfarðu sjóð, innheimtuaðila og
   skiptingu framlaga á reiknuðum línum áður en sent er.
2. Berðu þær saman við frádrætti á launaseðlum og mótframlög, þar með taldar bakfærslur. Yfirfarðu
   innheimtuaðila, sjóð, tímabil og greiðsluupplýsingar. Lokuð innheimtutímabil hindra breytingar á
   útreikningi og bakfærslu.

Skilagrein fer til innheimtuaðila í fjórum aðskildum skrefum: búa til uppkast, lesa það, athuga það og
senda það. Aðeins síðasta skrefið sendir skilagreinina; athugunin getur einnig sent uppkastið til
innheimtuaðilans til skoðunar. Bifröst velur sjálfkrafa XML eða nýju útgáfu Skilagreinar og athugunin sýnir
hvor leiðin á við í dag. Ef hvorug er fær stöðvast athugun og sending áður en nokkuð er sent; sjá
[Þegar sending er stöðvuð](#when-sending-is-stopped). Sendingarheimild og þjónustuuppsetning innheimtuaðila eru aðskildar frá
launaútreikningi.

Fyrir dæmin hér að neðan skaltu fyrst biðja aðstoðarmanninn að velja hermi innheimtuaðila í prófunarappinu.
Notaðu aðeins þann hermi fyrir dæmin; sendu þau aldrei til raunverulegs innheimtuaðila.

:::tip[Dæmi um fyrirmæli]
„Notaðu hermi innheimtuaðila í prófunarappinu fyrir þessi dæmi um iðgjaldaskilagrein september 2026. Ekki hafa samband við raunverulegan innheimtuaðila.“
:::

### Búa til uppkast {#build-a-draft}

Segðu aðstoðarmanninum mánuðinn og, ef þú vilt, innheimtuaðilana. Slepptu innheimtuaðilunum til að búa
til uppkast fyrir hvern innheimtuaðila í launum mánaðarins. Hver innheimtuaðili fær sitt eigið uppkast.
Ekkert er sent þegar uppkast er búið til. Ef engar launalínur eru fyrir innheimtuaðila í mánuðinum verður
ekkert uppkast til fyrir hann.

:::tip[Dæmi um fyrirmæli]
„Búðu til uppköst að iðgjaldaskilagreinum september 2026 fyrir innheimtuaðila 9100 og 9300 úr launum. Ekki senda neitt.“
:::

Bakfærðir launaseðlar telja ekki með í uppkasti. Iðgjöld sem þú slærð inn sjálfur, í stað þess að taka
þau úr launum, mynda sérstakt uppkast fyrir launagreiðandann sem er þetta fyrirtæki; samtölum á sjóð sem
víkja frá línunum er hafnað. Ef byggt er aftur úr launum er opna uppkastið fyrir þann innheimtuaðila
uppfært. Uppkast sem þú byggir úr iðgjöldum sem þú slærð inn sjálfur kemur ekki í stað eldra opins
uppkasts fyrir sama innheimtuaðila og mánuð.

### Viðbótarreitir sem sjóður biður um {#extra-fields-a-fund-asks-for}

Sumir sjóðir biðja um reiti sem eru ekki á hverri iðgjaldslínu. Þeir reitir eru aðeins sendir í nýju útgáfu
Skilagreinar. Þú gefur aðstoðarmanninum gildin þegar uppkastið er undirbúið. Bifröst flettir þeim ekki upp
og reiknar þau aldrei út frá öðrum gögnum.

1. Segðu aðstoðarmanninum viðbótarreitina þegar uppkastið er búið til: sjóðinn, færslutegundina, reitinn
   og gildið, og starfsmanninn þegar gildið á við einn einstakling.

   :::tip[Dæmi um fyrirmæli]
   „Búðu til uppkast að iðgjaldaskilagrein september 2026 fyrir innheimtuaðila 9100 úr launum. Fyrir sjóð 1005 og færslutegund L skaltu taka með viðbótarreitinn launatákn með gildinu 001 fyrir starfsmann E1. Ekki senda neitt.“
   :::

Notaðu hermi innheimtuaðila í prófunarappinu fyrir þetta dæmi. Þessir reitir, eins og aðrir hlutar nýju
útgáfunnar, hafa aðeins verið prófaðir gegn hermi innheimtuaðila.

**Uppkast úr launum.** Hvert gildi nefnir sjóð, færslutegund og reit, og má nefna einn starfsmann. Gildi
sem nefnir starfsmann er notað á línum þess starfsmanns. Gildi sem nefnir engan starfsmann er notað á
öðrum línum sama sjóðs og sömu færslutegundar. Þar sem bæði eru til er gildi starfsmannsins sent. Sami
sjóður, sama færslutegund, sami starfsmaður og sami reitur mega aðeins koma fyrir einu sinni. Ef uppkastið
er búið til aftur koma nýju gildin í stað hinna fyrri. Uppkast sem er opnað aftur heldur viðbótarreitunum
sem það hefur þegar.

Ef gildi passar við enga línu nefnir svarið þann lið og ekkert er búið til. Leiðréttu sjóðinn, færslutegundina
eða starfsmanninn, eða slepptu liðnum, og búðu til aftur. Ef liður hefur engan sjóð, enga færslutegund, engan
reit eða ekkert gildi nefnir svarið liðinn og ekkert er búið til. Svarið endurtekur ekki gildið, því það getur
verið persónuupplýsingar.

**Línur sem þú slærð inn sjálfur.** Settu viðbótarreitina á hverja línu. Gefðu listann hér að ofan aðeins
upp þegar uppkastið er búið til úr launum. Ef þú gefur þann lista upp ásamt línum sem þú slærð inn sjálfur
er ekkert búið til.

**Gildi sem þegar eru geymd á línunni.** Þegar sjóðurinn biður um þau sendir Bifröst gildin sem þegar eru
geymd á iðgjaldslínunni: sjódaga, starfshlutfall, launatöflu, launaflokk, launaundirflokk og viðbótarupphæð.
Tómu gildi er sleppt. Viðbótarupphæðin núll er aðeins send þegar þú gafst það núll upp. Gildi sem þú gefur
upp sem viðbótarreit er sent í stað þess sem er geymt. Viðbótarupphæð á línunni er ekki aukagreiðslan sem
innheimtuaðilinn biður þig síðar um að staðfesta.

**Hvað athugunin nefnir.** Þegar þú athugar eða sendir skilagrein í nýju útgáfunni les Bifröst reitina sem
sjóðurinn birtir, áður en eigin athugun innheimtuaðilans fer fram og áður en nokkuð er sent. Regla fyrir
fullan kóða færslutegundar er notuð fremur en regla fyrir eins stafs kóða hennar. Eins stafs reglan nær
yfir bæði hlut starfsmanns og hlut launagreiðanda.

Ef áskilinn reitur vantar, gildið er á röngu formi eða sjóðurinn leyfir ekki gildið, stöðvast athugunin.
Svarið nefnir línuna, stöðu hennar, starfsmanninn, sjóðinn og hlutinn, og reitinn. Það endurtekur ekki
gildið sem þú gafst upp. Þegar formið er rangt segir svarið hvað sjóðurinn krefst: tölu með punkti sem
tugabrotsmerki, dagsetningar á forminu ár-mánuður-dagur, til dæmis 2026-09-01, eða orðanna true eða false.
Þegar sjóðurinn leyfir aðeins tiltekin gildi telur svarið þau upp. Gefðu upp rétt gildi, búðu uppkastið til
aftur og athugaðu það aftur. Ekkert er sent fyrr en athugunin stenst.

Reitur sem þú gafst upp og sjóðurinn biður ekki um er ekki sendur. Svarið segir frá því og nefnir reitinn og
línurnar, aldrei gildið. Sá texti er upplýsingar, ekki villa.

Ef ekki er hægt að lesa lista reitanna stöðvast athugun og sending. Ekkert er sent og skilagreinin er ekki
send sem XML í staðinn. Athugaðu aftur þegar hægt er að lesa listann.

**Þegar skilagreinin fer sem XML.** Viðbótargildin eru ekki send og svarið segir frá því. Sá texti er
upplýsingar, ekki villa.

Gildin eru persónuupplýsingar. Þegar geymd skilagrein er lesin sjást þau aðeins hjá þeim sem hefur aðgang
að launum. Ef viðbótarreitir einnar línu eru lengri en línan rúmar er ekkert búið til og svarið nefnir mörkin.

### Lesa einstaklinga og samtölur {#read-people-and-totals}

Biddu aðstoðarmanninn að sýna uppkastið: einstaklingana, hvern sjóð og samtölur starfsmanns og
launagreiðanda, ásamt stöðu og næsta skrefi. Kennitölur einstaklinga í uppkastinu eru faldar nema þú
hafir aðgang að launum. Kennitölur í svari innheimtuaðilans eru geymdar faldar. Berðu
samtölurnar saman við **Launaseðilslínur** áður en haldið er áfram.

:::tip[Dæmi um fyrirmæli]
„Sýndu uppkastið að iðgjaldaskilagrein september 2026 fyrir innheimtuaðila 9100 með hverjum einstaklingi, hverjum sjóði og samtölum starfsmanns og launagreiðanda.“
:::

### Athuga uppkastið {#validate-the-draft}

Segðu aðstoðarmanninum að athuga uppkastið. Svarið sýnir hvort skilagreinin fer sem XML eða í nýju
útgáfunni í dag. Bifröst gerir alltaf sínar eigin athuganir og telur upp villurnar sem finnast, til dæmis
enga einstaklinga, sama einstakling tvisvar á sama sjóð, óþekktan sjóð og kennitölu eða nafn fyrirtækis sem
vantar.

Ef skilagreinin fer í nýju útgáfunni og innheimtuaðilinn býður upp á athugun er uppkastið einnig sent til
hans eingöngu til skoðunar; það er ekki sent sem skil. Ef hann býður ekki upp á athugun kemur það fram í
svarinu. Ef innheimtuaðilinn samþykkir ekki athugunina segir svarið frá því og engin skil eru gerð.

:::tip[Dæmi um fyrirmæli]
„Athugaðu uppkastið að iðgjaldaskilagrein september 2026 fyrir innheimtuaðila 9100 og teldu upp allar villur.“
:::

Athugun sem stenst, hjá Bifröst eða hjá innheimtuaðilanum, er ekki samþykki sendrar skilagreinar. Aðeins
svar innheimtuaðilans við sendri skilagrein segir til um hvort hún var samþykkt.

Launalína með stéttarfélags- eða sjóðskóða sem er ekki tala verður ekki send innheimtuaðila. Athugunin
tilgreinir launafærsluna, línuna og kóðann. Leiðréttu kóðann, reiknaðu mánuðinn aftur og búðu uppkastið
til á ný.

Í nýju útgáfunni nefnir athugunin einnig viðbótarreit sem sjóður biður um þegar reiturinn vantar eða er ógildur. Sjá
[Viðbótarreitir sem sjóður biður um](#extra-fields-a-fund-asks-for).

### Senda eitt uppkast {#submit-one-draft}

Þegar uppkastið er rétt skaltu segja aðstoðarmanninum að senda það eina uppkast. Bifröst athugar það aftur,
vistar færslunúmer þess og sendir það síðan. Ein beiðni sendir eina skilagrein.

:::tip[Dæmi um fyrirmæli]
„Sendu yfirfarna uppkastið að iðgjaldaskilagrein september 2026 til innheimtuaðila 9100 og sýndu svar innheimtuaðilans.“
:::

Svarið er eitt af þessu:

| Niðurstaða | Hvað á að gera |
| --- | --- |
| **Samþykkt** eða **samþykkt með athugasemdum** | Samþykkt með athugasemdum þýðir að innheimtuaðilinn samþykkti skilagreinina og sendi skilaboð, athugasemd við skilagreinina eða aukagreiðslu. Lestu það og geymdu tilvísun innheimtuaðilans. Sama skilagrein er aldrei send tvisvar: ef hún er send aftur kemur aðeins fram að hún hafi þegar verið send. |
| **Hafnað** | Höfnunin er varðveitt í ferlinum. Lagfærðu orsökina og búðu til nýtt uppkast. |
| **Óþekkt** | Tengingin rofnaði eða ekki var hægt að lesa svarið. Sjá hér á eftir. |

### Þegar niðurstaðan er óþekkt {#when-the-outcome-is-unknown}

Óþekkt niðurstaða þýðir að innheimtuaðilinn kann að hafa tekið við skilagreininni eða ekki. Bifröst sendir
hana aldrei aftur af sjálfu sér, og býr hvorki til né sendir nýja skilagrein fyrir þann innheimtuaðila og
mánuð á meðan niðurstaðan er óþekkt.

1. Spyrðu innheimtuaðilann fyrst hvort hann hafi tekið við skilagreininni.
2. Ef hann gerði það ekki skaltu segja aðstoðarmanninum að opna óþekktu skilagreinina aftur og tilgreina
   innheimtuaðila, mánuð og færslunúmer. Það er í fyrsta lagi hægt 15 mínútum eftir tilraunina, því kallið
   gæti enn verið í gangi fram að því. Til þess þarf sömu heimild og til að senda.

   :::tip[Dæmi um fyrirmæli]
   „Innheimtuaðili 9100 staðfesti að hann fékk ekki iðgjaldaskilagrein okkar fyrir september 2026. Opnaðu óþekktu skilagreinina með færslunúmeri W8A299-TX-0001 aftur sem nýtt uppkast.“
   :::

3. Athugaðu og sendu nýja uppkastið. Óþekkta tilraunin er varðveitt í ferlinum; henni er ekki eytt.
   Önnur opin uppköst fyrir þann innheimtuaðila og mánuð standa óbreytt og svarið telur þau upp.

### Samþykkt skil og leiðrétting launa {#accepted-returns-and-payroll-corrections}

Þegar innheimtuaðili hefur samþykkt skilagrein launa fyrir mánuð býr Bifröst ekki aftur til uppkast fyrir
þann innheimtuaðila og mánuð nema skilagreinin sé bakfærð. Bakfærsla skilagreinar breytir aldrei
launagögnum. Ef laun mánaðarins eru bakfærð eða leiðrétt eftir samþykki er leiðrétting ekki send
sjálfkrafa.

### Bakfæra samþykkta skilagrein {#reverse-an-accepted-return}

Þú getur bakfært eina samþykkta skilagrein í heild sem var send í nýju útgáfunni. Þú staðfestir fjöldann 1:
eina skilagrein, ekki fjölda einstaklinga eða lína í henni. Til þess þarf sömu heimild og til að senda.

:::tip[Dæmi um fyrirmæli]
„Bakfærðu alla samþykktu iðgjaldaskilagrein september 2026 hjá innheimtuaðila 9100. Ég staðfesti að þetta er 1 skilagrein.“
:::

Ekki er hægt að bakfæra skilagrein sem var send sem XML úr Bifröst. Ekkert er sent; hafðu samband við
innheimtuaðilann.

| Niðurstaða | Hvað á að gera |
| --- | --- |
| **Bakfærð** | Innheimtuaðilinn staðfesti bakfærsluna. Leiðréttu laun ef þarf og búðu mánuðinn síðan til aftur. |
| **Ekki heimilað**, **fannst ekki** eða **þegar bókuð eða bakfærð** | Skilagreinin er áfram samþykkt í Bifröst. Hafðu samband við innheimtuaðilann. |
| **Óþekkt** | Stoppaðu og spyrðu innheimtuaðilann hvort bakfærslan hafi farið í gegn. [Skráðu síðan svarið](#record-the-answer-after-an-unknown-reversal). |

#### Skrá svarið eftir óþekkta bakfærslu {#record-the-answer-after-an-unknown-reversal}

Eftir óþekkta bakfærslu reynir Bifröst ekki aftur og hvorki er hægt að bakfæra skilagreinina né búa mánuðinn til
á ný fyrr en þú hefur skráð svar innheimtuaðilans. Þú getur skráð svarið þegar minnst 15 mínútur eru liðnar frá
því að bakfærslan hófst.

:::tip[Dæmi um fyrirmæli]
„Innheimtuaðili 9100 staðfestir að iðgjaldaskilagrein september 2026 hafi verið bakfærð. Skráðu það svar fyrir
óþekktu bakfærsluna.“
:::

| Svar innheimtuaðilans | Hvað gerist |
| --- | --- |
| **Skilagreinin var bakfærð** | Skilagreinin verður bakfærð. Ekkert uppkast er búið til; búðu mánuðinn til aftur þegar það á við. |
| **Skilagreinin er enn samþykkt** | Skilagreinin verður aftur samþykkt og þú getur reynt bakfærsluna aftur. |

Skráðu aðeins það sem innheimtuaðilinn hefur staðfest. Ef þú skráir að skilagrein hafi verið bakfærð þegar svo var
ekki er hægt að senda sama mánuð tvisvar. Bifröst geymir hvert skráð svar með tíma og notanda. Skráning svars sendir
ekkert til innheimtuaðilans og breytir ekki launagögnum. Til þess þarf sömu heimild og til að senda.

Óþekkt sending er meðhöndluð á annan hátt; sjá [Þegar niðurstaðan er óþekkt](#when-the-outcome-is-unknown).

Athugun og bakfærsla í nýju útgáfunni hafa aðeins verið prófuð gegn hermi innheimtuaðila, ekki gegn
raunverulegum innheimtuaðila.

### Þegar sending er stöðvuð {#when-sending-is-stopped}

Athugun og sending stöðvast, og ekkert er sent, þegar skilagreinin ætti að fara sem XML en XML-þjónusta
innheimtuaðilans er óvirk eða án vistfangs. Svarið segir við hvern á að hafa samband.

- Ef innheimtuaðilinn hefur opnað nýju útgáfuna skaltu biðja hann um auðkenni og skrá þau með **Skrá auðkenni
  nýrrar útgáfu** á **Innheimtuaðilar**. Athugaðu uppkastið síðan aftur.
- Ef hann hefur ekki opnað hana, eða ef ekki er hægt að nota nýju útgáfuna hjá honum í dag, skaltu spyrja hann
  hvernig á að skila skilagreininni. Þú getur [flutt út skýrsluna](#export-an-uncovered-funds-report) og afhent
  hana með öðrum hætti.

Innheimtuaðili með óvirka XML-þjónustu getur samt tekið við skilagreinum í nýju útgáfunni þegar auðkenni hans eru
skráð. Ef auðkenni eru skráð en ekki er hægt að lesa stillingar innheimtuaðilans, eða þær vísa á annan
innheimtuaðila, stöðvast sendingin líka; Bifröst notar ekki XML í staðinn.

Sending stöðvast einnig þegar innheimtuaðilinn gefur upp önnur vistföng fyrir nýju útgáfuna en þau sem eru
samþykkt. Notandi með skrifréttindi á uppsetningu Íslands yfirfer þau þá og velur **Samþykkja vistföng nýrrar
útgáfu**.

Athugun og sending stöðvast einnig þegar ekki er hægt að lesa lista viðbótarreita sem sjóðirnir biðja um.
Ekkert er sent og skilagreinin er ekki send sem XML í staðinn. Sjá
[Viðbótarreitir sem sjóður biður um](#extra-fields-a-fund-asks-for).

Sending í nýju útgáfunni hefur aðeins verið prófuð gegn hermi innheimtuaðila, ekki gegn raunverulegum
innheimtuaðila.

### Lykilorð og aukagreiðslur {#passwords-and-extra-amounts}

Fyrir skilagreinar sem fara sem XML þarf geymt lykilorð aðeins hjá innheimtuaðila sem krefst auðkenningar á vefþjónustu sinni. Skráðu það á
**Innheimtuaðilar** áður en þú sendir; án þess er sendingunni hafnað og ekkert er sent. Aðrir
innheimtuaðilar þurfa ekkert lykilorð. Nýja útgáfan notar biðlaraauðkenni og biðlaraleyndarmál í stað lykilorðs. Lykilorð er aldrei hluti af beiðninni sjálfri. Notandanafn hjá
innheimtuaðila er kennitala fyrirtækisins nema þú tilgreinir annað.

Sumir innheimtuaðilar svara með aukagreiðslu sem þarf að staðfesta eða hafna. Bifröst býður staðfestingu
aðeins þegar þekkt staðfestingarslóð er til fyrir sendingarslóð innheimtuaðilans; annars skaltu hafa
samband við innheimtuaðilann.

:::tip[Dæmi um fyrirmæli]
„Sýndu aukagreiðsluna sem innheimtuaðili 9100 skilaði fyrir september 2026 og staðfestu hana.“
:::

Launabókun og greiðsla til lánardrottins eru aðskilin skref; sending skilagreinar kemur ekki í stað þeirra.

### Fyrri sending í einu skrefi {#earlier-one-step-sending}

Fyrri aðgerðin sem bjó til og sendi skilagrein í einu skrefi er úrelt. Hún sendir ekkert lengur og svarar
með leiðbeiningum um að búa til, lesa, athuga og senda í staðinn. Uppfærðu fyrirmæli aðstoðarmanna,
skriftur eða samþættingar sem notuðu hana.

Gerð færslubókar, bókun hennar og greiðsla til lánardrottins eru aðskilin skref; sending
skilagreinar kemur ekki í stað þeirra. Bókun launaseðils skrifar ekkert í bókhaldið.

## Athuga rafræn skil {#check-electronic-coverage}

Áður en dæmin hér að neðan eru notuð þarf aðstoðarmaðurinn að vita hvaða launaár er til skoðunar.
Septemberdæmin eiga við það ár; skiptu sýninúmerum stéttarfélags og innheimtuaðila út fyrir þín eigin.

Biddu aðstoðarmanninn að athuga hvaða stéttarfélög og sjóðir mánaðarins geta tekið við rafrænni
skilagrein. Niðurstaðan sýnir innheimtuaðila og greinir á milli óvirkrar vefþjónustu og sjóðs sem
vantar á lista þjónustunnar. Sjóður sem þegar hefur fengið skil með öðrum hætti er áfram sýnilegur,
en er ekki lengur merktur með ólokin skil. Athugunin sendir enga skilagrein. Hún skoðar aðeins XML-vefþjónustu innheimtuaðilans. Innheimtuaðili sem hún segir óvirkan
getur samt tekið við skilagreinum þegar **Sendingarleið** á **Innheimtuaðilar** er **Ný útgáfa**. Sjálfgefið sýnir hún aðeins sjóði sem voru notaðir í mánuðinum; biddu um alla sjóði til að sjá allan listann. Sjá [Fjöldi, sjóðir og prófað dæmi í launum](/iceland/usage/payroll-confirmations/#funds-used-in-the-month).

:::tip[Dæmi um fyrirmæli]
„Hvaða stéttarfélög og sjóðir sem eru notuð í september 2026 geta ekki tekið við rafrænni skilagrein?“
:::

## Flytja út skýrslu fyrir sjóð án rafrænna skila {#export-an-uncovered-funds-report}

Segðu aðstoðarmanninum ár, mánuð, innheimtuaðila og stéttarfélag eða sjóð og biddu um **CSV** eða
**PDF**. Gefðu einnig upp heiti sjóðs ef hann vantar á lista þjónustunnar. Skýrslan les geymdar
framlagsfærslur og sýnir starfsmannanúmer og nöfn, starfshlutföll, iðgjaldastofna, hluta starfsmanns
og launagreiðanda, launakóða og samtölur. Fyrirtæki, sjóður og tímabil koma einnig fram.
Kennitölur eru huldar nema notandinn hafi heimild til launabókunar.

:::tip[Dæmi um fyrirmæli]
„Búðu til skilagrein september 2026 fyrir stéttarfélag 9201 hjá innheimtuaðila 9100 sem PDF og CSV. Ekki senda hana.“
:::

Yfirfarðu skýrsluna og afhentu hana eftir þeirri leið sem samið hefur verið um við sjóðinn.
Útflutningur býr til skrá; hann sendir hana ekki og greiðir engum. Notaðu útflutninginn fyrir
sjóð sem getur ekki tekið við skilagreininni rafrænt, til dæmis þegar [sending er stöðvuð](#when-sending-is-stopped). Einnig má keyra iðgjaldaskýrsluna í Business Central.

## Skrá skil með öðrum hætti {#record-delivery-by-other-means}

Eftir afhendingu utan þjónustu innheimtuaðila skaltu biðja aðstoðarmanninn að merkja mánuð þessa
sjóðs sem skilað með öðrum hætti. Staðfestu valinn sjóð og mánuð. Útflutningur einn setur ekki þessa
stöðu og skil eins sjóðs merkja ekki aðra sjóði sama innheimtuaðila sem skilaða.

:::tip[Dæmi um fyrirmæli]
„Merktu skil stéttarfélags 9201 hjá innheimtuaðila 9100 fyrir september 2026 sem skilað með öðrum hætti. Ég hef afhent skýrsluna utan þjónustu innheimtuaðila.“
:::

Þessi staða læsir útreikningi, bókun og bakfærslu fyrir mánuð innheimtuaðilans. Hún uppfyllir einnig
skilaskoðun þessa sjóðs í [árslokaafstemmingu](/iceland/usage/payroll-year-end/#check-the-payroll-year).

## Opna aftur mánuð sem var skilað með öðrum hætti {#reopen-a-manually-reported-month}

Biddu aðstoðarmanninn að opna aftur mánuð valins sjóðs sem var skilað með öðrum hætti áður en laun
eru leiðrétt. Aðrir sjóðir halda eigin stöðu; annar lokaður sjóður getur enn hindrað leiðréttinguna.
Enduropnun í kerfinu afturkallar ekki skýrslu sem þegar var afhent. Semdu um leiðrétt skil við sjóðinn.

:::tip[Dæmi um fyrirmæli]
„Opnaðu aftur september 2026 fyrir stéttarfélag 9201 hjá innheimtuaðila 9100, mánuð sem var skilað með öðrum hætti, svo við getum leiðrétt laun.“
:::

## Greiða iðgjöld {#pay-the-contributions}

Við mælum með **lánardrottni** sem móttakanda staðgreiðslu, lífeyris og félagsgjalda þegar
aðstoðarmaðurinn [útbýr launafærslubókina](/iceland/usage/payroll/#make-the-journal). Opna stöðu hans má greiða með núverandi
[greiðsluferli Fjárstýringar](/iceland-treasury/payments-and-claims/). Einnig má nota fjárhagsreikning,
en þá myndast ekki opin skuld við lánardrottin. Útflutningur og skráning afhendingar eru aðskilin frá greiðslu.

Skoðunarheimild launa veitir aðgang að athugun rafrænna skila og útflutningi. Skilaheimild launa
veitir aðgang að skráningu skila með öðrum hætti og enduropnun. Sjá [Launaheimildir](/iceland/usage/payroll-access/).

Til að búa til, athuga, senda, bakfæra og opna aftur iðgjaldaskilagreinar þarf `BIFROST Collect ori`; sjá
[Heimildir](/iceland/#permissions).

## Staðgreiðslufærslur starfsmanna {#paye-employee-entries}

**Launaseðilslínur** sýna línur staðgreiðslunnar fyrir hvern starfsmann og tímabil: hvað er greitt,
skattstofn, frádrætti og upphæðirnar sem mynda skilin.

![Launaseðilslínur eins starfsmanns fyrir september 2026](/img/guides/is-is/iceland-skilagrein-paye-entries.png)

Í [launamánuðinum frá upphafi til enda](/iceland/usage/payroll-month/) er [staðgreiðsluskilagreinin](/iceland/payroll-withholding-return/) skref 10 og kemur á undan þessu; Skilagrein er skref 11.

Næst skaltu yfirfara [Launakostnað](/iceland/usage/payroll-cost/), sem er skref 12.
