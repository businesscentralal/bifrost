---
id: playbooks
title: "Bifröst keðjur"
sidebar_label: "Bifröst keðjur"
sidebar_position: 9
---

Opnaðu **Bifröst > Uppsetning > Uppsetning Bifröst stjórnanda** til að stilla stjórnandann (hnappurinn **Uppsetning** í valmyndastikunni, eða **Tengt > Uppsetning > Annað**). Aðgerðin er á eftir **Uppsetning Bifröst** og **Keðjuatburðir** koma þar á eftir. **Bifröst keðjur** eru í valmyndastikunni, við hliðina á **Mælaborð**. **Keyrsluskrá keðju** er hjá **Annál beiðna**: báðar skrárnar eru undir **Ferill** í valmyndastikunni. **Töflugögn** og **Töfluafritun - vörpun** eru í hópnum **Verkfæri** á síðunni **Bifröst**, við hliðina á **Finna forrit**; notaðu hnappinn **Verkfæri** í valmyndastikunni. **Minni fyrirtækis**, **Notandaminni**, **Þýðingar Bifröst** og **Samþætting Bifröst** eru undir **Fletta**. **Vinnublað töflugagna** er falið á síðunni Bifröst því **Töflugögn** koma í þess stað. Ef þú þarft vinnublaðið skaltu opna **Bifröst keðjur** og síðan **Tengt > Verkfæri > Vinnublað töflugagna**. **Uppsetning Bifröst > Forrit** heldur uppsetningaraðgerðinni.

