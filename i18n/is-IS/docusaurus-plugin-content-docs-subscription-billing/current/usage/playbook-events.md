---
title: "Ræsa keðju út frá reikningskeyrslu"
sidebar_position: 4
description: "Tveir atburðir í Bifröst Subscription Billing geta ræst keðju: samningsreikningur eða kreditreikningur er stofnaður, og reikningskeyrsla viðskiptamannasamninga hefur stofnað skjölin sín."
---

Þessar leiðbeiningar eiga við þegar keðja á að ræsast sjálf af því að reikningskeyrsla stofnaði skjöl: til að yfirfara hvern nýjan samningsreikning eða láta vita að mánaðarlegu keyrslunni sé lokið. Þær eru fyrir kerfisstjórann sem setur atburðina upp og þann sem smíðar keðjuna.

Þú þarft Bifröst Subscription Billing, Bifröst stjórnanda og keðju sem virkar þegar þú keyrir hana handvirkt. Í [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/#set-up-a-line) er lýst hvernig þú setur upp línu fyrir atburð, forskoðar hana og kveikir á henni. Hér er aðeins lýst því sem á sérstaklega við um atburðina úr Subscription Billing.

## Atburðirnir tveir {#the-two-events}

Veldu annan þessara atburða í reitnum **Atburður** á síðunni **Keðjuatburðir Bifrastar**. Taflan sýnir hvað keðjan fær með hvorum atburði og dæmi um síu í **Töflusía**.

| Atburður | Það sem keðjan fær | Dæmi um síu |
|---|---|---|
| **Samningsreikningur stofnaður** | Samningsnúmerið, öll samningsnúmer á skjalinu og tegund skjalsins | **Selt-til - Viðskm.nr.** = GUIDE-C475 |
| **Reikningagerð samninga lokið** | Fjölda reikninga, fjölda kreditreikninga, númer skjalanna, hvort skjölin voru fleiri en listinn rúmar og hvort keyrslan bókar líka | Engin |

:::warning[Keyrsla sem bókar líka gefur aðeins atburðinn Reikningagerð samninga lokið]
Þegar reikningskeyrslan á líka að bóka skjölin kemur atburðurinn **Samningsreikningur stofnaður** ekki. **Reikningagerð samninga lokið** kemur einu sinni, á undan bókuninni.
:::

Báðir atburðirnir eiga við samninga viðskiptamanna. Ekki skiptir máli hvernig keyrslan var ræst: af síðum Subscription Billing, með sjálfvirkri reikningagerð eða í gegnum aðstoðarmann.

Þetta gefur engan atburð:

- forskoðun
- keyrsla sem stofnar ekkert skjal
- keyrsla sem mistekst á meðan hún stofnar skjöl; skjöl sem hún skildi eftir eru ekki heldur tilkynnt síðar
- reikningagerð fyrir samninga lánardrottna

### Samningsreikningur stofnaður {#contract-invoice-created}

Atburðurinn kemur einu sinni fyrir hvern óbókaðan sölureikning eða sölukreditreikning sem keyrslan stofnaði, þegar öll skjöl keyrslunnar eru tilbúin. Samningsnúmerið er autt þegar fleiri en einn samningur er á skjalinu; öll samningsnúmerin eru alltaf í listanum.

### Reikningagerð samninga lokið {#contract-billing-finished}

Atburðurinn kemur einu sinni fyrir hverja keyrslu sem stofnaði að minnsta kosti eitt skjal. Hann nær yfir alla keyrsluna og ekki er hægt að sía hann, svo að keðjan athugar gildin í skrefi. Listinn rúmar mest 100 skjalanúmer, í þeirri röð sem skjölin voru stofnuð. Fjöldi reikninga og kreditreikninga nær yfir öll skjöl keyrslunnar.

### Hvorn atburðinn á að velja {#which-event-to-choose}

Veldu **Samningsreikningur stofnaður** þegar keðjan vinnur með eitt skjal eða einn viðskiptamann og **Reikningagerð samninga lokið** þegar hún afgreiðir alla keyrsluna. Stór keyrsla gefur atburðinn **Samningsreikningur stofnaður** fyrir hvert skjal og Bifröst stjórnandi slekkur á línu sem ræsist of oft; sjá [Slökkva á öllu](/orchestrator/usage/playbook-events/#turn-everything-off).

## Áður en þú smíðar keðjuna {#before-you-build-the-playbook}

- **Stofnað er ekki sama og bókað.** **Reikningagerð samninga lokið** segir að skjöl hafi verið stofnuð. Ef keyrslan bókar líka getur skjal verið óbókað, í bókun eða bókað þegar keðjan ræsist. Leitaðu fyrst að óbókaða skjalinu og síðan að bókaða skjalinu sem er með það númer í **Úthlutað númer**.
- **Tegund skjalsins berst á ensku.** Keðjan fær Invoice fyrir reikning og Credit Memo fyrir kreditreikning, líka þegar Business Central er á íslensku. Berðu saman við enska heitið í skrefunum.
- **Forskoða sýnir nákvæm heiti gildanna.** Til þess þarf óbókaðan samningsreikning eða kreditreikning í fyrirtækinu sem þú mátt lesa, fyrir báða atburðina.
- **Aðeins þessi gildi koma úr reikningskeyrslunni.** Auk þeirra fær keðjan það sem fylgir öllum atburðum: hvaða atburður þetta var, hvenær hann varð og hver olli honum, og með **Samningsreikningur stofnaður** einnig hvaða skjal hann varðar. Ef kveikt er á **Senda aðeins færibreyturnar** á línunni fær hún aðeins færibreytur línunnar. Nöfn, upphæðir og línur fylgja ekki atburðinum. Keðja sem þarf slíkar upplýsingar les skjalið.
- **Keðjan keyrir sem notandinn sem keyrði reikningagerðina.** Í sjálfvirkri reikningagerð er það notandi verksins. Sá notandi þarf `BIFROST EventUse ori` (sjá [Hver getur sett þetta upp](/orchestrator/usage/playbook-events/#who-can-set-it-up)), réttindi til að keyra keðjur og réttindi að því sem keðjan gerir.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu keðjuatburðarlínuna GUIDE-SUBINV sem ræsir keðjuna GUIDE-NOTIFY þegar samningsreikningur er stofnaður fyrir viðskiptamann GUIDE-C475, og sýndu hvað hún myndi senda.“
:::

## Ef keðjan getur ekki ræst eða mistekst {#if-the-playbook-cannot-start-or-fails}

Báðir atburðirnir keyra keðjuna alltaf í bakgrunni. Ef keðjan getur ekki ræst eða mistekst á leiðinni er reikningskeyrslan ekki stöðvuð: skjölin eru stofnuð, og bókuð ef keyrslan bókar líka, eins og venjulega. Keyrsla sem mistekst er áfram í vinnsluröðinni með stöðuna Villa, líka þegar notandann vantar réttindi til að keyra keðjur; sjá [Í bakgrunni eða strax](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). Ef ekki var hægt að setja keyrsluna í vinnsluröðina, til dæmis af því að notandann vantar `BIFROST EventUse ori`, er engin færsla þar.

Á þessu er ein undantekning: forritið sem tekur við atburðinum gefur villu sem það meðhöndlar ekki sjálft. Þá fer það eftir keyrslunni og útgáfu Business Central hvað gerist:

| Reikningskeyrsla | Business Central 28.4 eða nýrri | Business Central 28.2 og 28.3 |
|---|---|---|
| Stofnar skjöl án þess að bóka þau | Keyrslan heldur áfram | Notandinn fær villu og keyrslan stöðvast |
| Bókar skjölin líka | Notandinn fær villu og keyrslan stöðvast | Notandinn fær villu og keyrslan stöðvast |

Ef keyrslan stöðvaðist skaltu athuga hvaða skjöl eru til áður en þú keyrir aftur. Leiðréttu orsökina, eða slökktu á línunni fyrir atburðinn á **Keðjuatburðir Bifrastar**.

## Næstu skref

Lestu [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/) til að setja upp línuna. Sjá [Reikningstillögur og reikningar](billing.md) um reikningskeyrsluna sem gefur atburðina.
