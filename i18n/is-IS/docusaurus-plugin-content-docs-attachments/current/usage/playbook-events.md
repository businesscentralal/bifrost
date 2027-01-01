---
title: "Ræsa keðju út frá skrá eða innflutningi"
sidebar_position: 5
description: "Tveir atburðir í Bifröst Attachments geta ræst keðju: skrá sem Bifröst hefur skrifað í geymslutengingu og innflutningur gagnaskipta sem er lokið."
---

Þessar leiðbeiningar eiga við þegar keðja á að ræsast sjálf af því að Bifröst hefur vistað skrá í geymslu eða lokið innflutningi gagnaskipta. Þær eru fyrir kerfisstjórann sem setur atburðina upp og þann sem smíðar keðjuna.

Þú þarft Bifröst Attachments, Bifröst stjórnanda og keðju sem virkar þegar þú keyrir hana handvirkt. Í [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/#set-up-a-line) er lýst hvernig þú setur upp línu fyrir atburð, forskoðar hana og kveikir á henni. Hér er aðeins lýst því sem á sérstaklega við um atburðina úr Attachments.

## Atburðirnir tveir {#the-two-events}

Veldu annan þessara atburða í reitnum **Atburður** á síðunni **Keðjuatburðir Bifrastar**. Taflan sýnir hvað keðjan fær með hvorum atburði og dæmi um síu í **Töflusía**.

| Atburður | Það sem keðjan fær | Dæmi um síu |
|---|---|---|
| **Skrá barst** | Kóða geymslutengingarinnar, slóð og heiti skrárinnar, efnisgerð hennar og stærð þegar hún er þekkt | **Kóði** = GUIDE-TEST |
| **Innflutningi gagnaskipta lokið** | Færslunúmer, skilgreiningu gagnaskipta, fjölda lína, niðurstöðu og ástæðu ef vinnslan mistókst | **Skilgreiningarkóði gagnaskipta** = GUIDE-RATES |

Innihald skrárinnar fylgir hvorugum atburðinum.

### Skrá barst {#file-arrived}

Atburðurinn kemur í hvert sinn sem Bifröst hefur skrifað skrá í geymslutengingu:

- skrá er vistuð, afrituð eða færð
- upphleðslu í hlutum er lokið og skráin er geymd í geymslunni
- innihald viðhengis er flutt í geymslu
- útflutningur skrifar skrána sína í geymslu

:::warning[Aðeins skrár sem Bifröst skrifar]
Skrá sem notandi eða annað kerfi setur í geymslureikninginn gefur engan atburð. Fyrir slíkar skrár skaltu láta tímasetta keðju lista möppuna. Viðhengi sem er geymt í Business Central gefur heldur engan atburð; notaðu færsluatburð fyrir það.
:::

Efnisgerðin er fundin út frá skráarendingunni. Stærðin fylgir ekki þegar skrá er afrituð eða færð.

### Innflutningi gagnaskipta lokið {#data-exchange-import-finished}

Atburðurinn kemur þegar skrá hefur verið flutt inn í gagnaskiptafærslu í gegnum Bifröst. Niðurstaðan segir hve langt innflutningurinn komst:

| Niðurstaða | Merking |
|---|---|
| Imported | Skráin er komin í færsluna. Ekki var beðið um vinnslu. |
| Processed | Vinnslunni er lokið og engin línuskilgreining með vörpunum er eftir. |
| PartlyProcessed | Unnið hefur verið úr að minnsta kosti einni línuskilgreiningu og aðrar eru eftir. |
| Failed | Vinnslan mistókst, eða gat ekki hafist þegar beðið var um hana með innflutningnum. Færslan er áfram til. |

Færsla sem er fyrst flutt inn og unnin síðar gefur atburð í hvert sinn: Imported og síðan Processed, PartlyProcessed eða Failed. Ef vinnslan hefst síðar en mistekst fær sá sem bað um hana einnig villuna og hægt er að vinna úr færslunni aftur.

Þetta gefur engan atburð:

- skrá sem ekki er hægt að lesa inn í færslu
- beiðni um að vinna úr færslu sem er hafnað áður en vinnslan hefst
- vinnsla sem mistekst í hópi skrefa sem verða öll að takast eða mistakast saman
- innflutningur sem Business Central gerir sjálft, einnig úr innkomnu skjali

## Hver þarf hvaða heimildasamstæðu {#permission-sets}

| Hver | Heimildasamstæða |
|---|---|
| Sá sem setur línuna upp | `BIFROST EventAdm ori`. Til að forskoða línuna einnig **Bifröst geymsla** fyrir **Skrá barst** eða **Bifröst gagnaskipti** fyrir **Innflutningi gagnaskipta lokið** |
| Sá sem breytir möppu og afmörkun skráarheitis á línu með **Skrá barst** | Einnig **Bifröst geymsla** (`BIFROST Attach ori`) |
| Notandinn sem veldur atburðinum | `BIFROST EventUse ori`, réttindi til að keyra keðjur og réttindi að því sem keðjan gerir. Fyrir vinnuna sjálfa: **Bifröst geymsla** fyrir skrár. Fyrir innflutning **Bifröst gagnaskipti** (`BIFROST DataExch ori`), réttindi í Business Central til að stofna gagnaskiptafærslur og, þegar unnið er úr færslunni, réttindi til að breyta töflunum sem hún skrifar í |

Keðjan keyrir sem notandinn sem olli atburðinum. Þegar tímasett verkferli skrifar skrána er það notandinn sem verkferlið keyrir sem. Sjá [Hver getur sett þetta upp](/orchestrator/usage/playbook-events/#who-can-set-it-up).

## Setja upp línu fyrir Skrá barst {#set-up-file-arrived}

1. Búðu til línu á **Keðjuatburðir Bifrastar** með atburðinum **Skrá barst** og keðjunni þinni.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu keðjuatburðarlínuna GUIDE-FILE sem ræsir keðjuna GUIDE-NOTIFY þegar CSV-skrá berst í möppuna inbox í geymslutengingunni GUIDE-TEST, og sýndu hvað hún myndi senda.“
   :::

2. Í **Töflusía** skaltu setja geymslutenginguna í **Kóði**. Án þess nær línan til allra geymslutenginga.
3. Veldu **Uppsetning** til að opna **Stillingar fyrir skrá sem barst** og afmarkaðu línuna við skrárnar sem þú átt við:

   | Reitur | Hlutverk |
   |---|---|
   | **Mappa** | Mappan sem skráin þarf að vera í, miðað við geymslutenginguna. Hafðu reitinn auðan til að byrja í rót tengingarinnar. |
   | **Taka með undirmöppur** | Tekur einnig skrár í undirmöppum. Kveikt er á þessu á nýrri línu. Ef slökkt er á því og **Mappa** er auð gilda aðeins skrár í rótinni. |
   | **Afmörkun skráarheitis** | Afmörkun á skráarheitinu án möppunnar, til dæmis `*.csv` eða `*.csv\|*.txt`. Hafðu reitinn auðan fyrir allar skrár. |

   Ekki er gerður greinarmunur á hástöfum og lágstöfum í möppunni og skráarheitinu.

4. Veldu **Forskoða** og hakaðu við **Virk** þegar forskoðunin sýnir það sem þú býst við.

:::warning[Skrifaðu niðurstöður í aðra möppu]
Ef keðjan skrifar skrá í möppu sem lína vaktar er það líka skrá sem barst og hún getur ræst aðrar keðjur. Láttu keðjuna skrifa í möppu sem engin lína vaktar.
:::

## Setja upp línu fyrir Innflutningi gagnaskipta lokið {#set-up-import-finished}

1. Búðu til línu með atburðinum **Innflutningi gagnaskipta lokið** og keðjunni þinni.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu keðjuatburðarlínuna GUIDE-IMPORT sem ræsir keðjuna GUIDE-NOTIFY þegar innflutningi með skilgreiningu gagnaskipta GUIDE-RATES er lokið, og sýndu hvað hún myndi senda.“
   :::

2. Í **Töflusía** skaltu setja skilgreininguna í **Skilgreiningarkóði gagnaskipta**. Þessi atburður hefur engar eigin stillingar.
3. Láttu fyrsta skref keðjunnar athuga niðurstöðuna, því að atburðurinn kemur líka þegar vinnslan mistókst eða þegar línuskilgreiningar eru eftir.
4. Veldu **Forskoða** og hakaðu við **Virk** þegar forskoðunin sýnir það sem þú býst við.

## Prófa línuna {#test-the-line}

Notaðu sandkassa, tengingu sem er ætluð til prófana og keðju sem les aðeins gögn.

1. **Skoðaðu forskoðunina.** Hún sýnir nákvæm heiti gildanna og keyrir ekkert. Hún þarf dæmi úr þinni eigin vinnu í gegnum Bifröst, og dæmið þarf að passa við síur línunnar:

   | Atburður | Dæmið sem forskoðunin notar |
   |---|---|
   | **Skrá barst** | Nýjasta viðhengið sem þú fluttir innihaldið úr í geymslu. Ef ekkert er til, skrá sem þú hlóðst upp í hlutum í gagnaskiptafærslu og geymdir í geymslunni. Skrá sem var aðeins vistuð nýtist ekki sem dæmi. |
   | **Innflutningi gagnaskipta lokið** | Nýjasti innflutningurinn þinn sem á enn færslu. Forskoðunin sýnir Imported, PartlyProcessed eða Processed, aldrei Failed. |

   :::tip[Dæmi um fyrirmæli]
   „Sýndu hvað atburðarlínan GUIDE-FILE myndi senda keðjunni sinni. Ef ekkert dæmi er til skaltu segja mér hvað vantar.“
   :::

2. **Kallaðu atburðinn fram.** Kveiktu á línunni og vistaðu litla nýja skrá sem passar við hana, eða flyttu slíka skrá inn.

   :::tip[Dæmi um fyrirmæli]
   „Vistaðu textaskrána guide-event.csv með línunni A;1 í möppunni inbox í GUIDE-TEST. Ekki skrifa yfir skrá sem er til.“
   :::

   :::tip[Dæmi um fyrirmæli]
   „Flyttu guide-event.csv úr möppunni inbox í GUIDE-TEST inn með GUIDE-RATES, án þess að vinna úr henni.“
   :::

3. **Athugaðu keyrsluna.** Hún fer af stað úr vinnsluröðinni, svo gefðu henni smástund. Skoðaðu **Síðasta keyrsla** og **Síðasta niðurstaða** á línunni og opnaðu keyrsluna í [keyrsluskrá keðja](/help/orchestrator/playbook-instances/).

   :::tip[Dæmi um fyrirmæli]
   „Ræsti atburðarlínan GUIDE-FILE keðjuna sína síðasta klukkutímann og hvernig lauk keyrslunni?“
   :::

4. **Prófaðu skrá sem á ekki að passa**, til dæmis í annarri möppu eða með annarri skráarendingu, og athugaðu að ekkert ræsist.
5. **Taktu til.** Slökktu á línunni og eyddu prófunarskránum og prófunarfærslunni.

## Áður en þú smíðar keðjuna {#before-you-build-the-playbook}

- **Niðurstaðan berst á ensku.** Keðjan fær Imported, Processed, PartlyProcessed eða Failed, líka þegar Business Central er á íslensku. Ástæðan er texti fyrir fólk, á tungumáli notandans, svo láttu keðjuna athuga niðurstöðuna en ekki ástæðuna.
- **Ástæðan inniheldur engin gildi úr skránni.** Þegar vinnslan mistekst fær keðjan að vita hvaða færsla mistókst og villukóðann, eða hvers vegna vinnslan gat ekki hafist. Opnaðu færsluna til að sjá meira.
- **Aðeins þessi gildi fylgja atburðinum.** Auk þeirra fær keðjan það sem fylgir öllum atburðum: hvaða atburður þetta var, hvenær hann varð, hver olli honum og hvaða færslu hann varðar. Ef kveikt er á **Senda aðeins færibreyturnar** á línunni fær hún aðeins færibreytur línunnar. Keðja sem þarf innihaldið les skrána eða færsluna.
- **Skráin getur verið farin.** Hún getur hafa verið færð, henni skipt út eða eytt áður en keðjan keyrir, svo láttu keðjuna athuga hvort hún er til.
- **Margar skrár gefa margar keyrslur.** Hver skrá gefur sinn eigin atburð og Bifröst stjórnandi slekkur á línu sem ræsist of oft; sjá [Slökkva á öllu](/orchestrator/usage/playbook-events/#turn-everything-off).

## Ef keðjan ræsist ekki eða mistekst {#if-the-playbook-cannot-start-or-fails}

Báðir atburðirnir keyra keðjuna alltaf í bakgrunni. Ef keðjan ræsist ekki eða mistekst á leiðinni er skráin samt vistuð og innflutningurinn stendur. Keyrsla sem mistekst er áfram í vinnsluröðinni með stöðuna Villa; sjá [Í bakgrunni eða strax](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). Ef ekki var hægt að setja keyrsluna í vinnsluröðina, til dæmis af því að notandann vantar `BIFROST EventUse ori`, er engin færsla þar.

Á þessu er ein undantekning: villa sem forritið sem tekur við atburðinum meðhöndlar ekki sjálft. Ef breytingar í Business Central eru enn óvistaðar þegar atburðurinn kemur stöðvar villan verkið og þær breytingar eru afturkallaðar. Þetta á við um innflutning, vinnslu færslu, upphleðslu í hlutum, flutning á innihaldi viðhengis í geymslu, útflutning gagnaskipta og allt sem er gert í hópi skrefa sem verða öll að takast eða mistakast saman. Skrá sem þegar var skrifuð verður eftir í geymslureikningnum. Leiðréttu orsökina, eða slökktu á línunni fyrir atburðinn á **Keðjuatburðir Bifrastar**, og reyndu aftur.

Ef verkferli skrifar skrá og aðrar breytingar þess eru síðan afturkallaðar ræsist engin keðja, en skráin verður eftir í geymslureikningnum.

## Næstu skref {#next-steps}

Lestu [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/) um reiti línunnar. Sjá [Skrár í aðstoðarmönnum og verkferlum](files-in-routines.md) og [Skilgreiningar og færslur gagnaskipta](data-exchange.md) um vinnuna sem gefur atburðina.
