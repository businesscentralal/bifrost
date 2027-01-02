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
| **Titill staðfestingar** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: titillinn sem lesandinn sér áður en hann svarar. Sjá [Bíða eftir staðfestingu](#wait-for-confirmation). |
| **Texti staðfestingar** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: skýringin sem birtist undir titlinum. |
| **Skrár til staðfestingar** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: skrárnar sem eru geymdar með keyrslunni meðan hún bíður, sem slóðir í vinnusvæðinu, aðskildar með kommum. |
| **Breytanlegur listi** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: slóðin að lista úr fyrra skrefi sem lesandinn má breyta meðan keyrslan bíður. Dálkurinn er falinn þar til þú bætir honum við með **Sérsníða**. Sjá [Leyfa lesandanum að breyta línum](#change-lines). |
| **Lykill línu** | Eigindin sem auðkennir línu í **Breytanlegur listi**. Dálkurinn er falinn þar til þú bætir honum við. |
| **Breytanlegar eigindir** | Eigindirnar sem má breyta í **Breytanlegur listi**, aðskildar með kommum. Dálkurinn er falinn þar til þú bætir honum við. |
| **Breytanleg skrá** | Slóðin í vinnusvæðinu að JSON-skránni sem fyrra skref útbjó í tímabundinni geymslu og geymir listann, skrifuð á sama hátt og í **Skrár til staðfestingar**. **Breytanlegur listi** er þá heiti listans í skránni. Autt þegar listinn er í vinnusvæðinu. Sjá [Leyfa lesandanum að taka línur úr skrá](#remove-lines). Dálkurinn er falinn þar til þú bætir honum við. |
| **Fjarlægja má línur** | Lesandinn má taka línur úr listanum áður en hann staðfestir. Dálkurinn er falinn þar til þú bætir honum við. |
| **Sýndar eigindir** | Eigindirnar sem lesandinn sér en getur ekki breytt, aðskildar með kommum, í þeirri röð sem þær birtast. Eigind getur ekki verið bæði hér og í **Breytanlegar eigindir**. Dálkurinn er falinn þar til þú bætir honum við. |
| **Samtölueigind** | Tölueigind sem er lögð saman yfir línurnar sem eftir eru. Dálkurinn er falinn þar til þú bætir honum við. |
| **Samtala eftir** | Eigind, til dæmis gjaldmiðill, sem gefur eina samtölu fyrir hvert gildi sitt. Krefst **Samtölueigindar**. Dálkurinn er falinn þar til þú bætir honum við. |
| **Rennur út eftir (klst.)** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: hve lengi keyrslan bíður eftir svari, frá 1 upp í 720 klukkustundir (30 daga). Sjálfgefið er 24. |
| **Heiti svars** | Í skrefi af gerðinni **Bíða eftir staðfestingu**: heiti gildisins sem lesandinn velur eða skrifar. Hafðu reitinn auðan þegar skrefið spyr ekki um gildi. Sjá [Spyrja um gildi](#ask-for-a-value). |
| **Skýring svars** | Spurningin sem birtist við gildið. Þegar reiturinn er auður birtist heiti svarsins. |
| **Valkostir úr** | Hvaðan valkostirnir koma, til dæmis `@50.result`. Hafðu reitinn auðan þegar engir valkostir eru. |
| **Eigind valkosts** | Eigindin sem á að sýna þegar hver valkostur er hlutur. |
| **Leyfa annað gildi** | Lesandinn má skrifa gildi sem er ekki meðal valkostanna. |
| **Svar nauðsynlegt** | Ekki er hægt að staðfesta keyrsluna án gildis. |
| **Mynstur svars** | Regluleg segð sem innslegið gildi verður að passa við að fullu. Gildi úr listanum er ekki athugað. |
| **Gerð skrefs** | **Skilaboð** kallar á Bifröst-aðgerð. **Umbreyting** undirbýr gögn staðbundið með hlutanum **Reitaumbreytingar** á spjaldinu. **Stöðva með villu** lýkur keyrslunni strax sem misheppnaðri, með textanum í **Villutexti**; ekkert síðara skref keyrir og skref sem þegar hafa keyrt eru ekki afturkölluð. **Bíða eftir staðfestingu** stöðvar keyrsluna þar til manneskja hefur staðfest það sem keðjan undirbjó; sjá [Bíða eftir staðfestingu](#wait-for-confirmation). Ef **Umbreyting**, **Stöðva með villu** eða **Bíða eftir staðfestingu** er valin hreinsast **Skilaboðagerð**. |
| **Villutexti** | Í skrefinu **Stöðva með villu**: villan sem keyrslunni lýkur með. Textinn getur vísað í beiðnina og í svör fyrri skrefa á sama hátt og sniðmát beiðni. Skrefið kallar ekki á aðgerð. Láttu **Næsta skref (misbrestur)** í skrefi af tegundinni **Athugun** vísa á það, eða settu á það skilyrði af tegundinni **Upphaf**, svo að það keyri aðeins þegar keyrslan á að stöðvast. |
| **Skilaboðagerð** | Aðgerðin sem skref af gerðinni **Skilaboð** keyrir. Aðgerðirnar sem eru uppsettar í Business Central eru taldar upp á síðunni **Bifröst-skilaboðagerðir**. |
| **Slóð fylkis til ítrunar** | JSON-slóð að fylki í svari fyrra skrefs. Skrefið keyrir þá einu sinni fyrir hvern hlut. Skildu eftir autt fyrir eitt kall. |
| **Upprunaskref ítrunar** | Fyrra skrefið sem inniheldur fylkið í svari sínu. |
| **Tegund skrefs** | **Aðgerð**: ósatt árangursskilyrði telst villa. **Athugun**: skilyrðið er einfaldlega svarið og fellir ekki keyrsluna. |
| **Niðurstöðuskráningarslóðir** | Gildi úr svarinu sem skrefið geymir fyrir síðari skref. Hvert þeirra er slóðin í svarinu, `>` og heitið sem það er geymt undir; aðskildu fleiri með kommum. Síðara skref les geymt gildi sem `@`, númer skrefsins, punkt og heitið, til dæmis `@20.total`. Sjá [Nota niðurstöðuna í síðara skrefi](/orchestrator/usage/transform-data/#use-the-result). |
| **Slóðir samantektar** | Slóðir í svari sem afritast í keyrsluskýrslu þessa skrefs. Hafðu listann stuttan; hann fer í skýrsluna, ekki í síðari skref. |
| **Hámarksfjöldi** | Hæsti fjöldi sem skrefið má staðfesta sjálfkrafa út frá forskoðun. Settu jákvæða heiltölu þegar beiðnin er stillt til að staðfesta út frá forskoðun sinni; annars er reiturinn hafður auður. Sjá [Staðfesta út frá forskoðun](#confirm-from-a-preview). |
| **Undanskilja frá stöðu keyrslu** | Heldur skrefinu utan við stöðu keyrslu og skýrslu. Notist fyrir skýrsluskrefin sjálf. |
| **Næsta skref (árangur)** | Skrefið sem haldið er áfram í þegar skrefið tekst. `0` lýkur keðjunni. Óvirkt eða sleppt skref heldur líka áfram hingað. |
| **Næsta skref (misbrestur)** | Skrefið sem haldið er áfram í þegar skrefið mistekst. `0` lýkur keðjunni. |
| **Stöðva við villu hlutar** | Stöðvar keðjuna þegar einn hlutur í ítrun mistekst, í stað þess að halda áfram með hina hlutina. |
| **Hætta við fyrsta árangur** | Fyrir endurtekið skref af tegundinni **Athugun** sem sendir skeyti: fyrsti hluturinn sem heppnast lýkur skrefinu og ekki er kallað fyrir hlutina á eftir honum. Ef færsla finnst ekki, eða árangursskilyrði er ekki uppfyllt, er næsti hlutur reyndur; allar aðrar villur láta skrefið mistakast. Síðari skref lesa hlutinn sem heppnaðist með `@<step>.first.item` og `@<step>.first.response`. |
| **Bóka eftir skref** | Vistar skrefið strax þegar virkt (sjálfgefið). Slökktu aðeins til að hópa samhæf skref; sjá [Vista samhæf skref saman](#commit-after-step). |
| **Reyna þar til lokið** | Reynir skrefið aftur þar til **Lokið**-skilyrði þess eru sönn. Sjá [Reyna aftur þar til lokið er](#try-again-until-done). |
| **Reyna á (mínútna) fresti** | Fjöldi mínútna milli tilrauna, frá 1 upp í 1440. |
| **Hámarksfjöldi tilrauna** | Mesti fjöldi tilrauna, frá 2 upp í 1000. Fyrsta keyrsla skrefsins er tilraun 1. |
| **Óvirkt** | Keðjan sleppir skrefinu án þess að keyra það. |

Skref af gerðinni **Umbreyting** getur ekki notað síðuskiptingu.

## Algeng verk {#common-tasks}

- **Bæta við aðgerðarskrefi:** skráðu nýja línu með **Gerð skrefs** stillta á **Skilaboð**, veldu aðgerðina í **Skilaboðagerð** og skrifaðu beiðni hennar í upplýsingareitinn **Sniðmát beiðni**.
- **Undirbúa gögn fyrir síðara skref:** veldu **Umbreyting** í **Gerð skrefs**, breyttu inntaki skrefsins í upplýsingareitnum **Sniðmát beiðni** og bættu við vörpunum í [Reitaumbreytingar](/help/orchestrator/playbook-card/#transform-fields).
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

Milli tilrauna hefur keyrslan stöðuna _Bíður_ og vinnsluröðin heldur henni áfram. Fyrri skref keyra ekki aftur.
Þegar Lokið-skilyrðin eru sönn heldur keðjan áfram. Ef skrefið mistekst eða tilraunirnar klárast fer skrefið
sína misbrestsleið.

Aðeins er hægt að reyna aftur skref af gerðinni **Skilaboð** sem óhætt er að endurtaka: skref sem les,
eða skref með aðgerð sem er skráð endurtakanleg. Skref sem endurtekur sig yfir fylki er ekki hægt að reyna
aftur. Ef keðjunni er breytt meðan keyrsla hefur stöðuna _Bíður_ mistekst sú keyrsla, svo breyttu keðju
þegar engin keyrsla bíður.

Til að stöðva keyrslu með stöðuna _Bíður_ skaltu nota **Stöðva keyrslu sem bíður** í
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/).

## Bíða eftir staðfestingu {#wait-for-confirmation}

Keðja getur undirbúið verk sitt, stöðvast og haldið fyrst áfram þegar manneskja hefur lesið það sem hún
undirbjó og staðfest það: notandinn sem ræsti keyrsluna eða annar notandi sem hefur fengið heimild til
þess. Settu slíkt skref á undan skrefunum sem senda, bóka eða eyða.

1. Hafðu skrefin sem lesa og undirbúa fremst.
2. Bættu við línu með **Gerð skrefs** stillta á **Bíða eftir staðfestingu**. Skrefið kallar ekki á
   neina aðgerð.
3. Skrifaðu **Titill staðfestingar** og **Texti staðfestingar**. Þar sér lesandinn hvað bíður og hvað
   staðfesting setur af stað. Tilvísun í gildi úr fyrra skrefi er fyllt út þegar keyrslan stöðvast á
   skrefinu.
4. Tilgreindu í **Skrár til staðfestingar** hverja skrá sem fyrra skref bjó til og síðara skref notar.
   Skrefið sem býr skrána til þarf að geyma tilvísun hennar með **Niðurstöðuskráningarslóðir**. Skrifaðu
   slóðina að tilvísuninni í vinnusvæði keðjunnar: númer þess skrefs, punkt og heitið sem tilvísunin er
   geymd undir. Aðskildu fleiri slóðir með kommum. Fyrir skref sem endurtekur sig yfir fylki nægir að
   tilgreina skrefið og heitið einu sinni, og þá er skrá hvers hlutar geymd. Aðstoðarmaðurinn þinn
   getur sett þetta upp og sagt þér heitið.
5. Fylltu út **Rennur út eftir (klst.)** og settu í **Næsta skref (árangur)** skrefið sem keyrir eftir
   staðfestingu.
6. Veldu **Sannreyna** á spjaldinu.

**Sannreyna** gefur villu fyrir staðfestingarskref sem endurtekur sig yfir fylki, notar síðuskiptingu
eða er innan síðuskipts hluta, tilheyrir hópi skrefa sem eru [vistuð saman](#commit-after-step), er með
kveikt á **Reyna þar til lokið** eða rennur út utan 1 til 720 klukkustunda. Skrefið getur samt geymt
skrár sem fyrra skref bjó til í endurtekningu. Keðja með staðfestingarskref getur ekki verið skref í
annarri keðju og ekki verið á [atburðarlínu](/help/orchestrator/playbooks/) sem keyrir strax.
**Sannreyna** segir frá hvoru tveggja, og slíkri keyrslu er hafnað þegar hún er ræst. Ræstu keðjuna
beint, settu hana í biðröð eða tímasettu hana, eða láttu atburðarlínuna keyra í bakgrunni.

Tilgreindu hverja skrá frá því fyrir biðina sem síðara skref notar, því skrá sem er ekki geymd með
keyrslunni getur runnið út meðan keyrslan bíður. **Sannreyna** getur varað við skrá sem er ekki
tilgreind og nefnir þá bæði skrefin.

### Spyrja um gildi {#ask-for-a-value}

Staðfestingarskref getur beðið lesandann um að velja eða skrifa eitt gildi, til dæmis hvaða bílnúmeri
reikningur tilheyrir.

1. Birtu dálkana **Heiti svars**, **Skýring svars**, **Valkostir úr**, **Eigind valkosts**,
   **Leyfa annað gildi**, **Svar nauðsynlegt** og **Mynstur svars** með sérstillingu síðunnar. Þeir eru
   faldir í upphafi.
2. Skrifaðu **Heiti svars**, til dæmis `plate`.
3. Fylltu út **Valkostir úr** til að bjóða lista, kveiktu á **Leyfa annað gildi** til að lesandinn geti skrifað
   gildi, eða gerðu hvort tveggja. Listi hefur mest 1.000 valkosti og eins valkostir birtast einu sinni.
4. Notaðu gildið í síðara skrefi með `@60.answer.plate`, þar sem 60 er númer staðfestingarskrefsins. Það er
   auður texti þegar ekkert gildi var gefið.

**Staðfesta** opnar þá glugga með spurningunni. Ef hætt er við bíður keyrslan áfram. **Hafna** spyr ekki um
gildi. Gildi sem brýtur reglu er hafnað með ástæðunni og keyrslan bíður enn.

Gildið er alltaf notað sem venjulegur texti. [Atburðaskrá keðjuskrefa](/help/orchestrator/playbook-step-logs/)
sýnir það ásamt því hver svaraði og hvenær. Gildi með heiti sem líkist lykilorði eða lykli er hulið þar.

Ef gildi er nauðsynlegt en engir valkostir eru til og annað gildi er ekki leyft mistekst skrefið í stað
þess að bíða.

### Meðan keyrslan bíður {#while-the-run-waits}

Keyrslan hefur stöðuna _Bíður staðfestingar_. Skrefin á undan hafa keyrt og eru vistuð. Ekkert verk
heldur keyrslunni áfram: hún bíður eftir svari þar til tíminn í **Rennur út eftir (klst.)** er liðinn.
Ef keðjunni er eytt er keyrslunni lokað með stöðuna _Hætt við_ og geymdu skránum eytt.
**Keyra núna** segir þér að keðjan bíði eftir svari í keyrsluskránni.

Skrárnar sem **Skrár til staðfestingar** tilgreinir eru færðar úr tímabundinni geymslu Bifrastar og
geymdar með keyrslunni, allar eða engin. Ef slóð geymir enga tilvísun í skrá, eða skrá vantar eða
tilheyrir öðrum notanda, mistekst keyrslan á þessu skrefi og engin skrá er færð. Leiðréttu slóðina og
ræstu nýja keyrslu.

### Lesa það sem var undirbúið {#read-what-was-prepared}

Opnaðu [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/) og veldu yfirlitið
**Bíður staðfestingar**. Upplýsingareiturinn **Staðfesting** sýnir titilinn, textann og **Rennur út** fyrir
valda keyrslu og upplýsingareiturinn **Tilbúnar skrár** sýnir hverja geymda skrá með heiti, efnisgerð, stærð
og fjölda raða. Opnaðu keyrsluna til að sjá sömu upplýsingar í flokknum **Staðfesting** á síðunni
[Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/#confirmation). Þar sjá notandinn sem ræsti
keyrsluna, og notandi sem má staðfesta hana, einnig **Vinnusvæði**: gildin sem keðjan hefur safnað, með
leyndarmál hulin.

Innihald skrár er ekki sýnt á síðu, nema línurnar í [breytanlegri skrá](#remove-lines): þær eru á síðunni
**Tilbúnar línur** og í atburðaskrá skrefa. Aðeins notandinn sem ræsti keyrsluna getur beðið aðstoðarmann að
lesa raðirnar, eina síðu af röðum í einu. Af öðrum skrám sér annar notandi sem staðfestir heitið, stærðina
og fjölda raða. Skrifaðu því það sem sá notandi þarf að vita í **Texti staðfestingar**. Raðir er hægt að lesa úr skrá sem geymir lista af röðum sem JSON.
Fyrir aðrar skrár fær aðstoðarmaðurinn heitið, gerðina og stærðina.

:::tip[Dæmi um fyrirmæli]

„Keyrðu keðjuna GUIDE-CONFIRM. Þegar hún bíður staðfestingar skaltu sýna mér titilinn, textann og fyrstu 100 raðirnar í tilbúnu skránni og síðan næstu 100. Ekki staðfesta hana fyrr en ég segi til.“

:::

### Staðfesta eða hafna {#confirm-or-reject}

| Hver | Staðfesta | Hafna | Hvar |
| --- | --- | --- | --- |
| Notandinn sem ræsti keyrsluna | Já | Já | Í keyrsluskránni eða upplýsingum um keðjukeyrslu, eða með aðstoðarmanni sem er skráður inn sem sá notandi |
| Annar notandi með heimildasamstæðuna **Bifröst staðfesta tilbúnar keyrslur** | Já | Já | Aðeins í Business Central: í keyrsluskránni eða upplýsingum um keðjukeyrslu |
| Annar notandi með heimildasamstæðuna **Bifröst hafna tilbúnum keyrslum** | Nei | Já | Aðeins í Business Central: í keyrsluskránni eða upplýsingum um keðjukeyrslu |

- Keyrsla úr biðröð eða tímasett keyrsla tilheyrir notandanum sem verkið keyrir sem.
- Heimildin til að hafna er aðskilin frá heimildinni til að staðfesta. Notandi sem má aðeins hafna sér
  titilinn, textann og skráalistann en ekki vinnusvæðið.
- **Afgangur keyrslunnar notar heimildir þess sem staðfestir.** Þegar þú staðfestir keyrslu sem annar
  notandi ræsti segir Business Central þér hver ræsti hana og biður þig að staðfesta að afgangur keyrslunnar
  noti þínar heimildir. **Bifröst staðfesta tilbúnar keyrslur** veitir engar heimildir að gögnunum sem
  skrefin nota, og því þarft þú að hafa eigin heimildir fyrir skrefunum á eftir biðinni. Skref sem þú hefur
  ekki heimild fyrir mistekst.
- Aðstoðarmaður sem er skráður inn sem annar notandi fær það svar að keyrslan sé óþekkt eða bíði ekki,
  líka þegar sá notandi má staðfesta keyrsluna í Business Central.
- Hverri bið er svarað einu sinni. Ef einhver annar hefur svarað henni í millitíðinni færðu að vita það;
  endurnýjaðu síðuna til að sjá stöðu keyrslunnar. Keyrsla með fleiri en eitt skref af gerðinni
  **Bíða eftir staðfestingu** þarf svar við hverju þeirra.
- Svarið gefur manneskja, eða aðstoðarmaður fyrir hennar hönd. Keðjuskref eða bakgrunnsverk getur
  ekki svarað.

:::tip[Dæmi um fyrirmæli]

„Hafnaðu þessari keyrslu. Ástæðan er að einn viðskiptamann vantar í skrána.“

:::

Eftir **Staðfesta**:

- Keyrslan heldur áfram með skrefinu í **Næsta skref (árangur)**, með gildunum sem hún hafði safnað.
  Skrefin á undan biðinni keyra ekki aftur.
- Geymdu skrárnar fara aftur í tímabundna geymslu Bifrastar með nýjum tilvísunum. Þær eru óbreyttar, nema
  [breytanleg skrá](#remove-lines) þar sem línur voru fjarlægðar eða þeim breytt.
  Keyrslan notar nýju tilvísanirnar í öllum síðari skrefum. Eftir það eru skrárnar geymdar jafn lengi
  og aðrar skrár í tímabundinni geymslu.
- Í Business Central heldur keyrslan áfram sem bakgrunnsverk þegar þú mátt stofna
  vinnsluraðarfærslur. Annars, eða þegar síðara skref afritar gögn meðan kveikt er á uppsetningarham,
  segja skilaboð þér að hún haldi áfram í þinni eigin setu.
- Með aðstoðarmanni heldur keyrslan áfram á meðan aðstoðarmaðurinn bíður, eða sem bakgrunnsverk
  þegar þú biður um það.
- Staðfestingu er hafnað þegar keðjunni var breytt meðan keyrslan beið. Hafnaðu keyrslunni, eða láttu
  hana renna út, og ræstu nýja.

Eftir **Hafna** hefur keyrslan stöðuna _Hafnað_, ekkert síðara skref keyrir og geymdu skránum er eytt.
Aðstoðarmaður getur skráð ástæðu með svarinu, allt að 2.048 stafi. **Staðfesta** og **Hafna** í
Business Central skrá enga ástæðu.

Þegar tíminn er liðinn getur enginn staðfest keyrsluna. Næst þegar stjórnunarvinnsla Bifröst stjórnandans keyrir,
eða þegar einhver reynir að svara, er keyrslunni lokað með stöðuna _Hætt við_. **Villuboð** segja þá hvenær
staðfestingin rann út, ekkert síðara skref keyrir og geymdu skránum er eytt.

Ef setunni sem heldur staðfestri keyrslu áfram lýkur áður en keyrslunni lýkur mistekst keyrslan og hún
er ekki ræst aftur af sjálfu sér. Lestu atburðaskrá skrefa og athugaðu færslurnar áður en þú ræsir nýja
keyrslu.

Svarið er geymt með keyrslunni: hver svaraði, hvenær, ástæðan og hvaðan svarið kom. Í atburðaskrá skrefa
kemur einnig fram hver staðfesti keyrsluna, hvenær og hver ræsti hana. Sjá
**Svar við staðfestingu** á [Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/).
Það er geymt jafn lengi og keyrslan. Varðveisluregla fyrir keyrsluskrána sleppir keyrslum sem bíða
staðfestingar og eyðir keyrslu sem hefur verið svarað eins og hverri annarri keyrslu.

### Leyfa lesandanum að breyta línum {#change-lines}

Staðfestingarskref getur sýnt lista sem fyrra skref undirbjó og leyft lesandanum að leiðrétta hann áður en
keyrslan heldur áfram, til dæmis fjárhagslykilinn á hverri línu innkaupareiknings.

1. Skrifaðu í **Breytanlegur listi** slóðina að listanum í vinnusvæði keðjunnar, til dæmis `@50.result`.
   Fjöldi lína er ekki takmarkaður, en við mælum með mest 5.000 línum hér og 10.000 í [skrá](#remove-lines).
2. Skrifaðu í **Lykill línu** heiti eigindarinnar sem auðkennir línu, til dæmis þeirrar sem geymir
   línunúmerið. Hver lína þarf sitt eigið gildi.
3. Tilgreindu í **Breytanlegar eigindir** þær eigindir sem má breyta, aðskildar með kommum, til dæmis þær
   sem geyma reikningsnúmerið, víddargildið og lýsinguna. Engu öðru er hægt að breyta og ekki er hægt að bæta við línum.
   Tilgreindu í **Sýndar eigindir** það sem lesandinn þarf að sjá án þess að breyta því, til dæmis upphæðina.
4. Láttu síðari skref lesa staðfestu línurnar úr staðfestingarskrefinu: `@60.data` þegar skrefið er númer
   60. Skrefið sem undirbjó listann heldur upphaflegu línunum.
5. Veldu **Sannreyna** á spjaldinu.

Skref á eftir staðfestingunni ætti alltaf að athuga að fjárhagslyklarnir og víddargildin séu til, því breyta
má línu í hvaða gildi sem er af réttri tegund. Ef í lagi er að skjal verði til fyrir staðfestinguna er betra
að búa til drög að skjali sem notandinn leiðréttir í Business Central.

Veldu keyrsluna í **Keyrsluskrá keðju** meðan hún bíður, eða opnaðu spjald hennar, og veldu **Tilbúnar línur**.
Breytt gildi er feitletrað og í lit. Veldu hnappinn í reitnum til að sjá upphaflega gildið. Ef eigindirnar
eru fleiri en tíu sýna **Næstu dálkar** og **Fyrri dálkar** hinar. Síðan sýnir fyrst sýndu eigindirnar, síðan
þær sem má breyta og loks lykil línu. Fyrir ofan línurnar sést hve margar línur eru eftir og, þegar skrefið er
með **Samtölueigind**, samtölurnar.

Til að finna línur skaltu skrifa texta í **Leita** eða afmarka í dálkfyrirsögn; afmörkunarglugginn kallar dálkana
Dálk 1 til Dálk 10. Leit, afmarkanir og röðun nota textann sem sést, svo afmörkun á upphæðabil virkar ekki eins og á
tölu. **Næstu dálkar** og **Fyrri dálkar** hreinsa leitina og afmarkanir á dálkunum.

Veldu **Í lagi** til að vista breytingarnar; keyrslan bíður áfram. **Staðfesta** opnar sömu línur aftur: veldu
**Í lagi** til að vista síðustu breytingar og staðfesta keyrsluna, eða **Hætta við** til að láta hana bíða áfram.
Ef annar notandi breytir línunum meðan þú ert með síðuna opna opnast hún aftur með nýjustu línunum og þínum breytingum
ofan á og nefnir gildin sem þið breyttuð bæði: yfirfarðu línurnar og veldu aftur **Í lagi**.

Notandinn sem ræsti keyrsluna getur breytt línunum, líka með aðstoðarmanni. Á síðunni getur notandi með
heimildasamstæðuna **Bifröst staðfesta tilbúnar keyrslur** einnig breytt þeim. Hver breyting gefur listanum
nýja útgáfu. Ef annar hefur breytt línunum eftir að þær voru lesnar er breytingu með aðstoðarmanni, eða
staðfestingu án þinna eigin breytinga, hafnað og keyrslan bíður enn: lestu línurnar fyrst aftur.

Atburðaskrá skrefa geymir upphaflegu línurnar og hverja breytingu: gamla gildið, nýja gildið, notandann og
tímann. Hún geymir líka hverja línu sem var fjarlægð eða sett aftur inn, með notandanum og tímanum. Í stillingunum fyrir línurnar er ekki hægt að tilgreina eigind með heiti sem inniheldur
orð á borð við password, secret, credential eða apikey, því gildi hennar er hulið. **Sannreyna** segir frá því.

### Leyfa lesandanum að taka línur úr skrá {#remove-lines}

Staðfestingarskref getur líka sýnt línurnar í skrá sem fyrra skref bjó til og leyft lesandanum að taka sumar þeirra
út. Greiðsluskrá er algengasta dæmið: lesandinn fjarlægir þær greiðslur sem á ekki að senda og staðfestir hinar.

1. Skrifaðu í **Breytanleg skrá** slóðina í vinnusvæðinu að skránni sem fyrra skrefið útbjó. Skráin verður að
   vera JSON. Hún er geymd með keyrslunni og þarf ekki líka að vera í **Skrár til staðfestingar**.
2. Skrifaðu í **Breytanlegur listi** heiti listans í skránni, til dæmis `rows`. Hafðu reitinn auðan þegar skráin er
   sjálf listinn.
3. Skrifaðu í **Lykill línu** heiti eigindarinnar sem auðkennir línu. Í greiðsluskrá úr Bifröst Ísland Fjárstýringu er
   það `JournalLineId`.
4. Kveiktu á **Fjarlægja má línur**. Þá má **Breytanlegar eigindir** vera autt, svo aðeins sé hægt að taka út heilar
   línur.
5. Tilgreindu í **Sýndar eigindir** það sem lesandinn þarf að sjá, til dæmis viðtakanda, reikning, upphæð og
   gjalddaga, og upphæðina í **Samtölueigind**.
6. Veldu **Sannreyna** á spjaldinu.

**Fjarlægja má línur** virkar líka fyrir lista í vinnusvæðinu, án skrár.

Keyrslan mistekst áður en hún bíður ef skráin er ekki JSON með þeim lista, ef eigind sem er tilgreind í **Sýndar
eigindir**, **Samtölueigind** eða **Samtala eftir** er ekki í neinni línu lista sem hefur línur, eða ef gildi í
**Samtölueigind** er ekki tala eða tölurnar eru of stórar til að leggja saman.

Veldu línur á síðunni **Tilbúnar línur** og síðan **Fjarlægja línur**. Fjarlægð lína er áfram í listanum með stöðuna
_Fjarlægð_ þar til keyrslan er staðfest og **Setja línur aftur inn** skilar henni. Breytingar á línu sem þú hefur
ekki vistað eru ekki vistaðar ef línan er enn fjarlægð þegar þú velur **Í lagi**. Ef allar línur eru fjarlægðar er ekki hægt að staðfesta keyrsluna:
settu línu aftur inn eða hafnaðu keyrslunni.

**Staðfesta** býr til nýja skrá með línunum sem eftir eru, í sömu röð, og breyttu gildunum, og síðari skref nota
þá skrá. Skrá sem var ekki
breytt helst nákvæmlega eins. Allt utan listans helst óbreytt, svo fjöldi eða samtala annars staðar í skránni er ekki
reiknuð aftur. Í breyttri skrá getur tala verið skrifuð á annan hátt og tala með fleiri en um 15 tölustafi getur misst
tölustafi, líka í línu sem enginn breytti: geymdu slík gildi sem texta. Síðari skref lesa línurnar sem eftir eru í `@30.data` og þær fjarlægðu í
`@30.removed` þegar staðfestingarskrefið er númer 30.

Engu er skilað til baka í færslurnar sem skráin var búin til úr. Fjarlægð greiðsla heldur færslubókarlínunni sinni og
kemur með næsta útflutningi.

### Dæmi: yfirfara skrá og telja síðan raðir hennar {#example-review-a-file}

Keðja til að prófa skrefið með, í sýnifyrirtæki:

1. Fyrsta skrefið les þrjá viðskiptamenn.
2. Annað skrefið vistar raðirnar í skrá í tímabundinni geymslu.
3. Skref af gerðinni **Bíða eftir staðfestingu** tilgreinir þá skrá í **Skrár til staðfestingar** og
   rennur út eftir 24 klukkustundir.
4. Eftir staðfestinguna les næsta skref skrána aftur og tvö skref af gerðinni **Umbreyting** breyta
   henni í raðir og telja þær. Fjöldinn er 3.

Ekkert er sent eða bókað. Ef þú hafnar keyrslunni keyrir ekkert skrefanna á eftir biðinni.

## Staðfesta út frá forskoðun {#confirm-from-a-preview}

Skref getur staðfest aðgerð sjálfkrafa út frá fjöldanum í forskoðun hennar. Þannig getur tímasett keðja
haldið áfram innan marka sem þú hefur valið, án þess að bíða eftir að einhver staðfesti hverja keyrslu.
Hér er engin manneskja spurð; sjá [Bíða eftir staðfestingu](#wait-for-confirmation) til að láta manneskju
staðfesta.

1. Láttu aðstoðarmanninn stilla beiðni skrefsins (gerð **Skilaboð**) þannig að hún staðfesti út frá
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

- **Uppbygging skrefsins:** **Athugun** sem endurtekur sig fyrir hverja færslu fyrra skrefs, þar sem **Upprunaskref ítrunar** og **Slóð fylkis til ítrunar** vísa á færslur þess skrefs. Árangursskilyrðin eru að svarið barst, að svarið passaði við umbeðið form og að úrskurðurinn sé „stenst“.
- **Hvað hver niðurstaða þýðir:** „stenst“ þýðir að hluturinn tókst. „Stenst ekki“ eða „óvíst“ þýðir að hluturinn er athugaður og þarfnast athygli: athugunin svaraði nei og keyrslan mistekst ekki. Ef líkanið gat ekki keyrt er hluturinn villa og telst misbrestur keyrslunnar.
- **Geymdu niðurstöðurnar:** notaðu **Niðurstöðuskráningarslóðir** til að geyma úrskurðinn og athugasemdirnar, og ástæðu þess að keyrsla stöðvaðist, fyrir hvern hlut.
- **Skýrðu frá fjölda:** taktu fjölda hluta eftir niðurstöðu úr talningu skrefsins í skýrslu keyrslunnar. **Slóðir samantektar** á endurteknu skrefi geyma aðeins síðasta hlutinn.
- **Hugaðu að kostnaði:** hver hlutur er ein keyrsla líkans og hver uppflettun sem hún gerir er talin skilaboð (sjá [Notkun og reikningsfærsla](/licensing/usage-and-billing/)). Kostnaðurinn vex með fjölda færslna sem fyrra skrefið les, svo takmarkaðu það sem það les.
- **Keyrðu án tímamarka:** keyrsla sem er ræst með **Keyra núna**, samkvæmt tímaáætlun eða með því að setja hana í biðröð hefur engin tímamörk biðlara. Aðstoðarmaður eða kerfi sem ræsir keðju og bíður eftir svari getur farið yfir tímamörk fyrst; fyrir langar keyrslur ætti það að setja keðjuna í biðröð í stað þess að bíða.
- **Öruggt að tímasetja:** úrskurðarkeðja skrifar ekkert og er því óhætt að tímasetja hana þegar þú hefur prófað hana. Keðja sem bregst við úrskurðinum bætir við eigin skrifskrefi, sem þú stýrir sérstaklega.
- **Fyrir aðstoðarmann:** aðstoðarmaður sem er tengdur Bifröst les uppsettar aðgerðir og dæmi þeirra í beinni með `list_domains`, `describe_domains` og `describe_message_type`.

## Keyra aðra keðju úr skrefi {#run-another-playbook}

Skref af gerðinni **Skilaboð** getur keyrt aðra keðju og beðið þar til henni lýkur. Aðstoðarmaðurinn þinn getur sett slíkt skref upp.

- **Hver keðja er með sín eigin gildi:** keðjan sem er keyrð sér ekki gildi keðjunnar sem kallar á hana, aðeins beiðnina sem skrefið sendir. Keðjan sem kallar heldur gildunum sem hún hefur geymt, hver sem útkoman er.
- **Lesa niðurstöðuna:** síðari skref lesa niðurstöðuna úr svari skrefsins. Tilgreindu hvað á að geyma í **Niðurstöðuskráningarslóðir**.
- **Þegar keðjan sem er keyrð mistekst:** keyrslu keðjunnar sem kallar lýkur þá líka með stöðuna _Mistókst_, jafnvel þótt skrefið sjálft sé með stöðuna _Lokið_ eða sé **Athugun** sem svaraði já. **Villuboð** á línu skrefsins í [Atburðaskrá keðjuskrefa](/help/orchestrator/playbook-step-logs/) gefa ástæðuna. Ef skrefið mistekst vegna eigin árangursskilyrðis nefna **Villuboð** skilyrðið og gefa síðan villu keðjunnar sem var keyrð. Ef keðjunni sem er keyrð lauk með skrefinu **Stöðva með villu** mistekst skrefið með sama texta og fylgir leið sinni fyrir misbrest. Skref sem endurtekur sig fyrir hvern hlut heldur áfram með hina hlutina. **Stöðva við villu hlutar** stöðvar það aðeins við hlut þar sem skrefið sjálft mistekst: vegna eigin árangursskilyrðis eða vegna þess að keðjunni sem var keyrð lauk með skrefinu **Stöðva með villu**.
- **Þegar slík villa á ekki að telja:** kveiktu á **Undanskilja frá stöðu keyrslu** á skrefinu.

## Vista samhæf skref saman {#commit-after-step}

**Bóka eftir skref** er sjálfgefið virkt: hvert skref vistar breytingar sínar áður en næsta skref keyrir. Slökktu aðeins þegar samfelld samhæf skref af gerðinni **Skilaboð** þurfa að takast saman fyrir hvern hlut. Síðasta skref hópsins hefur stillinguna virka. Ef skref eða árangursskilyrði þess bregst eru breytingar hópsins fyrir þann hlut afturkallaðar; fyrri skref eru skráð sem afturkölluð og síðari skref sem ókeyrð. Aðrir hlutir fylgja stilltri villumeðhöndlun.

Ekki má hópa bókunaraðgerðir, aðgerðir sem vista sjálfar eða aðgerðir án skilgreindra áhrifa. Skref hópsins þurfa sömu ítrun og mega ekki vera innan síðuskipts hluta. Skref þar sem **Bóka eftir skref** er óvirkt þurfa að hafa báða næsta-skrefs reiti núll; síðasta skrefið ákveður leiðir hópsins við árangur og mistök. Síðasta virka skrefið verður að vista. Veldu **Sannreyna** fyrir keyrslu og leystu úr ábendingum.

## Eyða óvirkum skrefum {#delete-disabled-steps}

Veldu **Eyða óvirkum skrefum** í **Skref** og yfirfarðu fjölda og skrefanúmer áður en þú staðfestir. Skilyrðum og umbreytingum þessara skrefa er eytt; keyrslusagan helst. Aðgerðin tengir gildar leiðir aftur en hafnar lykkjum og tilvísunum í niðurstöður sem yrðu fjarlægðar. Lagaðu þær tilvísanir og sannreyndu keðjuna áður en þú reynir aftur.

![Staðfesting sýnir óvirka skrefið sem á að eyða](/img/guides/is-is/orchestrator-delete-disabled-release.png)
