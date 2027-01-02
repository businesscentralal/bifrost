---
id: user-scenarios
title: "AppSource user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 8
description: "The scenarios Microsoft's validation team executes to certify this extension for AppSource."
---

**Útgefandi:** Origo
**Prófunarumhverfi:** Krefst prófunarauðkenna fyrir skjalaskiptanet, og aðstoðarmanns sem er tengdur við
Bifröst. Sjá „Prófunarauðkenni“ og „Aðstoðarmaður“ hér fyrir neðan.

---

## Prófunarauðkenni {#test-credentials}

Þessi viðbót skiptist á skjölum í gegnum skjalaskiptanet Advania, InExchange, Unimaze og Centara.

**Útvegið:** Prófunarauðkenni fyrir prófunarumhverfi Unimaze fyrir tvo prófunaraðila, sendanda og
viðtakanda, hvorn með þeirri kennitölu sem aðilinn er skráður með. Origo lætur þau fylgja umsókninni.
Auðkennin eru slegin inn í reitina **Notandanafn** og **Lykilorð eða API lykill** á síðunni
**Uppsetning skjalaskipta** og geymd í leyndarmálageymslu Bifröst; geymt lykilorð birtist aðeins sem
átta punktar. Netið finnur fyrirtækið eftir **Kennitala fyrirtækis** í **Fyrirtækjaupplýsingum**, svo sviðsmyndirnar skipta
henni á milli prófunaraðilanna tveggja.

Fyrir sviðsmynd 10 skal einnig **útvega** prófunarbiðlaraauðkenni og biðlaraleyndarmál fyrir
prófunarumhverfi Centara, fyrir prófunarfyrirtæki sem er skráð þar með kennitölu sinni, kennitölu
Peppol-þátttakanda sem getur tekið á móti reikningum, og að minnsta kosti einn prófunarreikning sem
bíður í innhólfi prófunarfyrirtækisins hjá Centara. Origo lætur þau fylgja umsókninni. Þau eru slegin
inn í reitina **Biðlaraauðkenni** og **Biðlaraleyndarmál**.

Peppol-kóðalistarnir krefjast engra auðkenna.

---

## Aðstoðarmaður {#ai-assistant}

