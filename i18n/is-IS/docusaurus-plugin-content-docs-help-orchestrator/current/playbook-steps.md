---
id: playbook-steps
title: "Keðjuskref"
sidebar_label: "Keðjuskref"
sidebar_position: 23
---

Hlutinn **Skref** á spjaldinu [Bifröst keðja](/help/orchestrator/playbook-card/) er þar sem keðja er byggð upp: ein lína fyrir hvert skref, hvert skref kallar á Bifröst-aðgerð eða umbreytir gögnum staðbundið, í þeirri röð sem skrefin keyra. Skrefnúmer eru gefin um leið og línum er bætt við og hvert skref segir til um hvaða skref kemur næst, svo keðja getur greinst eftir niðurstöðu.

Skref sem ítra yfir fylki eru inndregin og óvirk skref eru daufari. Veldu skref til að sjá skilyrði þess í hlutanum [Skilyrði skrefa](/help/orchestrator/playbook-conditions/) og beiðni þess í upplýsingareitnum [Sniðmát beiðni](/help/orchestrator/playbook-step-template-fact-box/).

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Skrefnúmer** | Raðnúmer skrefsins. |
| **Síðasta keyrsla** | Niðurstaða skrefsins í síðustu keyrslu: ✓ lokið, ✗ mistókst, – sleppt, · ekki keyrt. Autt þegar keðjan hefur ekki keyrt. |
| **Lýsing** | Hvað skrefið gerir. |
| **Tegund skrefs** (Skilaboð eða Umbreyting) | **Skilaboð** kallar á Bifröst-aðgerð. **Umbreyting** undirbýr gögn staðbundið með hlutanum **Reitaumbreytingar** á spjaldinu. Ef **Umbreyting** er valin hreinsast **Skilaboðagerð**. |
| **Skilaboðagerð** | Aðgerðin sem skref af tegundinni **Skilaboð** keyrir. Aðgerðirnar sem eru uppsettar í Business Central eru taldar upp á síðunni **Bifröst-skilaboðagerðir**. |
| **Slóð fylkis til ítrunar** | JSON-slóð að fylki í svari fyrra skrefs. Skrefið keyrir þá einu sinni fyrir hvern hlut. Skildu eftir autt fyrir eitt kall. |
| **Upprunaskref ítrunar** | Fyrra skrefið sem inniheldur fylkið í svari sínu. |
| **Tegund skrefs** (Aðgerð eða Athugun) | **Aðgerð**: ósatt árangursskilyrði telst villa. **Athugun**: skilyrðið er einfaldlega svarið og fellir ekki keyrsluna. |
| **Slóðir samantektar** | Slóðir í svari sem afritast í keyrsluskýrslu þessa skrefs. Hafðu listann stuttan; hann fer í skýrsluna, ekki í síðari skref. |
| **Hámarksfjöldi** | Hæsti fjöldi sem skrefið má staðfesta sjálfkrafa út frá forskoðun. Settu jákvæða heiltölu þegar beiðnin er stillt til að staðfesta út frá forskoðun sinni; annars er reiturinn hafður auður. Sjá [Staðfesta út frá forskoðun](#confirm-from-a-preview). |
| **Undanskilja frá stöðu keyrslu** | Heldur skrefinu utan við stöðu keyrslu og skýrslu. Notist fyrir skýrsluskrefin sjálf. |
| **Næsta skref (árangur)** | Skrefið sem haldið er áfram í þegar skrefið tekst. `0` lýkur keðjunni. Óvirkt eða sleppt skref heldur líka áfram hingað. |
| **Næsta skref (misbrestur)** | Skrefið sem haldið er áfram í þegar skrefið mistekst. `0` lýkur keðjunni. |
| **Stöðva við villu hlutar** | Stöðvar keðjuna þegar einn hlutur í ítrun mistekst, í stað þess að halda áfram með hina hlutina. |
| **Bóka eftir skref** | Vistar skrefið strax þegar virkt (sjálfgefið). Slökktu aðeins til að hópa samhæf skref; sjá [Vista samhæf skref saman](#commit-after-step). |
| **Reyna þar til lokið** | Reynir skrefið aftur þar til **Lokið**-skilyrði þess eru sönn. Sjá [Reyna aftur þar til lokið er](#try-again-until-done). |
| **Reyna á (mínútna) fresti** | Fjöldi mínútna milli tilrauna, frá 1 upp í 1440. |
| **Hámarksfjöldi tilrauna** | Mesti fjöldi tilrauna, frá 2 upp í 1000. Fyrsta keyrsla skrefsins er tilraun 1. |
| **Óvirkt** | Keðjan sleppir skrefinu án þess að keyra það. |

Skref af tegundinni **Umbreyting** getur ekki notað síðuskiptingu.

## Algeng verk {#common-tasks}

- **Bæta við aðgerðarskrefi:** skráðu nýja línu með **Tegund skrefs** stillta á **Skilaboð**, veldu aðgerðina í **Skilaboðagerð** og skrifaðu beiðni hennar í upplýsingareitinn **Sniðmát beiðni**.
- **Undirbúa gögn fyrir síðara skref:** veldu **Umbreyting** í **Tegund skrefs**, breyttu inntaki skrefsins í upplýsingareitnum **Sniðmát beiðni** og bættu við vörpunum í [Reitaumbreytingar](/help/orchestrator/playbook-card/#transform-fields).
- **Greina eftir niðurstöðu:** settu ólík skref í **Næsta skref (árangur)** og **Næsta skref (misbrestur)**, og bættu við árangursskilyrðum ef svar aðgerðarinnar, ekki aðeins það að henni ljúki, á að ráða leiðinni.
- **Vinna úr lista:** láttu **Upprunaskref ítrunar** og **Slóð fylkis til ítrunar** vísa á fylkið sem fyrra skref skilaði.
- **Prófa breytingu:** veldu **Keyra núna** á spjaldinu og skoðaðu dálkinn **Síðasta keyrsla**.

## Reyna aftur þar til lokið er {#try-again-until-done}

Sum svör taka tíma. Rafrænn reikningur er afhentur mínútum eða klukkustundum eftir sendingu og bankabunki
er unninn síðar. Skref getur spurt aftur með jöfnu millibili þar til svarið segir að verkinu sé lokið.

1. Sendu í einu skrefi og spurðu um stöðuna í því næsta. Aðeins stöðuskrefið er reynt aftur, svo ekkert er
   sent tvisvar.
2. Kveiktu á **Reyna þar til lokið** á stöðuskrefinu og fylltu út **Reyna á (mínútna) fresti** og
   **Hámarksfjöldi tilrauna**. Tilraunirnar geta samtals náð yfir mest 7 daga.
3. Bættu við [skilyrði](/help/orchestrator/playbook-conditions/) af gerðinni **Lokið** sem les svarið, til
   dæmis að afhendingarstaðan sé _delivered_.
4. Veldu **Sannreyna** á spjaldinu.

Milli tilrauna hefur keyrslan stöðuna _Bíður_ og verkröðin heldur henni áfram. Fyrri skref keyra ekki aftur.
Þegar Lokið-skilyrðin eru sönn heldur keðjan áfram. Ef skrefið mistekst eða tilraunirnar klárast fer skrefið
sína misbrestsleið.

Aðeins skref sem óhætt er að endurtaka getur beðið: skref sem les, eða skref með aðgerð sem er skráð
endurtakanleg. Skref sem endurtekur sig yfir fylki getur það ekki. Ef keðjunni er breytt meðan keyrsla bíður
mistekst sú keyrsla, svo breyttu keðju þegar engin keyrsla bíður.

Til að stöðva keyrslu sem bíður skaltu nota **Stöðva keyrslu sem bíður** í
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/).

## Staðfesta út frá forskoðun {#confirm-from-a-preview}

Skref getur staðfest aðgerð sjálfkrafa út frá fjöldanum í forskoðun hennar. Þannig getur tímasett keðja
haldið áfram innan marka sem þú hefur valið, án þess að bíða eftir að einhver staðfesti hverja keyrslu.

1. Láttu aðstoðarmanninn stilla beiðni skrefsins (tegund **Skilaboð**) þannig að hún staðfesti út frá
   forskoðun sinni. **Hámarksfjöldi** einn og sér kveikir ekki á þessari hegðun. Aðstoðarmaðurinn getur
   lesið kröfur uppsettu aðgerðarinnar í lifandi hjálp Bifröst.
2. Settu í **Hámarksfjöldi** það mesta sem skrefið má staðfesta sjálft. Gildið verður að vera jákvæð heiltala.
3. Keyrðu keðjuna. Þegar aðgerðin biður um staðfestingu les skrefið fjöldann í forskoðuninni. Ef
   fjöldinn er jafn eða lægri en **Hámarksfjöldi** staðfestir skrefið nákvæmlega þann fjölda. Ef hann er
   yfir mörkunum, eða forskoðunin gefur engan nothæfan fjölda, mistekst skrefið án þess að staðfesta
   aðgerðina. Ef **Hámarksfjöldi** vantar keyrir skref sem er stillt á þennan hátt heldur ekki.
4. Opnaðu [Atburðaskrá keðjuskrefa](/help/orchestrator/playbook-step-logs/) og lestu **Staðfesting** til að
   sjá fjöldann í forskoðuninni, fjöldann sem var notaður til að staðfesta, eða ástæðuna fyrir því að
   staðfestingu var hafnað.

Dæmi: með **Hámarksfjöldi** stilltan á **10** er forskoðun með **8** staðfest sem **8**, forskoðun með
**10** staðfest sem **10** og forskoðun með **11** hafnað. Yfirfarðu valda vinnu og athugasemdina
áður en þú breytir mörkunum eða reynir aftur. Í skrefi sem er endurtekið gilda mörkin um hverja keyrslu
skrefsins, ekki um samtölu allra hluta.

## Biðja mállíkan um úrskurð {#ask-a-language-model-for-a-verdict}

Þegar ekki er hægt að skrifa reglu sem síu („er þessi viðskiptamaður rétt uppsettur?“) getur **Athugun** beðið mállíkan um úrskurð (stenst, stenst ekki eða óvíst) og látið líkanið fletta upp gögnum. Líkanið les eingöngu og getur ekki breytt gögnum. Hvað uppflettingin getur og getur ekki er lýst undir [Bifröst mállíkön](/language-models/).

- **Gerð skrefsins:** **Athugun** sem endurtekur sig fyrir hverja færslu fyrra skrefs, þar sem **Upprunaskref ítrunar** og **Slóð fylkis til ítrunar** vísa á færslur þess skrefs. Árangursskilyrðin eru að svarið barst, að svarið passaði við umbeðið form og að úrskurðurinn sé „stenst“.
- **Hvað hver niðurstaða þýðir:** „stenst“ þýðir að hluturinn tókst. „Stenst ekki“ eða „óvíst“ þýðir að hluturinn er athugaður og þarfnast athygli: athugunin svaraði nei og keyrslan mistekst ekki. Ef líkanið gat ekki keyrt er hluturinn villa og telst misbrestur keyrslunnar.
- **Geymdu niðurstöðurnar:** notaðu **Niðurstöðuskráningarslóðir** til að geyma úrskurðinn og athugasemdirnar, og ástæðu þess að keyrsla stöðvaðist, fyrir hvern hlut.
- **Skýrðu frá fjölda:** taktu fjölda hluta eftir niðurstöðu úr talningu skrefsins í skýrslu keyrslunnar. **Slóðir samantektar** á endurteknu skrefi geyma aðeins síðasta hlutinn.
- **Hugaðu að kostnaði:** hver hlutur er ein keyrsla líkans og hver uppflettun sem hún gerir er talin skilaboð (sjá [Notkun og reikningsfærsla](/licensing/usage-and-billing/)). Kostnaðurinn vex með fjölda færslna sem fyrra skrefið les, svo takmarkaðu það sem það les.
- **Keyrðu án tímamarka:** keyrsla sem er ræst með **Keyra núna**, samkvæmt tímaáætlun eða með því að setja hana í biðröð hefur engin tímamörk biðlara. Aðstoðarmaður eða kerfi sem ræsir keðju og bíður eftir svari getur farið yfir tímamörk fyrst; fyrir langar keyrslur ætti það að setja keðjuna í biðröð í stað þess að bíða.
- **Öruggt að tímasetja:** úrskurðarkeðja skrifar ekkert og er því óhætt að tímasetja hana þegar þú hefur prófað hana. Keðja sem bregst við úrskurðinum bætir við eigin skrifskrefi, sem þú stýrir sérstaklega.
- **Fyrir aðstoðarmann:** aðstoðarmaður sem er tengdur Bifröst les uppsettar aðgerðir og dæmi þeirra í beinni með `list_domains`, `describe_domains` og `describe_message_type`.

## Vista samhæf skref saman {#commit-after-step}

**Bóka eftir skref** er sjálfgefið virkt: hvert skref vistar breytingar sínar áður en næsta skref keyrir. Slökktu aðeins þegar samfelld samhæf **Skeyti**-skref þurfa að takast saman fyrir hvern hlut. Síðasta skref hópsins hefur stillinguna virka. Ef skref eða árangursskilyrði þess bregst eru breytingar hópsins fyrir þann hlut afturkallaðar; fyrri skref eru skráð sem afturkölluð og síðari skref sem ókeyrð. Aðrir hlutir fylgja stilltri villumeðhöndlun.

Ekki má hópa bókunaraðgerðir, aðgerðir sem vista sjálfar eða aðgerðir án skilgreindra áhrifa. Skref hópsins þurfa sömu ítrun og mega ekki vera innan síðuskipts hluta. Skref þar sem **Bóka eftir skref** er óvirkt þurfa að hafa báða næsta-skrefs reiti núll; síðasta skrefið ákveður leiðir hópsins við árangur og mistök. Síðasta virka skrefið verður að vista. Veldu **Sannreyna** fyrir keyrslu og leystu úr ábendingum.

## Eyða óvirkum skrefum {#delete-disabled-steps}

Veldu **Eyða óvirkum skrefum** í **Skref** og yfirfarðu fjölda og skrefanúmer áður en þú staðfestir. Skilyrðum og umbreytingum þessara skrefa er eytt; keyrslusagan helst. Aðgerðin tengir gildar leiðir aftur en hafnar lykkjum og tilvísunum í niðurstöður sem yrðu fjarlægðar. Lagaðu þær tilvísanir og sannreyndu keðjuna áður en þú reynir aftur.

![Staðfesting sýnir óvirka skrefið sem á að eyða](/img/guides/is-is/orchestrator-delete-disabled-release.png)