**Keðja** er fast ferli sem Bifröst stjórnandi keyrir skref fyrir skref. Hvert skref kallar annaðhvort á
Bifröst-aðgerð í Business Central eða umbreytir gögnum á staðnum. Niðurstaða skrefs getur fyllt út inntak síðara skrefs,
og skref getur verið endurtekið fyrir hvert stak í fylki eða ráðið hvaða skref keyrir næst. Keðja getur keyrt þegar þú velur **Keyra
núna**, eftir tímaáætlun, þegar aðstoðarmaður eða annað kerfi biður um það, eða þegar [atburður](#playbook-events) verður.

**Bifröst keðjur** sýnir keðjur fyrirtækisins ásamt niðurstöðu síðustu keyrslu þeirra. Listinn finnst í leitinni
og er opnaður af [síðunni **Bifröst**](/help/foundation/bifrost/) og af
[Uppsetning Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/). Veldu **Nýtt**, eða opnaðu
línu, til að vinna á spjaldinu [Bifröst keðja](/help/orchestrator/playbook-card/).

Til að undirbúa gögn í skrefi af gerðinni **Umbreyting** bætir þú við vörpunum í [Reitaumbreytingum](/help/orchestrator/playbook-card/#transform-fields). Dæmi eru í leiðbeiningunum [Umbreyta gögnum í keðju](/orchestrator/usage/transform-data/).

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Einstæður kóði keðjunnar. |
| **Lýsing** | Hvað keðjan gerir. |
| **Staða síðustu keyrslu** | Staða þeirrar keyrslu sem byrjaði síðast. |
| **Síðast keyrt** | Hvenær þeirri keyrslu lauk, eða hvenær hún byrjaði ef hún er enn í gangi. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Keyrsluskrá** | Opnar [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/) síaða á valda keðju. |
| **Keðjuatburðir** | Opnar [Keðjuatburðir Bifrastar](/help/orchestrator/playbooks/#playbook-events), atburðina sem ræsa keðju. Birtist notendum sem hafa heimild til að opna síðuna. |

Afritunaráætlun hefur verið aflögð. Leiðsögn í hana og myndun keðju hafa verið fjarlægðar; eldri gögn haldast og gömlu aðgerðirnar gera ekkert. Notaðu [töfluvörpun fyrir yfirtöku eldri gagna](/orchestrator/usage/table-data/#take-over-legacy-data).

## Keðjuatburðir {#playbook-events}

Veldu **Keðjuatburðir** á **Bifröst keðjur** til að opna **Keðjuatburðir Bifrastar**; síðan finnst ekki í leitinni. Lína á henni ræsir keðju þegar atburður verður: skjal er bókað, gefið út eða sent, samþykktar er óskað, færsla breytist eða vefkrókur berst. Leiðbeiningarnar [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/) telja atburðina upp og sýna dæmi.

### Uppsetning línu {#set-up-a-line}

- **Setja upp atburð** opnar leiðbeiningar sem búa línurnar til skref fyrir skref. Fyrir sent skjal spyrja þær líka um skjölin og forstillingu skjalasendingar og geta búið til nýja forstillingu. Sjá [Með leiðbeiningunum Setja upp atburð](/orchestrator/usage/playbook-events/#set-up-event).
- Veldu atburðinn, keðjuna, töfluafmörkun ef við á, færibreytur, hvort keyrt sé í bakgrunni eða strax og töf í sekúndum.
- Línan er yfirfarin þegar kveikt er á henni: forrit atburðarins er uppsett, keðjan er til og afmörkun og færibreytur eru gildar. Slökkt er á línu sem er breytt.
- Afmörkunin er metin út frá gildunum á þeirri stundu sem atburðurinn verður. Ekki er hægt að nota reiknaða reiti.
- Færibreyta er texti, tala, satt/ósatt eða gildi úr atburðinum. Heiti á borð við `order.no` býr til hreiðrað gildi. Tilvísun án gildis skilar null. Ekki skrá leyndarmál.
- **Senda aðeins færibreyturnar** gerir færibreyturnar að allri beiðninni.

### Hvað gerist {#what-happens}

- Lína sem keyrir í bakgrunni stöðvar aldrei bókun. Ef slík lína getur ekki ræst keðjuna sína vegna villu í línunni, keðju sem vantar eða heimilda sem vantar er það skráð í fjarmælingu sem berst Origo og aðrar línur halda áfram. Eina undantekningin er villa í gagnagrunni þegar verið er að vista bakgrunnsverkið eða beiðni þess.
- Ef breytingar bókunarinnar eru afturkallaðar er engin bakgrunnskeyrsla ræst.
- Lína sem keyrir strax getur stöðvað aðgerð notandans með villu:
  - Þegar keðjan endar á skrefinu **Stöðva með villu** fær notandinn alltaf textann sem þú skrifaðir í skrefið.
  - Þegar keðjan getur ekki gefið svar ræður **Ef athugun er ekki möguleg**. **Stöðva** (sjálfgefið) sýnir villu með línunni og ástæðunni. **Halda áfram** sýnir tilkynningu og notandinn heldur áfram. Dæmi eru skref sem mistekst, heimild sem vantar og keðja sem vantar eða er ekki með neitt virkt skref.
  - Þegar notandinn á óvistaða breytingu getur keðjan ekki keyrt strax. **Stöðva** stöðvar notandann og **Halda áfram** setur keyrsluna í biðröð í bakgrunni.
  - Ef fleiri en ein lína stöðva fær notandinn eina villu með öllum textunum og engin bakgrunnskeyrsla fer í biðröð.
- Stöðvun getur ekki afturkallað það sem gerðist á undan atburðinum. Bókað skjal er áfram bókað, skjal sem þegar var sent er áfram sent og sendandi vefkróks fær villu og gæti sent aftur.
- Keyrslan og skrefaskrá hennar geymast eftir villuna, svo hægt er að sjá ástæðuna síðar. **Slökkva á öllum atburðum** leyfir notendum að halda aftur áfram.
- Ekki er hægt að kveikja á línu sem keyrir strax ef keðjan er ekki með neitt virkt skref eða er með skref sem reynir aftur síðar.
- Bakgrunnskeyrsla er gerð sem notandinn sem olli atburðinum. Endurræst verk keyrir sem notandinn sem endurræsir það. Beiðnin er sú sama og geymir nafn fyrsta notandans.
- Endurræsing keyrir alla keðjuna aftur frá fyrsta skrefi. Fyrri skref gætu þegar hafa vistað breytingar og endurræsing getur gert þær breytingar í annað sinn. Athugaðu hvað var vistað áður en þú endurræsir verkið.
- Misheppnuð keyrsla skilur vinnsluraðafærsluna eftir með stöðuna Villa. Sé færslunni eytt er beiðninni eytt.
- Keðja er ekki ræst aftur af eigin atburðakeðju og atburðakeðja er mest 5 liðir.
- Slökkt er á línu þegar hún hefur ræst um 1000 keyrslur á klukkustund. Þetta á ekki við línu sem keyrir strax með **Stöðva**. Atburðir sem falla ekki að afmörkuninni eru ekki taldir.
- Eftir afritun fyrirtækis eða umhverfis er slökkt á öllum línum og afrituð verk keyra ekkert.

### Athuga skjal fyrir útgáfu eða bókun {#check-a-document-before-release-or-posting}

Fjórir atburðir athuga sölu- eða innkaupaskjal og geta stöðvað notandann áður en nokkuð gerist í skjalinu: **Söluskjal: fyrir útgáfu**, **Söluskjal: fyrir bókun**, **Innkaupaskjal: fyrir útgáfu** og **Innkaupaskjal: fyrir bókun**. Þegar keðjan endar á skrefinu **Stöðva með villu** er skjalið óbreytt: ekki gefið út, ekki bókað og ekkert númer er notað.

- Einn atburður nær yfir allar tegundir skjala. Veldu tegundirnar með töfluafmörkuninni, til dæmis `WHERE(Document Type=CONST(Invoice))`.
- Athugunin keyrir alltaf strax. Ef notandinn á óvistaða breytingu getur keðjan ekki svarað og **Ef athugun er ekki möguleg** ræður. Ekkert fer í biðröð.
- Keðjan, og allar keðjur sem hún ræsir, mega aðeins vera með skref sem lesa. Leyfilegt er að spyrja mállíkan. Ekki er hægt að kveikja á línu með annarri keðju og þetta er athugað aftur í hverri keyrslu.
- Keðjan fær tegund og númer skjalsins, númer viðskiptamanns eða lánardrottins og bókunardagsetningu, dagsetningu skjals og gjalddaga. Dagsetning sem er ekki fyllt út berst sem tómur texti.
- Bókun á skjali sem er enn opið ræsir aðeins atburðinn **fyrir bókun**. Forskoðun bókunar ræsir engan atburð.
- Bókun í bakgrunni gefur opið skjal fyrst út og ræsir þá atburðinn **fyrir útgáfu** og síðan **fyrir bókun** þegar verkið keyrir. Ef verkið er stöðvað er skjalið áfram útgefið.

Engin athugun er gerð í tveimur tilvikum:

- **Samþykktarverkflæði gefur skjalið út.** Atburðurinn **fyrir bókun** athugar það samt, svo notaðu hann ef fyrirtækið notar samþykktir. Innkaupapöntun sem er samþykkt og send lánardrottni er ekki athuguð áður en hún er send.
- **Business Central býr skjalið til þegar bókaður reikningur eða kreditreikningur er afturkallaður eða leiðréttur.** Kreditreikningur sem notandi býr til er athugaður.

#### Dæmi: gjalddagi verður að vera virkur dagur {#example-the-due-date-must-be-a-working-day}

Dæmið þarf Bifröst Ísland, sem þekkir íslenska frídaga. Stofnaðu línu með atburðinum **Söluskjal: fyrir bókun**, töfluafmörkuninni `WHERE(Document Type=CONST(Invoice))` og **Ef athugun er ekki möguleg** stillt á **Stöðva**. Keðjan er með þrjú skref:

1. Skrefið **Stöðva með villu** sem keyrir aðeins þegar gjalddaginn er tómur. Textinn segir að gjalddaga vanti og á hvaða reikning.
2. Skref sem spyr Bifröst Ísland hvort gjalddaginn sé virkur dagur. Ef svo er lýkur keðjunni og reikningurinn er bókaður.
3. Skrefið **Stöðva með villu** sem keyrir þegar svo er ekki. Textinn nefnir dagsetninguna og reikninginn og biður notandann að velja aðra dagsetningu.

Hjálpin sem fylgir uppsettu Bifröst Orchestrator er með nákvæmar stillingar fyrir hvert skref.

Notaðu fastar athuganir eins og þessa þar sem regla getur svarað. Notaðu mállíkan aðeins þegar meta þarf eitthvað, til dæmis hvort lýsing sé skiljanleg, því notandinn bíður eftir svarinu.

### Heimildir {#permissions}

- Heimildasamstæðan **BIFROST EventAdm ori** setur upp atburði.
- **BIFROST EventUse ori** er valfrjáls. Hún veitir réttindin sem Business Central þarf til að setja bakgrunnsverk í biðröð. Notandi án þeirra veldur atburðum sem ræsa enga bakgrunnskeyrslu og er ekki stöðvaður.
- Hvorug samstæðan veitir réttindi til að keyra keðjur eða að því sem keðja gerir.
