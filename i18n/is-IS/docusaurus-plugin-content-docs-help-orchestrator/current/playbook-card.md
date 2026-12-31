---
id: playbook-card
title: "Bifröst keðja"
sidebar_label: "Bifröst keðja"
sidebar_position: 6
---

Á spjaldinu **Bifröst keðja** skilgreinir þú keðju: fast ferli í skrefum sem kalla á
Bifröst-aðgerðir í Business Central eða umbreyta gögnum á staðnum, þar sem niðurstaða eins skrefs getur nært það næsta. Á spjaldinu setur þú skrefin,
skilyrðin sem stýra þeim og greina leiðir, og beiðnina sem fyrsta skrefið fær, keyrir keðjuna og
tímasetur hana. Spjaldið sýnir líka hvernig hverju skrefi gekk í síðustu keyrslu.

Opnaðu spjaldið af listanum [Bifröst keðjur](/help/orchestrator/playbooks/).

## Almennt {#general}

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Einstæður kóði keðjunnar. |
| **Lýsing** | Hvað keðjan gerir. |

## Skref {#steps}

Hlutinn **Skref** sýnir skrefin í þeirri röð sem þau keyra. Veldu **Skilaboð** í **Gerð skrefs** til að kalla á
aðgerð (dálkurinn **Skilaboðagerð**) eða **Umbreyting** til að undirbúa gögn á staðnum. Fyrir hvert skref velur þú hvort það endurtaki sig fyrir hvert stak í fylki úr fyrra skrefi,
hvort það sé athugun eða aðgerð, og hvaða skref tekur við eftir árangur og eftir misbrest. Skref sem
endurtaka sig yfir fylki eru inndregin og óvirk skref eru dempuð. Dálkurinn **Síðasta keyrsla** sýnir
hvernig hverju skrefi gekk í síðustu keyrslu: ✓ lokið, ✗ mistókst, – sleppt, · ekki keyrt.

Sjá [Keðjuskref](/help/orchestrator/playbook-steps/) um alla dálka.

## Skilyrði skrefa {#step-conditions}

Hlutinn **Skilyrði skrefa** sýnir skilyrði þess skrefs sem er valið í **Skref**. Skilyrði af gerðinni
**Upphaf** ræður hvort skrefið keyrir, **Árangur** velur næsta skref og **Villa** merkir keyrsluna sem
misheppnaða án þess að breyta leiðinni. Öll skilyrði í hópi verða að vera sönn; nóg er að einn hópur sé
sannur.

Sjá [Skilyrði skrefa](/help/orchestrator/playbook-conditions/) um alla dálka.

## Reitaumbreytingar {#transform-fields}

**Reitaumbreytingar** sýna varpanir skrefsins sem er valið í **Skref**. Notaðu þær með skrefi af gerðinni
**Umbreyting** til að undirbúa gögn fyrir síðara skref. Hver vörpun setur gildi á markslóð í nýjum JSON-hlut.
Hún breytir gögnum keðjunnar en ekki færslum í Business Central.