Flestar sviðsmyndirnar eru keyrðar í gegnum aðstoðarmann (til dæmis Copilot, ChatGPT eða Claude) sem er
tengdur við prófunarumhverfið í gegnum Bifröst MCP-þjóninn, eins og lýst er í
[Tengdu aðstoðarmanninn](/setup/#connect-your-ai). Hver beiðni aðstoðarmannsins er skráð á síðunni
**Bifröst skilaboð** í Business Central, þar sem prófandinn getur skoðað stöðu hennar og niðurstöðu. Hvert
kall til skjalaskiptanets er líka skráð í **Annál beiðna**, með innskráningarupplýsingarnar faldar.

---

## Sviðsmynd 1: Uppsetning {#scenario-1-installation-and-setup}

**Svið:** Uppsetning og virkjun

### Undirbúningur {#setup}
1. Byrjaðu með hreint Business Central prófunarumhverfi (sýnifyrirtæki)
2. Settu upp viðbótina „Bifrost Foundation“ (forsenda) og ljúktu uppsetningu hennar
3. Settu upp viðbótina „Bifrost Iceland DocEx“

### Skref {#steps}
1. Opnaðu síðuna „Uppsetning Bifröst“ úr leitarstikunni
2. Ef síðan sýnir tilkynninguna um HTTP-beiðnir velur þú „Hefja uppsetningarleiðsögn“ og lýkur leiðsögninni
3. Veldu „Uppsetning skjalaskipta“ í flokknum „Forrit“

### Væntar niðurstöður {#expected-results}
- Viðbótin er sett upp án villna
- „Uppsetning skjalaskipta“ opnast með flokki fyrir hvert net, hverjum með umhverfi og auðum reitum fyrir innskráningarupplýsingar

---

## Sviðsmynd 2: Prófa tenginguna {#scenario-2-test-the-connection}

**Svið:** Uppsetning

### Undirbúningur {#setup-1}
1. Í „Fyrirtækjaupplýsingum“ setur þú „Kennitala fyrirtækis“ á kennitölu sendandans

### Skref {#steps-1}
1. Á „Uppsetning skjalaskipta“ setur þú „Unimaze umhverfi“ á „Prófun“
2. Sláðu prófunarauðkenni sendandans inn í „Notandanafn“ og „Lykilorð eða API lykill“
3. Veldu „Prófa Unimaze tengingu“
4. Veldu „Hreinsa innskráningarupplýsingar“, staðfestu, og veldu „Prófa Unimaze tengingu“ aftur

### Væntar niðurstöður {#expected-results-1}
- Eftir skref 2 sýnir „Lykilorð eða API lykill“ átta punkta; geymda gildið birtist aldrei
- Skref 3 sýnir heiti prófunaraðilans á netinu og hve mörg skeyti eru í innhólfinu og ósótt
- Skref 4 segir að engin auðkenni séu geymd og hvað eigi að gera, án villuglugga
- Sláðu auðkennin aftur inn fyrir næstu sviðsmynd

---

## Sviðsmynd 3: Peppol-kóðalistar {#scenario-3-peppol-code-lists}

**Svið:** Viðmiðunargögn

### Skref {#steps-2}
1. Spyrðu aðstoðarmanninn: „Sýndu mælieiningakóða Peppol BIS 3.0 fyrir stykki og klukkustundir.“
2. Spyrðu aðstoðarmanninn: „Hvaða skjalategundarkóði Peppol er kreditreikningur?“

### Væntar niðurstöður {#expected-results-2}
- Svörin sýna kóðana með heitum þeirra (til dæmis `H87` stykki, `381` kreditreikningur)
- Engin auðkenni þarf

---

## Sviðsmynd 4: Athuga viðtakanda {#scenario-4-check-a-recipient}

**Svið:** Sala

### Skref {#steps-3}
1. Spyrðu aðstoðarmanninn: „Getur prófunarviðtakandinn [kennitala] tekið á móti rafrænum reikningum í gegnum Unimaze?“

### Væntar niðurstöður {#expected-results-3}
- Svarið nefnir aðilann og segir að hann geti tekið á móti reikningum

---

## Sviðsmynd 5: Senda bókaðan sölureikning {#scenario-5-send-a-posted-sales-invoice}

**Svið:** Sala

### Undirbúningur {#setup-2}
1. Viðskiptamaður fyrir prófunarviðtakandann, með kennitölu hans, í sýnifyrirtækinu
2. Bókaður sölureikningur á þann viðskiptamann

### Skref {#steps-4}
1. Spyrðu aðstoðarmanninn: „Sendu bókaða sölureikninginn [reikningsnr.] til viðskiptamannsins sem rafrænan reikning í gegnum Unimaze.“
2. Opnaðu bókaða sölureikninginn og skoðaðu „Staða skjalaskipta“
3. Eftir mínútu spyrðu aðstoðarmanninn: „Uppfærðu afhendingarstöðu reikninganna sem ég sendi í gegnum Unimaze.“
4. Biddu aðstoðarmanninn að senda sama reikning aftur

### Væntar niðurstöður {#expected-results-4}
- Skref 1 staðfestir að reikningurinn hafi verið sendur og að netið hafi tekið við honum
- Skref 2 sýnir „Sent til skjalaskiptaþjónustu“
- Skref 3 uppfærir bókaða reikninginn í „Afhent viðtakanda“
- Skrefi 4 er hafnað: svarið segir að reikningurinn hafi þegar verið sendur og hvað eigi að gera næst; ekkert er sent

---

## Sviðsmynd 6: Taka á móti reikningi inn í Business Central {#scenario-6-receive-an-invoice-into-business-central}

**Svið:** Innkaup

### Undirbúningur {#setup-3}
1. Í „Fyrirtækjaupplýsingum“ setur þú „Kennitala fyrirtækis“ á kennitölu prófunarviðtakandans, og slærð inn auðkenni hans á „Uppsetning skjalaskipta“
2. Á „Uppsetning skjalaskipta“ velur þú „Uppfæra BII gagnaskiptaskilgreiningar“
3. Lánardrottinn fyrir sendandann, með kennitölu hans í „Kennitala fyrirtækis“
4. Í „BIS30 kóðavörpun“ færsla af tegundinni „Mælieining“ frá `H87` í þína mælieiningu fyrir stykki; í „Vörpun texta á reikning“ í Business Central eða „VSK fjárhagsreikn.vörpun“ reikningur fyrir línur reikningsins

### Skref {#steps-5}
1. Spyrðu aðstoðarmanninn: „Hvaða reikningar bíða mín í Unimaze?“
2. Spyrðu aðstoðarmanninn: „Sæktu reikning [skjalanr.] inn í Business Central sem skjal á innleið og búðu til innkaupareikninginn.“
3. Opnaðu „Skjöl á innleið“ og innkaupareikninginn sem var búinn til
4. Biddu aðstoðarmanninn að sækja sama reikning aftur
5. Spyrðu aðstoðarmanninn: „Merktu þennan reikning afhentan í Unimaze.“

### Væntar niðurstöður {#expected-results-5}
- Skref 1 sýnir móttekna reikninginn með sendanda og númeri
- Skref 3 sýnir skjal á innleið með rafræna reikningnum og PDF-skjali hans, og innkaupareikning á lánardrottininn þar sem upphæð með VSK stemmir við móttekna reikninginn
- Skref 4 skilar sama skjali á innleið; ekkert annað er búið til
- Skref 5 staðfestir; reikningurinn birtist ekki lengur meðal reikninga sem bíða

---

## Sviðsmynd 7: Svara birgjanum {#scenario-7-answer-the-supplier}

**Svið:** Innkaup

### Skref {#steps-6}
1. Spyrðu aðstoðarmanninn: „Láttu birgjann vita að reikningur [skjalanr.] hafi verið greiddur.“
2. Spyrðu aðstoðarmanninn: „Hafnaðu reikningi [annað skjalanr.] af því að verðin passa ekki við samninginn, og biddu um nýjan reikning.“

### Væntar niðurstöður {#expected-results-6}
- Hvert svar staðfestir að svar hafi verið sent til birgjans í gegnum netið

---

## Sviðsmynd 8: Röng auðkenni {#scenario-8-wrong-credentials}

**Svið:** Villumeðhöndlun

### Skref {#steps-7}
1. Á „Uppsetning skjalaskipta“ slærð þú rangt lykilorð inn í „Lykilorð eða API lykill“
2. Veldu „Prófa Unimaze tengingu“
3. Spyrðu aðstoðarmanninn: „Hvaða reikningar bíða mín í Unimaze?“

### Væntar niðurstöður {#expected-results-7}
- Skref 2 segir að netið hafi hafnað auðkennunum og hvað eigi að athuga, án villuglugga
- Skref 3 skilar skýrri villu, ekki óunninni undantekningu; villan er skráð á „Bifröst skilaboð“
- Sláðu rétta lykilorðið aftur inn á eftir

---

## Sviðsmynd 9: Heimildir {#scenario-9-permissions}

**Svið:** Öryggi

### Undirbúningur {#setup-4}
1. Prófunarnotandi með heimildasamstæðuna „D365 Basic - Read“ og engar heimildasamstæður Bifröst

### Skref {#steps-8}
1. Skráðu þig inn sem prófunarnotandinn og biddu aðstoðarmanninn að senda bókaðan sölureikning
2. Úthlutaðu `BIFROST Full ori` til prófunarnotandans og endurtaktu skref 1 með öðrum bókuðum reikningi

### Væntar niðurstöður {#expected-results-8}
- Skrefi 1 er hafnað með heimildavillu; ekkert er sent
- Skref 2 sendir reikninginn

---

## Sviðsmynd 10: Senda og taka á móti um Centara {#scenario-10-send-and-receive-through-centara}

**Svið:** Sala og innkaup

### Undirbúningur {#setup-5}
1. Í „Fyrirtækjaupplýsingum“ setur þú kennitölu Centara-prófunarfyrirtækisins í „Kennitala fyrirtækis“
2. Á „Uppsetning skjalaskipta“ setur þú „Centara umhverfi“ á „Prófunarumhverfi“ og slærð prófunargildi Centara inn í „Biðlaraauðkenni“ og „Biðlaraleyndarmál“
3. Viðskiptamaður með kennitölu Peppol-þátttakandans sem tekur á móti, og bókaður sölureikningur á þann viðskiptamann
4. Að minnsta kosti einn prófunarreikningur frá birgi sem bíður í innhólfi prófunarfyrirtækisins hjá Centara, og lánardrottinn með kennitölu birgisins
5. Móttökuuppsetningin úr sviðsmynd 6: „Uppfæra BII gagnaskiptaskilgreiningar“, færslan í „BIS30 kóðavörpun“ og reikningur fyrir línur reikningsins

### Skref {#steps-9}
1. Veldu „Prófa Centara tengingu“
2. Spyrðu aðstoðarmanninn: „Getur fyrirtækið með kennitöluna [kennitala] tekið á móti rafrænum reikningum? Flettu því upp um Centara.“
3. Spyrðu aðstoðarmanninn: „Sendu bókaða sölureikninginn [reikningsnr.] til viðskiptamannsins sem rafrænan reikning um Centara.“
4. Opnaðu bókaða sölureikninginn og skoðaðu „Staða skjalaskipta“
5. Spyrðu aðstoðarmanninn: „Uppfærðu afhendingarstöðu reikninganna sem ég sendi um Centara.“
6. Biddu aðstoðarmanninn að senda sama reikning aftur um Centara
7. Spyrðu aðstoðarmanninn: „Hvaða reikningar bíða okkar hjá Centara?“
8. Spyrðu aðstoðarmanninn: „Sæktu reikning [skjalanr.] inn í Business Central sem skjal á innleið og búðu til innkaupareikninginn.“
9. Opnaðu „Skjöl á innleið“ og innkaupareikninginn sem var búinn til
10. Biddu aðstoðarmanninn að sækja sama reikning aftur
11. Spyrðu aðstoðarmanninn: „Láttu Centara vita að við höfum tekið við þessum reikningi.“ og endurtaktu síðan skref 7

### Væntar niðurstöður {#expected-results-9}
- Skref 1 segir að tengingin við Centara hafi tekist
- Skref 2 segir hvort þátttakandinn sé skráður á Peppol og hvaða tegundum skjala hann getur tekið við
- Skref 3 staðfestir að Centara hafi tekið við reikningnum; skref 4 sýnir „Sent til skjalaskiptaþjónustu“
- Skref 5 les stöðuna hjá Centara og uppfærir bókaða reikninginn þegar hann hefur verið afhentur eða afhending hefur mistekist
- Skrefi 6 er hafnað: reikningurinn hefur þegar verið sendur; ekkert er sent
- Skref 7 telur upp reikningana sem bíða; ekkert er stofnað
- Skref 9 sýnir skjalið á innleið með rafræna reikninginn í viðhengi og kennitölu birgisins útfyllta, og innkaupareikning á lánardrottininn
- Skref 10 skilar sama skjali á innleið; ekki er búið til annað skjal
- Skref 11 staðfestir; reikningurinn birtist ekki lengur meðal reikninga sem bíða

---

## Sviðsmynd 11: Fjarlæging {#scenario-11-uninstall}

**Svið:** Uppsetning

### Skref {#steps-10}
1. Opnaðu „Umsjón viðbóta“ og fjarlægðu „Bifrost Iceland DocEx“
2. Settu hana upp aftur

### Væntar niðurstöður {#expected-results-10}
- Viðbótin er fjarlægð og sett upp aftur án villna
- Bifrost Foundation og önnur Bifröst-forrit virka áfram
