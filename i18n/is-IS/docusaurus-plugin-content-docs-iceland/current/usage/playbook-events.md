---
title: "Ræsa keðju þegar staða skila breytist"
sidebar_position: 14
description: "Láttu keðju ræsast þegar virðisaukaskattsskýrsla, staðgreiðsluskilagrein, skil á fjármagnstekjuskatti, iðgjaldaskilagrein eða gagnaskil fá nýja stöðu: hvenær hver atburður verður, hvaða gildi fylgja honum og dæmi um síu."
---

Þessar leiðbeiningar eru fyrir kerfisstjórann sem vill að keðja ræsist sjálf þegar staða skila breytist,
til dæmis þegar virðisaukaskattsskýrslu hefur verið skilað eða innheimtuaðili hefur hafnað
iðgjaldaskilagrein. Að þeim loknum veistu hvaða atburð á að velja, hvenær hann verður, hvað keðjan fær með
honum og hvernig þú síar hann.

Þú þarft Bifröst stjórnanda auk Bifröst Ísland. Hvernig línan sjálf er búin til, skref fyrir skref, er í
[Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/#set-up-a-line).

## Atburðirnir fimm {#the-events}

Veldu atburðinn í **Atburður** á línunni. Dæmið um síu fer í **Töflusía**.

| Atburður | Skilin | Dæmi um síu | Keðjan ræsist þá þegar |
|---|---|---|---|
| **Staða virðisaukaskattsskýrslu breytt** | Virðisaukaskattsskýrsla til Skattsins | **Staða** er **Skilað** | virðisaukaskattsskýrslu hefur verið skilað |
| **Staða staðgreiðsluskila breytt** | Staðgreiðsluskilagrein mánaðarins til Skattsins | **Staða** er **Skilað** | staðgreiðsluskilagrein hefur verið skilað |
| **Staða fjármagnstekjuskattskila breytt** | Skil á fjármagnstekjuskatti til Skattsins | **Staða** er **Skilað** | fjármagnstekjuskatti hefur verið skilað |
| **Staða iðgjaldaskila breytt** | Iðgjaldaskilagrein til lífeyrissjóðs, stéttarfélags eða annars innheimtuaðila | **Staða** er **Villa** | innheimtuaðili hefur hafnað skilagrein eða synjað um aðgang |
| **Staða gagnaskila breytt** | [Gagnaskil](/iceland/usage/gagnaskil/) til Skattsins, til dæmis launamiðar | **Staða** er **Sent** | gagnaskil hafa verið send |

Án síu ræsist keðjan við hverja stöðubreytingu á þeirri tegund skila.

## Hvenær atburður verður {#when-an-event-is-reported}

Atburður verður þegar staða skila sem eru þegar til hefur breyst og breytingin hefur verið vistuð. Hver skil
sem skipta um stöðu gefa einn atburð, með endanlegri stöðu. Ein aðgerð getur breytt stöðunni á fleiri en einni skýrslu:
þegar virðisaukaskattstímabil er sótt aftur til Skattsins kemur til dæmis einn atburður fyrir hverja skýrslu
sem er bakfærð.

Tvær beiðnir eru undantekning og gefa tvo atburði fyrir sömu skil. Staðgreiðsluskilagrein sem er villuprófuð og
skilað í sömu beiðni gefur fyrst atburð með stöðunni **Staðfest** og síðan annan með **Skilað**. Staðfest
virðisaukaskattsskýrsla sem er villuprófuð aftur með breyttum fjárhæðum gefur fyrst atburð með stöðunni **Opið** og
síðan, ef engar villur finnast, annan með **Staðfest**.

| Atburður | Verður þegar |
|---|---|
| **Staða virðisaukaskattsskýrslu breytt** | skýrslan er villuprófuð án villna (staðan verður **Staðfest**) eða henni skilað, hún er bakfærð af því að hún var leiðrétt eða sótt aftur, eða hún opnast aftur af því að fjárhæðum var breytt, sendingu hennar var eytt úr prófunarumhverfi Skattsins eða Skatturinn hafnaði henni þegar hún var villuprófuð aftur |
| **Staða staðgreiðsluskila breytt** | skilagreinin er villuprófuð án villna (staðan verður **Staðfest**), henni skilað eða hún opnuð aftur |
| **Staða fjármagnstekjuskattskila breytt** | fjármagnstekjuskatti er skilað eða skilin opnuð aftur |
| **Staða iðgjaldaskila breytt** | innheimtuaðilinn samþykkir skilagreinina eða hafnar henni, ekkert nothæft svar berst, skilagreinin er bakfærð, hún er merkt sem skilað með öðrum hætti eða hún er opnuð aftur |
| **Staða gagnaskila breytt** | gagnaskilin eru staðfest villulaus eða send, eða þau verða aftur að drögum af því að þeim var breytt |

Þetta gefur engan atburð:

- Ný skil eru stofnuð eða eldri skil flutt inn.
- Aðgerð skilur stöðuna eftir óbreytta, til dæmis þegar villuprófun virðisaukaskattsskýrslu eða
  staðgreiðsluskilagreinar finnur villur
  eða þegar gagnaskil eru villuprófuð í gegnum aðstoðarmanninn.
- Drögum að gagnaskilum er eytt.

Keðjan keyrir alltaf í bakgrunni (**Í bakgrunni**), sem notandinn sem breytti stöðunni með aðgerð sinni. Sá
notandi þarf `BIFROST EventUse ori` (sjá [Hver getur sett þetta upp](/orchestrator/usage/playbook-events/#who-can-set-it-up)),
réttindi til að keyra keðjur og réttindi að því sem keðjan gerir. Ef keðjan getur ekki ræst eða mistekst á
leiðinni eru skilin hvorki stöðvuð né tafin; sjá
[Í bakgrunni eða strax](/orchestrator/usage/playbook-events/#in-the-background-or-at-once).

Á þessu er ein undantekning. Ef forrit sem tekur við atburðinum gefur villu sem það meðhöndlar ekki sjálft fer
niðurstaðan eftir því hvað breytti stöðunni:

- **Beiðni sem ekki er hægt að afturkalla**: Skatturinn hefur tekið við skilunum, sendingu þeirra var eytt úr
  prófunarumhverfi Skattsins, eða iðgjaldaskilagrein var send innheimtuaðila eða beðið var um bakfærslu hennar,
  líka þegar ekkert nothæft svar barst (staðan er þá **Óþekkt**). Nýja staðan er vistuð og villan fylgir svarinu
  sem þú færð. Ekki senda skilin aftur vegna þessarar villu. Atburðurinn kemur ekki aftur. Kannaðu því hvort
  keðjan fór af stað og keyrðu hana handvirkt ef svo er ekki.
- **Allar aðrar breytingar**, til dæmis þegar skil eru villuprófuð eða opnuð aftur. Þú færð villu og nýja staðan
  er ekki vistuð.

Leiðréttu orsökina, eða slökktu á línunni fyrir atburðinn á **Keðjuatburðir Bifrastar**.

### Iðgjaldaskilagreinar án svars {#returns-without-an-answer}

Iðgjaldaskilagrein gefur einn atburð, eftir að innheimtuaðilinn hefur svarað. Ef ekkert nothæft svar barst er
nýja staðan **Óþekkt**. Ef lotan stöðvast á meðan verið er að senda skilagreinina verður staðan líka áfram
**Óþekkt**, en þá kemur enginn atburður. Treystu því ekki á keðju eina til að finna þessar skilagreinar.

Þegar þú [skráir síðar svar innheimtuaðilans um bakfærslu](/iceland/usage/skilagrein/#record-the-answer-after-an-unknown-reversal) verður atburður með nýju stöðunni. Það gefur engan
atburð að opna óþekkta sendingu aftur sem nýtt uppkast. Hvað á að gera við slíka skilagrein er í
[Þegar niðurstaðan er óþekkt](/iceland/usage/skilagrein/#when-the-outcome-is-unknown).

## Gildin sem keðja getur notað {#the-values}

| Gildi | Hvaða atburðir | Hvað það segir |
|---|---|---|
| Staða fyrir | Allir fimm | Staðan sem skilin höfðu |
| Staða eftir | Allir fimm | Staðan sem skilin hafa núna |
| Ástæða | Allir fimm | Hvers vegna staðan breyttist. Oft tóm |
| Tegund skila | Virðisaukaskattur, staðgreiðsla og fjármagnstekjuskattur | Hvaða skattskil þetta eru |
| Kvittunarnúmer | Staðgreiðsla og fjármagnstekjuskattur | Kvittunarnúmer skilanna, aðeins þegar það er til |
| Tegund gagnaskila | Gagnaskil | Til dæmis launamiði eða verktakamiði |
| Tekjuár | Gagnaskil | Árið sem gagnaskilin eru fyrir |

Auk þessara gilda fær keðjan það sem fylgir öllum atburðum: hvaða atburður þetta var, hvenær hann varð, hver
olli honum og hvaða skil hann varðar. Ef kveikt er á **Senda aðeins færibreyturnar** á línunni fær hún aðeins
færibreytur línunnar.

Ástæðan segir hvort skilin voru opnuð aftur, fjárhæðum þeirra breytt, þau leiðrétt, þau sótt aftur, sendingu þeirra
eytt, þeim hafnað, aðgangi synjað eða ekkert svar barst. Þegar skil eru staðfest, send eða samþykkt á venjulegan hátt
er ástæðan tóm. Hún er líka tóm þegar iðgjaldaskilagrein er bakfærð eða merkt sem skilað með öðrum hætti.

**Sjáðu nákvæm heiti með Forskoða.** Veldu **Forskoða** á línunni til að sjá gildin og nákvæm heiti þeirra,
þegar fyrirtækið á skil sem henta sem dæmi. Fram að því er svarið „Atburðurinn hefur ekkert dæmi að sýna enn.“
Ef þú mátt ekki lesa þá tegund skila segir villan frá því og nefnir töfluna sem þig vantar lesheimild á.
Forskoðunin sleppir kvittunarnúmerinu þegar dæmið hefur ekkert, og ástæðan er þar alltaf tóm.

**Gildin eru ekki þýdd.** Stöðurnar og tegund gagnaskila berast keðjunni sem föst heiti, þau sömu á öllum
tungumálum. Stöðurnar eru á ensku, líka þegar Business Central er á íslensku. Skref sem ber stöðuna saman við
„Skilað“ finnur því aldrei samsvörun; notaðu heitið sem **Forskoða** sýnir. Sían á línunni er annars eðlis: þar
velur þú stöðuna eins og þú sérð hana í Business Central.

## Næst {#next}

- [Setja upp línuna, forskoða hana og kveikja á henni](/orchestrator/usage/playbook-events/#set-up-a-line)
- [Búa til og keyra keðjur](/orchestrator/usage/playbooks/)