| Reitur | Lýsing |
| --- | --- |
| **Markslóð** | Hvert gildið fer í niðurstöðunni. Notaðu punkta á milli hluta og eina markslóð fyrir hverja vörpun. |
| **Upprunaslóð** | Hvaðan gildið er lesið í inntaki skrefsins, eða **@-slóð** á gildi sem keyrslan hefur þegar safnað. Þarf ekki fyrir **Fasti**. |
| **Aðgerð** | Hvað er gert við gildið. Sjá [Aðgerðir í vörpunum](#operations). |
| **Viðfang 1** | Fer eftir aðgerðinni: textinn, seinna gildið, nákvæmnin, eigindið sem á að leggja saman, varagildið, seinni listinn, sniðið, dagsetningarreglan, seinni dagsetningin, upphafsstaðan, mynstrið, listinn sem leitað er í, eigindið sem er lesið, slóðirnar sem eru alltaf listar, heiti ystu einingarinnar eða slóðin á XSLT-skjal. |
| **Viðfang 2** | Fer eftir aðgerðinni: nýi textinn, stefna námundunar, nákvæmni í **Deila**, þriðji listinn, menningarheitið, lengdin, hópur eða hópar í mynstri, eigindið sem borið er saman eða `RemovePrefixes`. |
| **Viðfang 3** | Notað í þremur aðgerðum: stefna námundunar í **Deila**, eigindið sem **Fletta upp** skilar og `KeepDuplicates` í **Sækja allt með reglulegri segð**. |

Til að nota niðurstöðu fyrri vörpunar í sama skrefi skaltu lesa `@_row.` og síðan markslóð hennar.

Bættu við að minnsta kosti einni vörpun. Breyttu inntaki skrefsins í [Ritli keðjusniðmáts](/help/orchestrator/playbook-template-editor/)
og notaðu síðan niðurstöðuna í síðara skrefi eins og svar aðgerðar.

### Aðgerðir í vörpunum {#operations}

| Aðgerð | Hvað hún gerir | Viðfang 1 | Viðfang 2 |
| --- | --- | --- | --- |
| **Afrita** | Heldur gildinu og tegund þess. | | |
| **Fasti** | Skrifar **Viðfang 1** sem texta. | Textinn. | |
| **Skipta um formerki** | Snýr formerki tölu. Texti sem er ekki tala helst óbreyttur. | | |
| **Skipta út texta** | Skiptir út öllum texta sem passar. Há- og lágstafir verða að passa. | Textinn sem leitað er að. Hann má ekki vera auður. | Nýi textinn. |
| **Þátta JSON** | Breytir texta sem inniheldur JSON, til dæmis svari mállíkans, í hlut eða lista sem síðara skref getur notað. Texti sem er ekki JSON-hlutur eða -listi stöðvar skrefið. | | |
| **Leggja við**, **Draga frá**, **Margfalda** | Reiknar með upprunatölunni og seinna gildi. | Seinna gildið: tala á borð við `0.5`, slóð í inntakinu eða **@-slóð**. | |
| **Deila** | Deilir seinna gildinu í upprunatöluna og námundar niðurstöðuna einu sinni. Ef deilt er með núlli stöðvast röðin. | Seinna gildið, eins og í **Leggja við**. | Nákvæmnin, stærri en núll, til dæmis `0.00001`. Hana verður að tilgreina. |
| **Lægra gildi**, **Hærra gildi** | Skilar lægri eða hærri tölunni af tveimur. | Seinna gildið, eins og í **Leggja við**. | |
| **Tölugildi** | Skilar tölunni án formerkis. | | |
| **Námunda** | Námundar töluna. | Nákvæmnin, stærri en núll, til dæmis `0.01`. | `=` að næsta gildi (þegar autt), `>` upp eða `<` niður. |
| **Summa** | Leggur saman eitt eigindi allra færslna í lista. Tómur listi gefur 0. | Eigindið sem á að leggja saman. | |
| **Telja** | Telur færslurnar í lista. Tómur listi gefur 0. | | |
| **Sjálfgefið gildi** | Notar varagildi þegar upprunann vantar eða hann er null eða auður texti. | Varagildið: texti, eða **@-slóð**, sem heldur tegund sinni. | |
| **Sameina lista** | Sameinar tvo eða þrjá lista í þeirri röð sem þeir eru gefnir. Tvítekningar haldast. | Seinni listinn. | Þriðji listinn, ef hann er til. |
| **Reikna dagsetningu** | Færir dagsetningu. Niðurstaðan er dagsetning. | Dagsetningarregla á borð við `-7D` eða `CM+10D`, eða **@-slóð** á hana. | |
| **Dagar á milli** | Telur almanaksdaga frá upprunadagsetningunni að seinni dagsetningu. Talan er neikvæð þegar seinni dagsetningin er fyrr. | Seinni dagsetningin: dagsetning á borð við `2026-12-23`, slóð í inntakinu eða **@-slóð**. | |
| **Snyrta** | Fjarlægir bil fremst og aftast, einnig dálkmerki, línuskil og föst bil. | | |
| **Hástafir**, **Lágstafir** | Skrifar textann með hástöfum eða lágstöfum, óháð tungumáli notandans. | | |
| **Hlutstrengur** | Klippir hluta úr textanum. Upphaf aftan við endann gefur auðan texta. | Upphafsstaðan, talin frá 1. | Lengdin. Autt merkir það sem eftir er af textanum. |
| **Skipta út með reglulegri segð** | Skiptir út öllu sem passar við mynstur. Ef ekkert passar er textinn óbreyttur. | Mynstrið. | Nýi textinn, sem getur notað `$1` eða `${name}`. Autt fjarlægir það sem passar. |
| **Sækja með reglulegri segð** | Skilar því fyrsta sem passar við mynstur, eða einum hópi þess. Ef ekkert passar stöðvast röðin, sjá hér að neðan. | Mynstrið. | Númer eða heiti hóps. Autt merkir alla samsvörunina. |
| **Sækja allt með reglulegri segð** | Skilar öllu sem passar við mynstur sem lista, í röð textans og hverju gildi einu sinni. Hvert stak er hlutur með eigindið `value`. `KeepDuplicates` í **Viðfang 3** heldur endurteknum gildum. Ef ekkert passar er listinn tómur. | Mynstrið. | Númer eða heiti hópa, aðskilin með kommum. Textar þeirra eru skeyttir saman í eitt gildi. Autt merkir alla samsvörunina. |
| **Samsvarar reglulegri segð** | Segir hvort mynstur passar við textann, sem satt eða ósatt. | Mynstrið. | |
| **Fletta upp** | Finnur gildið í lista úr fyrra skrefi og skilar einu eigindi færslunnar sem passar. **Viðfang 3** tilgreinir eigindið sem er skilað. Sjá [Sækja gildi úr annarri töflu](#look-up-values-from-another-table). | Listinn sem leitað er í, til dæmis `@30.units`. | Eigindið sem borið er saman. |
| **Afmörkunartexti** | Breytir einu eigindi allra færslna í lista í Business Central-afmörkun sem velur færslurnar með þeim gildum. | Eigindið sem er lesið úr hverri færslu. | |
| **Þátta XML** | Les XML-texta í hlut sem síðara skref getur notað. Sjá [Lesa og skrifa XML](#read-and-write-xml). | Slóðirnar sem eru alltaf listar, aðskildar með kommum. Má vera autt. | Autt, eða `RemovePrefixes`. |
| **Rita XML** | Skrifar hlut eða gildi sem XML-texta. | Heiti ystu einingarinnar. | |
| **Umbreyta XML** | Umbreytir XML með XSLT 1.0 skjali í texta, HTML eða annað XML. Sjá [Umbreyta XML með XSLT-skjali](#convert-xml-with-a-stylesheet). | Autt fyrir XSLT-skjalið á línunni, eða **@-slóð** á XSLT-skjal úr fyrra skrefi. | Verður að vera autt. |
| **Sníða tölu**, **Sníða dagsetningu** | Skrifar tölu eða dagsetningu sem texta. | .NET-sniðstrengur, til dæmis `0.00` eða `dd.MM.yyyy`, ekki Business Central-snið á borð við `<Day,2>.<Month,2>.<Year4>`. | .NET-menningarheiti, til dæmis `is-IS`, valið úr uppflettingunni, eða **@-slóð** á menningarheiti eða tungumálakóða. Autt gefur hlutlausan texta. |

Í útreikningi eru tölur skrifaðar með punkti sem tugabrotsmerki: `0.5`, ekki `0,5`. Gildi sem vantar eða er ekki tala
stöðvar röðina og skilaboðin nefna skrefið, markslóðina og röðina. Ef gildi má vanta skaltu setja vörpun með
**Sjálfgefið gildi** á undan og lesa niðurstöðu hennar með `@_row.`. Hver vörpun framkvæmir eina
aðgerð.

**Deila** notar líka **Viðfang 3**, stefnu námundunar: `=` að næsta gildi (þegar autt), `>` upp eða `<` niður. Þegar
prósenta er reiknuð skaltu fyrst margfalda með 100 og deila síðast. Þá námundar aðeins síðasta aðgerðin.

Dagsetningar eru skrifaðar sem `YYYY-MM-DD`, til dæmis `2026-12-23`. **Reikna dagsetningu** og **Dagar á milli** hafna
dagsetningu með tíma, því að dagurinn fer eftir tímabelti. Þetta er ólíkt **Sníða dagsetningu**, sem tekur við
dagsetningu með tíma og skrifar hana í UTC. Notaðu `@_sys.today` fyrir daginn í dag. Til að fara sjö daga aftur í tímann
seturðu `@_sys.today` í **Upprunaslóð** og `-7D` í **Viðfang 1**.

Dagsetningarregla notar hástafina D (dagur), WD (vikudagur), W (vika), M (mánuður), Q (ársfjórðungur), Y (ár) og
C (núverandi), óháð tungumáli notandans. **Dagar á milli** telur almanaksdaga og sleppir hvorki helgum né frídögum.
Bifröst Ísland sér um frídaga. Aðgerðirnar sem á að nota eru nefndar í hjálpinni sem fylgir uppsettu forriti.

Veldi, rætur, lograr, hornaföll og formúlur skrifaðar sem texti fylgja ekki með.

Sniðinn texti er eins hjá öllum notendum, óháð tungumáli þeirra og svæði. Dagsetning með tíma er skrifuð í UTC.
**Sannreyna** finnur snið og menningarheiti sem ekki er hægt að nota.

Í hjálpinni sem fylgir uppsettu forriti er heilt dæmi á ensku sem hægt er að flytja inn og keyra. Biddu
aðstoðarmanninn þinn að fletta því upp. Í leiðbeiningunum [Umbreyta gögnum í keðju](/orchestrator/usage/transform-data/) eru
unnin dæmi.

#### Sækja gildi úr annarri töflu {#look-up-values-from-another-table}

Notaðu **Afmörkunartexti** og **Fletta upp** saman til að lesa aðra töflu einu sinni í stað þess að lesa
hana fyrir hverja línu:

1. Skref af gerðinni **Umbreyting** með **Afmörkunartexti** safnar kóðum línanna í eina afmörkun.
2. Skref af gerðinni **Skilaboð** les færslurnar með þeirri afmörkun.
3. Skref af gerðinni **Umbreyting** sem er endurtekið fyrir hverja línu notar **Fletta upp** til að sækja gildið í þær færslur.

**Fletta upp** ber saman nákvæman texta, einnig há- og lágstafi. Gildi sem er ekki í listanum stöðvar röðina og
skilaboðin nefna skrefið, röðina og gildið. Ef gildi má vanta skaltu bæta við síðari vörpun með
**Sjálfgefið gildi** sem les `@_row.` og markslóð uppflettingarinnar og skrifar í aðra markslóð.

**Afmörkunartexti** hafnar tómum lista, því tóm afmörkun myndi velja allar færslur. Aðgerðin hafnar einnig afmörkun
sem er lengri en 40.000 stafir eða 2.000 liðir. Flest gildi taka tvo liði, svo mörkin eru um 1.000 ólík gildi.
Gildin verða að vera texti eða kóðar, ekki tölur. Skiptu lengri lista á fleiri skref.

#### Lesa og skrifa XML {#read-and-write-xml}

**Þátta XML** les XML-texta, til dæmis úr vefkrók, í hlut þar sem ysta einingin er eina eigindið.
**Rita XML** skrifar hlut sem XML-texta og setur ystu eininguna, sem er tilgreind í **Viðfang 1**, utan um hann.
Til að skrifa þáttað skjal aftur skaltu láta **Upprunaslóð** vísa á innihald ystu einingarinnar, til dæmis
`@10.doc.Order` með `Order` í **Viðfang 1**. Ekkert er sótt úr skrá eða af vistfangi.

- **Þátta XML** skilar öllum gildum sem texta: `0012` helst `0012`.
- Eigindi XML-einingar eru í `_attr`, og texti einingar sem hefur eigindi er í `_text`.
- Ein eining gefur hlut og tvær gefa lista. Tilgreindu í **Viðfang 1** slóðirnar sem eiga alltaf að vera listar,
  til dæmis `Order.line,Order.tax`, svo skjal með einni línu virki eins og skjal með þremur.
- Forskeyti á borð við `cbc:` haldast í heitunum. `RemovePrefixes` í **Viðfang 2** fjarlægir þau.
- Texta sem er ekki gilt XML, auðum texta og skjalgerðarlýsingu (DTD) er hafnað. Skilaboðin vitna ekki í
  innihaldið.

#### Umbreyta XML með XSLT-skjali {#convert-xml-with-a-stylesheet}

**Umbreyta XML** umbreytir XML með XSLT 1.0 skjali í annað XML-snið, textaskrá eða HTML. Niðurstaðan er alltaf texti. Til að
nota hana sem gögn skaltu bæta við vörpun með **Þátta XML** sem les `@_row.` og síðan markslóðina. Í leiðbeiningunum er
[heilt dæmi](/orchestrator/usage/transform-data/#xslt).

**Upprunaslóð** er XML-textinn. **Viðfang 2** og **Viðfang 3** verða að vera auð. XSLT-skjalið kemur af einum af þremur
stöðum:

| XSLT-skjalið er | Viðfang 1 |
| --- | --- |
| Á línunni sjálfri. Notaðu aðgerðirnar hér að neðan. | Autt. |
| Skrá í tímabundinni geymslu. Fyrra skref geymir auðkenni hennar. | **@-slóð** á auðkennið. |
| Gildi úr fyrra skrefi, til dæmis reitur í töflu eða minnisatriði í fyrirtækisminni. | **@-slóð** á gildið. |

| Aðgerð í **Reitaumbreytingar** | Hvað hún gerir |
| --- | --- |
| **Breyta XSLT-skjali** | Sýnir XSLT-skjal línunnar svo að þú getir breytt því. Hreinsaðu textann til að fjarlægja það. |
| **Flytja inn XSLT-skjal** | Les XSLT-skjalið úr skrá í UTF-8. XSLT-skjali sem er þegar á línunni er skipt út. |
| **Flytja út XSLT-skjal** | Vistar XSLT-skjal línunnar sem skrá. |

- Notaðu annaðhvort XSLT-skjal á línunni eða slóð í **Viðfang 1**, ekki hvort tveggja. **Sannreyna** tilkynnir línu sem
  hefur hvort tveggja. Fjarlægðu annað þeirra.
- XML-textinn, og XSLT-skjal úr fyrra skrefi, getur verið auðkenni skrár í tímabundinni geymslu, XML-texti eða base64. Bætin verða að vera
  UTF-8.
- **Umbreyta XML** les skrá í tímabundinni geymslu en fjarlægir hana ekki, svo að skref sem endurtekur sig getur notað
  hana fyrir hverja röð. Aðeins notandinn sem setti skrána þangað getur lesið hana, og varðveislustefnan eyðir henni síðar.
- Fyrra skrefið verður að geyma gildið: tilgreindu það í **Niðurstöðuskráningarslóðir** á því skrefi.
- Engar færibreytur eru í boði. Settu gildi úr keyrslunni fyrst í XML-textann með **Rita XML**.
- Bil og línuskil í XML-textanum haldast, einnig á milli eininga í inndregnu XML. Bil og línuskil sem standa ein á milli
  eininga í XSLT-skjalinu eru ekki skrifuð; settu þau í `xsl:text`. Línuskil í textaúttaki eru CR LF. Notaðu
  **Skipta út texta** eða **Skipta út með reglulegri segð** á eftir ef viðtakandinn þarf aðeins LF.
- **Sannreyna** athugar XSLT-skjal sem er á línunni. Þegar XSLT-skjalið kemur úr fyrra skrefi er aðeins slóðin athuguð;
  skjalið sjálft er athugað í hverri keyrslu.

**Hverju er hafnað**

- **Endalausum XSLT-skjölum.** XSLT-skjal sem ræsir sjálft sig endalaust myndi stöðva Business Central-þjónustuna fyrir
  alla. Sniðmát má því eingöngu ræsa sjálft sig aftur, beint eða í gegnum önnur, á leiðinni niður: með
  `xsl:apply-templates` eða `xsl:for-each` sem velja undireiningar eða eigindi, til dæmis `Line`, `*`, `@*|node()` eða
  `a/b[@x=1]`. Hring með `.`, `..`, `/`, `//`, öðrum ási, falli eða breytu í valinu, utan hornklofa, er hafnað. Sama gildir um hring í
  gegnum altæka breytu og hring sem er aðeins úr `xsl:call-template`. Villuboðin nefna sniðmátið. Athugunin skoðar ekki
  hvaða einingar sniðmát passar við og getur því hafnað XSLT-skjali sem myndi enda.
- **Einingum og föllum.** `xsl:include`, `xsl:import`, `xsl:apply-imports`, `xsl:strip-space`, `xsl:message` sem stöðvar
  keyrsluna, viðbótareiningum, öllu úr `msxsl`, `document()`, öllum föllum með forskeyti, annarri útgáfu en 1.0, annarri kóðun úttaks en UTF-8 og
  skjalgerðarlýsingu (DTD).
- **Öllu sem fer yfir þessi mörk:**

| Hvað | Mest |
| --- | --- |
| XSLT-skjalið | 250.000 stafir |
| XML-textinn | 1.000.000 stafir og 60 hreiðruð stig |
| Niðurstaðan | 10.000.000 stafir |
| Eitt eigindi með segð | 250 stafir, með `//` í mesta lagi 8 sinnum |
| `xsl:when` í einu `xsl:choose` | 100 |
| Sniðmát; hver hluti af match með lóðréttu striki á milli er talinn | 200 |
| Altækar breytur, færibreytur og eigindasöfn samtals | 200 |
| Hreiðruð stig eininga í XSLT-skjalinu | 50 |
| Breytur, færibreytur og sendar færibreytur (`xsl:with-param`) í einu sniðmáti | 50 |
| Keðja sniðmáta fyrir sömu einingu | 9 |
| Köll úr einu sniðmáti fyrir sömu einingu | 10.000 |

Mörkin á niðurstöðunni hafna niðurstöðu sem er þegar orðin til; þau geta ekki stöðvað XSLT-skjalið á meðan það keyrir.
Sniðmátum sem eru samanlagt of stór er líka hafnað. Sniðmát sem endurtekur sig fyrir hvert stig í XML-textanum er talið einu
sinni fyrir hvert stig. **Sannreyna** þekkir ekki XML-textann, svo að XSLT-skjali sem stenst **Sannreyna** getur samt verið
hafnað í keyrslu með djúpu XML.

:::warning

XSLT-skjal sem er samþykkt getur samt notað mikinn tíma og mikið minni, til dæmis með hreiðruðum `xsl:for-each` yfir margar
einingar eða breytum sem tvöfalda texta. Enginn getur sannað að öllum XSLT-skjölum sem stöðva þjónustuna sé hafnað. Notaðu
aðeins XSLT-skjöl frá fólki sem þú treystir og prófaðu þau fyrst í sandkassa.

:::

#### Mynstur {#patterns}

Notaðu einföldu aðgerðirnar fyrst: **Snyrta**, **Hlutstrengur** og **Skipta út texta**. Notaðu mynstur þegar textinn sem
leitað er að hefur ákveðið form en ekki fast gildi. Mynstur er .NET regluleg segð og gerir greinarmun á há- og lágstöfum;
skrifaðu `(?i)` fremst til að sleppa því. Mynstrið er alltaf skrifað í vörpunina: mynstri sem byrjar á `@` er hafnað, svo
að utanaðkomandi texti ráði aldrei hverju er leitað að. Skrifaðu `[@]` fyrir mynstur sem byrjar á stafnum @.

| Það sem þú vilt | Aðgerð | Viðfang 1 | Viðfang 2 | Niðurstaða |
| --- | --- | --- | --- | --- |
| Snúa við dagsetningunni `05/20/26` inni í texta | **Skipta út með reglulegri segð** | `\b(\d{2})/(\d{2})/(\d{2})\b` | `$2.$1.$3` | `20.05.26` |
| Sækja reikningsnúmerið úr `Greiðsla á reikningi SR-10234` | **Sækja með reglulegri segð** | `SR-\d{5}` | | `SR-10234` |
| Sækja öll reikningsnúmer úr `Greiðsla á reikningum SR-10234 og SR-10240` | **Sækja allt með reglulegri segð** | `SR-\d{5}` | | Listi með `SR-10234` og `SR-10240` |
| Lítur þetta út eins og reikningsnúmer? | **Samsvarar reglulegri segð** | `^SR-\d{5}$` | | satt eða ósatt |

- Til að leyfa texta þar sem ekkert passar skaltu bæta við síðari vörpun með **Sjálfgefið gildi** sem les markslóð
  vörpunarinnar **Sækja með reglulegri segð**, til dæmis `@_row.found`, og skrifar í aðra markslóð.
- **Sækja allt með reglulegri segð** skilar mest 10.000 gildum; texti sem gefur fleiri stöðvar röðina. Tóm samsvörun gefur ekkert gildi.
- Til að velja leið skaltu stilla skrefið á **Athugun** og bæta við árangursskilyrði, til dæmis `valid`
  **Jafnt** `true`.
- Mynstur sem tekur lengri tíma en eina sekúndu er stöðvað og röðin mistekst. Forðastu endurtekningu inni í endurtekningu,
  til dæmis `(a+)+$`.
- Villuboð nefna skrefið og markslóðina en aldrei textann sem leitað var í.

**Dæmi: íslenskt bílnúmer í frjálsum texta.** Venjulegt bílnúmer er tveir bókstafir og þrír tölustafir (AB123) eða þrír
bókstafir og tveir tölustafir (ABC12). Textinn er í `text` í inntaki skrefsins.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Viðfang 2 |
| --- | --- | --- | --- | --- |
| `found` | `text` | **Sækja með reglulegri segð** | `\b[A-Z]{2}[ -]?[A-Z0-9][ -]?[0-9]{2}\b` | |
| `plate` | `@_row.found` | **Sjálfgefið gildi** | `NONE` | |
| `number` | `@_row.plate` | **Skipta út með reglulegri segð** | `[ -]` | |

Bæði `AB-123` og `AB 123` gefa `AB123` í `number`, og texti án bílnúmers gefur `NONE`. Aðeins fyrsta samsvörunin kemur til
baka, bókstafirnir þurfa að vera hástafir, og annar texti getur haft sama form, til dæmis `VW 201`: flettu númerinu upp
áður en þú notar það. Ef slíkur texti kemur á undan finnst bílnúmerið á eftir honum ekki. Einkamerki er frjáls texti og finnst ekki með mynstri. Sjá
[Umbreyta gögnum í keðju](/orchestrator/usage/transform-data/#registration-number).

## Tímaáætlun {#schedule}

| Reitur | Lýsing |
| --- | --- |
| **Tímasett** | Sýnir hvort keðjan hafi vinnsluraðarfærslu sem keyrir hana eftir tímaáætlun. |

## Upphafsbeiðni {#initial-request}

| Reitur | Lýsing |
| --- | --- |
| **Upphafsbeiðni JSON** | JSON-gögnin sem fyrsta skrefið fær þegar keyrsla hefst án eigin beiðni, til dæmis með **Keyra núna** eða eftir tímaáætlun. Breyttu þeim beint í reitnum. |

## Sniðmát beiðna {#request-templates}

Skref af gerðinni **Skilaboð** byggir beiðni sína á sniðmátinu sem er sýnt í upplýsingareitnum
**Sniðmát beiðni**. Í skrefi af gerðinni **Umbreyting** leggur sama sniðmát til inntakið fyrir reitavarpanir þess.
Sniðmát getur notað gildi sem keyrslan hefur safnað með **@-slóð**:

- Tilvísun í fyrra skref getur endurnýtt gildi úr svari þess, til dæmis númer viðskiptamanns.
- Hver keyrsla veitir einnig daginn í dag, vinnudagsetningu, fyrsta dag mánaðarins, heiti fyrirtækisins
  og auðkenni notandans sem keyrir hana.
- Þegar JSON-gildi er aðeins @-slóð heldur gildið tegund sinni (tala, hlutur eða listi). Þegar @-slóðin
  er inni í öðrum texta er gildið skrifað inn í textann.

Breyttu sniðmáti í [Ritli keðjusniðmáts](/help/orchestrator/playbook-template-editor/), sem **Breyta** í
upplýsingareitnum opnar. Sjá [Sniðmát beiðni](/help/orchestrator/playbook-step-template-fact-box/) um
upplýsingareitinn.

## Upplýsingareitir {#factboxes}

| Upplýsingareitur | Lýsing |
| --- | --- |
| **Sniðmát beiðni** | Beiðni eða inntak umbreytingar þess skrefs sem er valið í **Skref**, með aðgerðum til að breyta því, sækja það og hlaða því upp. |
| **Síðasta keyrsla** | Samantekt síðustu keyrslu: staða, upphaf, tímalengd, teljarar og villa ef einhver var. Sjá [Síðasta keyrsla](/help/orchestrator/playbook-last-run-fact-box/). |
| **Spjalla með Bifröst** | Spjall um keðjuna sem er opin á þessu spjaldi. Spjallið notar þá keðju sem samhengi. Upplýsingareiturinn er falinn fyrir notanda sem hefur ekki heimild til að spjalla, og þegar engin spjallveita er stillt. Sjá [Spjalla með Bifröst](/help/foundation/bifrost-chat-fact-box/). |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Sannreyna** | Vistar opnu keðjufærsluna og athugar keðjuna án þess að keyra hana. Skilaboð sýna hverja athugasemd ásamt því sem á að gera næst, þar á meðal um vistaðar línur sem vantar skref, eða segja að engin vandamál hafi fundist. Sjá [Laga vistaðar línur án skrefs](#orphaned-rows). |
| **Keyra núna** | Keyrir keðjuna strax, í forgrunni, með **Upphafsbeiðni JSON**. Þegar keyrslu lýkur sýna skilaboð stöðu hennar og **Síðasta keyrsla** uppfærist. |
| **Tímasetja** | Opnar [Tímasetja keðju](/help/orchestrator/schedule-playbook/), sem stofnar vinnsluraðarfærslu sem keyrir keðjuna eftir endurtekinni tímaáætlun. Aðeins í boði meðan keðjan er ekki tímasett. |
| **Vinnsluraðarstjórafærsla** | Opnar [vinnsluraðarfærslu](/help/orchestrator/scheduled-entry-card/) keðjunnar, þar sem þú breytir áætluninni, lokar henni eða keyrir einu sinni. Aðeins í boði þegar keðjan er tímasett. |
| **Keyrsluskrá** | Opnar [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/) síaða á þessa keðju. |
| **Keðjuatburðir** | Opnar [Keðjuatburðir Bifrastar](/help/orchestrator/playbooks/#playbook-events) með línum þessarar keðju eingöngu. Ný lína fær þessa keðju. |

## Ábendingar {#tips}

- Keðja keyrir sem notandinn sem keyrir hana; tímasett keðja sem notandinn sem
  vinnsluraðafærsla hennar keyrir sem.
- Prófaðu keðju með **Keyra núna** áður en þú tímasetur hana: með tilviki þar sem eitthvað er að gera,
  tilviki þar sem ekkert er að gera og tilviki með röngu inntaki.
- Aðgerðirnar sem skref getur kallað á, og hvað hver þeirra þarf, eru sýndar í
  [Tiltækar skilaboðategundir](/help/foundation/bifrost-message-type-list/) á Uppsetning Bifröst.

## Laga vistaðar línur án skrefs {#orphaned-rows}

Vistaðu skref áður en skilyrðum eða reitaumbreytingum er bætt við. Óvistuð skref sýna tóma undirhluta. Endurnúmerun vistaðs skrefs flytur skilyrði og umbreytingar þess og uppfærir tilvísanir í þessari keðju; keyrslusaga helst óbreytt.

Veldu **Sannreyna** til að finna eldri skilyrði eða reitaumbreytingar sem vantar skref. **Fjarlægja munaðarlausar línur** biður um staðfestingu og fjarlægir síðan þessar línur úr keðjunni. Uppfærsla hreinsar einnig eldri munaðarlausar línur. Þetta er annað en að eyða óvirkum skrefum, sem eiga enn vistað skref.

Ef nýtt skrefanúmer á þegar eldri vistaðar línur býður tilkynning **Tengja þær** eða **Eyða þeim**. Yfirfarðu línurnar áður en þú ákveður: tengdu þær til að endurnýta með nýja skrefinu eða eyddu þeim ef þær eiga ekki lengur við. Sannreyndu aftur eftir hvort val sem er.

![Staðfesting áður en vistaðar línur án skrefs eru fjarlægðar](/img/guides/is-is/orchestrator-orphans-release.png)
