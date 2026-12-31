---
title: "Ræsa keðju út frá verkefnavinnu"
sidebar_position: 4
description: "Þrír atburðir í Bifröst verkefnum geta ræst keðju: vettvangsheimsókn sem er lokið, eftirfylgnibeiðni sem fær nýja stöðu og notkunarlína tímaskýrslu sem fær nýja stöðu."
---

Þessar leiðbeiningar eiga við þegar keðja á að ræsast sjálf af því að eitthvað gerðist í verkefnavinnu: tæknimaður lauk heimsókn, eftirfylgnibeiðni var umbreytt eða notkun á tímaskýrslu var samþykkt. Þær eru fyrir kerfisstjórann sem setur atburðina upp og þann sem smíðar keðjuna.

Þú þarft Bifröst verkefni, Bifröst stjórnanda og keðju sem virkar þegar þú keyrir hana handvirkt. Í [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/#set-up-a-line) er lýst hvernig þú setur upp línu fyrir atburð, forskoðar hana og kveikir á henni. Hér er aðeins lýst því sem á sérstaklega við um atburðina úr Bifröst verkefnum.

## Atburðirnir þrír {#the-three-events}

Veldu einn þessara atburða í reitnum **Atburður** á síðunni **Keðjuatburðir Bifrastar**. Taflan sýnir hvað keðjan fær með hverjum atburði og dæmi um síu í **Töflusía**.

| Atburður | Það sem keðjan fær | Dæmi um síu |
|---|---|---|
| **Vettvangsheimsókn lokið** | Verkefni og verkhluta | **Verkefnisnr.** = GUIDE-P475 |
| **Stöðu eftirfylgnibeiðni breytt** | Stöðu fyrir breytingu, stöðu eftir breytingu, verkefni, verkhluta og verkhlutann sem beiðninni var umbreytt í | **Staða** = **Umbreytt** |
| **Stöðu notkunarlínu tímaskýrslu breytt** | Stöðu fyrir breytingu, stöðu eftir breytingu, verkefni og verkhluta | **Staða** = **Samþykkt** |

Enginn atburður er sendur ef eftirfylgnibeiðni eða notkunarlína heldur sömu stöðu.

### Vettvangsheimsókn lokið {#field-visit-completed}

Atburðurinn kemur einu sinni, þegar heimsókninni er lokið. Það gefur engan atburð að hefja heimsókn, stöðva hana, undirrita hana eða aflæsa henni.

### Stöðu eftirfylgnibeiðni breytt {#follow-up-request-status-changed}

Atburðurinn kemur þegar eftirfylgnibeiðni er stofnuð, henni umbreytt eða hafnað. Staðan fyrir breytingu er auð fyrir nýja beiðni, og verkhlutinn sem beiðninni var umbreytt í er auður þar til henni er umbreytt. Forskoðun umbreytingar gefur engan atburð.

### Stöðu notkunarlínu tímaskýrslu breytt {#time-sheet-usage-status-changed}

Notkunarlína geymir vörur, kílómetra eða aðra forðanotkun, ekki stundirnar á tímaskýrslunni. Atburðurinn kemur þegar notkunarlína:

- er skráð, einnig þegar hún kemur úr vettvangsheimsókn eða úr bíl tæknimannsins
- er send inn, samþykkt eða henni hafnað
- er flutt í færslubók eða bókuð
- fer aftur í **Samþykkt** af því að færslubókarlínu hennar var eytt fyrir bókun

Staðan fyrir breytingu er auð fyrir nýja línu. Verkefni og verkhluti eru auð þegar tímaskýrslulínan er ekki á verkefni, eða þegar notandinn sem gerði breytinguna má ekki lesa tímaskýrslur. Bakfærsla gefur engan atburð, því að línan er áfram **Bókað**. Forskoðun bókunar gefur heldur engan.

:::note[Ekki er hægt að sía notkun eftir verkefni]
Notkunarlína er ekki með reit fyrir verkefni og því er ekki hægt að sía þennan atburð eftir verkefni. Keðjan fær verkefnið með atburðinum og getur athugað það í skrefi.
:::

## Áður en þú smíðar keðjuna {#before-you-build-the-playbook}

- **Stöðurnar berast á ensku.** Keðjan fær stöðurnar á ensku, til dæmis Approved fyrir Samþykkt, líka þegar Business Central er á íslensku. Berðu saman við enska heitið í skrefunum. Sían á línunni er annað mál: hún notar reitinn **Staða** í færslunni.
- **Sían sér færsluna eins og hún var þegar atburðurinn varð.** Færslan getur hafa breyst aftur þegar keðjan keyrir, svo notaðu stöðuna sem kom með atburðinum.
- **Forskoða sýnir nákvæm heiti gildanna.** Til þess þarf hentuga færslu í fyrirtækinu: heimsókn sem er lokið, eftirfylgnibeiðni eða notkunarlínu.
- **Aðeins þessi gildi koma úr færslunni.** Auk þeirra fær keðjan það sem fylgir öllum atburðum: hvaða atburður þetta var, hvenær hann varð, hver olli honum og hvaða færslu hann varðar. Ef kveikt er á **Senda aðeins færibreyturnar** á línunni fær hún aðeins færibreytur línunnar. Nöfn, magn, minnispunktar og athugasemdir fylgja ekki atburðinum. Keðja sem þarf slíkar upplýsingar les færsluna.
- **Hver notkunarlína gefur sinn eigin atburð þegar hún er skráð og í hvert sinn sem staða hennar breytist.** Þegar margar notkunarlínur eru samþykktar eða bókaðar kemur einn atburður fyrir hverja þeirra, og Bifröst stjórnandi slekkur á atburðarlínunni eftir um 1000 keyrslur á klukkustund. Settu alltaf síu fyrir notkun.
- **Keðjan keyrir sem notandinn sem gerði breytinguna:** tæknimaðurinn, samþykkjandinn eða sá sem bókar færslubókina. Sá notandi þarf `BIFROST EventUse ori` (sjá [Hver getur sett þetta upp](/orchestrator/usage/playbook-events/#who-can-set-it-up)), réttindi til að keyra keðjur og réttindi að því sem keðjan gerir.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu keðjuatburðarlínuna GUIDE-VISIT sem ræsir keðjuna GUIDE-NOTIFY þegar vettvangsheimsókn á verkefni GUIDE-P475 er lokið, og sýndu hvað hún myndi senda.“
:::

## Ef keðjan ræsist ekki eða mistekst {#if-the-playbook-cannot-start-or-fails}

Atburðirnir þrír keyra keðjuna alltaf í bakgrunni. Ef keðjan ræsist ekki eða mistekst á leiðinni er notandinn ekki stöðvaður: heimsókninni er lokið, ákvörðun um beiðnina stendur og notkunin er samþykkt eða bókuð eins og venjulega. Keyrsla sem mistekst er áfram í vinnsluröðinni með stöðuna Villa, líka þegar notandann vantar réttindi til að keyra keðjur; sjá [Í bakgrunni eða strax](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). Ef ekki var hægt að setja keyrsluna í vinnsluröðina, til dæmis af því að notandann vantar `BIFROST EventUse ori`, er engin færsla þar.

Á þessu er ein undantekning. Ef forritið sem tekur við atburðinum gefur villu sem það meðhöndlar ekki sjálft fær notandinn villu og breytingin er afturkölluð, eða bókun færslubókarinnar stöðvast. Leiðréttu orsökina, eða slökktu á línunni fyrir atburðinn á **Keðjuatburðir Bifrastar**, og reyndu aftur.

## Næstu skref

Lestu [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/) til að setja upp línuna. Sjá [Vettvangsheimsóknir og eftirfylgni](field-service.md) og [Tímaskýrslur](time-sheets.md) um vinnuna sem gefur atburðina.
