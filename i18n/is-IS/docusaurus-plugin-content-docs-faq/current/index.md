---
id: index
title: "Spurt og svarað"
sidebar_label: "Spurt og svarað"
sidebar_position: 1
slug: /
displayed_sidebar: null
description: "Svör við algengum spurningum um notkun Bifröst, tengingu aðstoðarmanna, gögn, heimildir, innskráningu og öryggi."
---

import {BusinessAreaApps} from '@site/src/components/AppRegistry';
import LinkedFaqAnswer from '@site/src/components/LinkedFaqAnswer';

# Spurt og svarað

Smelltu á spurningu til að sjá svarið.

## Notkun Bifröst {#using-bifrost}

<details id="what-can-my-assistant-do">
<summary>Hvaða gögn getur aðstoðarmaðurinn séð eða breytt í Business Central og hvenær biður hann um staðfestingu?</summary>

Aðstoðarmaðurinn vinnur fyrir þína hönd. Hvað hann má sjá eða breyta fer eftir leyfinu þínu í
Business Central, heimildum fyrir hverja aðgerð og þeim Bifröst-forritum og takmörkunum sem
fyrirtækið hefur sett upp. Kerfisstjóri getur til dæmis falið reiti og sérstaka heimild þarf til
að bóka í gegnum Bifröst.

Bifröst eyðir ekki gögnum í Business Central. Aðstoðarmaðurinn getur gefið þér hlekk á færsluna
og beðið þig um að eyða henni þar.

Bifröst krefst þess að aðstoðarmaðurinn staðfesti breytingu áður en hann sendir hana í
framleiðsluumhverfi. Uppflettingar þurfa ekki þessa staðfestingu en aðstoðarmaðurinn gæti samt
beðið um leyfi til að nota verkfæri. Segðu **„Sýndu mér fyrst“** áður en þú biður hann um að bóka
eða senda eitthvað. Athugaðu fyrirtækið og fyrirhugaða breytingu áður en þú samþykkir hana. Sjá
[Hvað þú getur spurt um](/documentation/end-customers/users/#what-you-can-ask).

</details>

<details id="where-does-my-data-go">
<summary>Hvert fara gögnin mín úr Business Central þegar ég nota aðstoðarmann og hver geymir afrit?</summary>

- **Þjónustuveitandi aðstoðarmannsins** fær niðurstöðurnar sem Bifröst skilar. Samningur fyrirtækisins
  við hann og stillingar þjónustunnar ráða því hvað hann má geyma eða nota.
- **Hýst Bifröst-þjónusta Origo** flytur beiðnir og svör á milli án þess að geyma innihald þeirra.
  Origo geymir aðskilin þjónustugögn, til dæmis vegna leyfa og tæknilegrar greiningar.
- **Business Central hjá þínu fyrirtæki** geymir beiðnirnar og svörin í **Bifröst skilaboðum**
  samkvæmt varðveislustillingum fyrirtækisins.

Sjá [Hvert gögnin þín fara](/documentation/how-it-works/#where-your-data-goes) og
[Persónuverndaryfirlýsinguna](/licensing/privacy/).

</details>

<details id="connect-and-approve">
<summary>Hvaða aðstoðarmenn get ég tengt og hver þarf að samþykkja tenginguna?</summary>

Þú getur meðal annars tengt Claude, Microsoft 365 Copilot ef það er í boði fyrir fyrirtækið þitt
og ChatGPT eða annan aðstoðarmann þar sem fjartengdir MCP-þjónar eru leyfðir. Sjá
[Veldu aðstoðarmanninn](/setup/pick-your-assistant/#which-assistant) fyrir valkosti og uppsetningu.

Stjórnandi í Microsoft Entra [veitir samþykki einu sinni](/setup/consent/) fyrir fyrirtækið og
kerfisstjórinn í Business Central veitir þér Bifröst-heimildir. Á vinnusvæði fyrirtækisins gæti
stjórnandi líka þurft að bæta við eða samþykkja tenginguna. Ef Business Central biður um sérstakt
samþykki, sjá [Samþykki nýs aðstoðarmanns](/documentation/end-customers/users/#approving-a-new-assistant).

</details>

<details id="missing-company-or-sandbox">
<summary>Af hverju sé ég ekki fyrirtækið mitt eða sandkassann á listanum?</summary>

- **Sandkassi:** sandkassar eru sjálfgefið faldir á fyrirtækjalistanum. Biddu aðstoðarmanninn að
  sýna sandkassa líka.
- **Nýtt fyrirtæki eða umhverfi:** biddu aðstoðarmanninn að endurnýja fyrirtækjalistann.
- **Fyrirtæki í öðrum leigjanda:** límdu
  [tengitexta fyrirtækisins](/setup/first-question/#tell-the-assistant-where-to-work) inn í spjallið.

Ef þú finnur fyrirtækið enn ekki skaltu biðja kerfisstjórann að athuga aðganginn þinn og hvort
Bifröst hafi verið sett upp í fyrirtækinu.

</details>

<details id="check-before-retrying">
<summary>Ef svar við aðgerð berst ekki innan tímamarka, hvernig athuga ég hvort hún fór í gegn áður en ég reyni aftur?</summary>

Þótt svar berist ekki innan tímamarka þýðir það ekki að aðgerðin hafi mistekist eða verið stöðvuð.
Business Central gæti enn verið að vinna úr beiðninni eða hafa þegar lokið henni.

1. Ef aðstoðarmaðurinn er með tilvísun í upphaflegu beiðnina skaltu biðja hann að athuga stöðu
   hennar án þess að senda aðgerðina aftur.
2. Opnaðu færsluna í rétta fyrirtækinu og athugaðu hana (t.d. hvort reikningur hafi þegar verið
   bókaður). Leitaðu að beiðninni og svari hennar í
   [Bifröst skilaboðum](/documentation/end-customers/users/#check-what-the-assistant-did).
3. Reyndu aðeins aftur þegar þú veist að aðgerðin fór ekki í gegn og bíður ekki afgreiðslu. Ef
   þú ert ekki viss skaltu senda kerfisstjóranum tímann og tilvísun í beiðnina ef hún liggur fyrir.

</details>

## Hugtök: minni, fyrirmæli og hæfni {#terms-memory-instructions-skills}

Þessi heiti lýsa ólíkum hlutum: staðreyndum sem þarf að muna, fyrirmælum sem á að fylgja, verklagi fyrir
ákveðið verkefni og aðgerðum sem aðstoðarmaðurinn getur framkvæmt. Samanburðurinn hér byggir á opinberum
leiðbeiningum þjónustuveitenda sem voru skoðaðar **12. desember 2026**. Aðgengi fer eftir áskrift og
stillingum vinnusvæðis; svipuð heiti þýða ekki að stillingar eða heimildir séu sameiginlegar.

<details id="terms-parts">
<summary>Úr hvaða hlutum er Bifröst, hvað gerir hver hluti og hvar er hann?</summary>

| Hluti | Hvað hann gerir | Hvar hann er |
|---|---|---|
| Gervigreindaraðstoðarmaðurinn þinn (Claude, Microsoft 365 Copilot, ChatGPT, Grok …) | Skilur spurninguna, velur hvað þarf að gera, sækir niðurstöður í gegnum Bifröst og skrifar svarið. | Hjá þjónustuveitandanum, samkvæmt samningi fyrirtækisins við hann. |
| Bifröst-tengingin | Skráir þig inn hjá Microsoft, sendir beiðnir til Business Central og skilar svörum án þess að geyma innihaldið. | Í hýstri þjónustu Origo. |
| [Bifröst Foundation](/foundation/) | Sameiginlega gáttin: aðgerðaskrá og hjálp, heimildir, reitatakmarkanir, bókunarheimildir, notkunarmörk og skráning í **Bifröst skilaboð**. Þar eru líka fyrirtækis- og notandaminni, notandauppsetning, hópar og kerfisfyrirmæli. | Í Business Central hjá þér, með uppsetningu í hverju fyrirtæki. |
| Viðbætur fyrir rekstrarsvið | Bæta aðgerðum og uppsetningu fyrir tiltekið rekstrarsvið við sömu skrá og fylgja sömu reglum. Núverandi heiti og tenglar eru hér fyrir neðan. | Í Business Central hjá þér, samhliða Foundation. |
| Verkfæri þvert á rekstrarsvið | Playbooks, Scheduler, spjall, Attachments og ODBC nýtast á fleiri en einu sviði. Hvert þeirra er útskýrt hér fyrir neðan. | Í Business Central og þjónustunum sem þú stillir, eins og sýnt er hér fyrir neðan. |
| Leiðbeiningar og hjálp í kerfinu | Leiðbeiningar fyrir fólk og aðgerðahjálp sem aðstoðarmenn lesa áður en þeir framkvæma aðgerð. | Á þessum leiðbeiningavef og í hjálp sem Foundation veitir í Business Central hjá þér. |

**Viðbætur fyrir rekstrarsvið**, úr sömu skrá og [Allar viðbætur](/apps/):

<BusinessAreaApps />

**Verkfæri þvert á rekstrarsvið:**

| Verkfæri | Hvað það gerir | Hvar það er |
|---|---|---|
| [Playbooks](/orchestrator/usage/playbooks/) (Bifröst Orchestrator) | Tengja skref í endurtekið verklag. Gervigreindarskref geta notað uppsett tungumálalíkan. | Í Business Central hjá þér; gervigreindarskref nota Bifröst Language Models og líkanaþjónustuna sem þú stillir. |
| [Scheduler](/orchestrator/) (Bifröst Orchestrator) | Keyrir verk á áætlun og hefur eftirlit með verkbiðröðinni. | Í Business Central hjá þér. |
| [Spjall](/language-models/chat/) (Bifröst Language Models) | Leyfir þér að spjalla við hlið færslna í Business Central með líkani að eigin vali. Language Models veitir líka gervigreindarstuðning í Playbooks. | Í Business Central hjá þér, með köllum í líkanaþjónustuna sem þú stillir. |
| [Bifröst Attachments](/attachments/) | Leyfir aðstoðarmönnum og sjálfvirkum verkum að vinna með skrár í gegnum uppsetta reikninga og með gagnaskipti í Business Central. | Viðbótin og uppsetningin eru í Business Central; skrárnar eru í tengdri skráageymslu. |
| [Bifröst ODBC](/odbc/) — væntanlegt | Veitir lesaðgang að samþykktum ytri gagnagrunnum. | Uppsetning í Business Central, með staðbundnum tengibúnaði við ytri gagnagrunninn. |

Hæfnin á spjaldi tungumálalíkans er fyrir eigin notkun Bifrastar. Hún er aldrei send til ytri
aðstoðarmanna; sjá [svarið um hæfni Language Models](#terms-language-model-skill).

Sjá [Hvernig Bifröst virkar](/documentation/how-it-works/#how-it-fits-together) fyrir yfirlitsmyndina og
[mynd af gagnaflæði](/documentation/how-it-works/#where-your-data-goes).

</details>

<details id="terms-sign-in">
<summary>Hvernig virkar innskráning?</summary>

1. **Einu sinni fyrir fyrirtækið:** Microsoft Entra-kerfisstjóri samþykkir fyrirtækjaforritið
   **Origo Bifrost**. Það leyfir hýstu tengingunni að skrá fólk inn en veitir engum aðgang eitt og sér.
   Business Central-kerfisstjóri úthlutar líka nauðsynlegum Bifröst-heimildum.
2. **Einu sinni fyrir hvern notanda:** bættu tengingarvistfanginu við aðstoðarmanninn, skráðu þig inn með
   eigin Microsoft-vinnureikningi sem hefur aðgang að Business Central og samþykktu. Hvorki þarf
   auðkenni biðlara né leyndarmál.
3. **Öll köll keyra í þínu nafni.** Heimildir þínar í Business Central og Bifröst, reitatakmarkanir og
   bókunarheimildir gilda alltaf. Tengingin hefur engan sjálfstæðan aðgang.
4. **Fyrsta viðskiptabeiðnin getur krafist samþykkis fyrir lotu í Business Central.** Það er annað skref
   en innskráning og leyfi fyrir verkfærum hjá aðstoðarmanninum.
5. **Aðstoðarmaðurinn biður líka um leyfi til að nota verkfæri.** Claude býður til dæmis **Allow once**
   og **Always allow**. Byrjaðu á **Allow once** til að geta yfirfarið hverja beiðni.
6. **Til að stöðva aðgang:** aftengdu tenginguna hjá aðstoðarmanninum. Til að stöðva aðgang fyrir allt
   fyrirtækið slekkur Entra-kerfisstjóri á fyrirtækjaforritinu eða eyðir því.

Business Central í staðbundinni uppsetningu verður að bjóða upp á API-endapunkt sem https://bifrost.origo.is/mcp getur náð í.

**Frá tengingu að fyrstu viðskiptaspurningunni:**

```mermaid
sequenceDiagram
  actor You as Þú
  participant A as Aðstoðarmaðurinn þinn
  participant M as Microsoft-innskráning
  participant B as Bifröst
  participant BC as Business Central hjá þér
  Note over M: Einu sinni fyrir fyrirtækið: kerfisstjóri samþykkir Bifröst
  You->>A: Tengdu Bifröst
  A->>M: Skráðu þig inn í eigin nafni
  M-->>A: Þú ert skráð inn
  You->>A: Fyrsta viðskiptaspurningin
  A->>B: Beiðni í þínu nafni
  B->>BC: Keyra í þínu nafni
  BC-->>You: Samþykktu þennan aðstoðarmann einu sinni (ef þarf)
```

Fylgdu [Samþykki fyrir fyrirtækið](/setup/consent/), [Tengdu aðstoðarmanninn](/setup/connect-your-ai/) og
[Samþykki fyrir uppruna lotu](/help/foundation/session-source-approval/) fyrir uppsetningu og samþykki.

</details>

<details id="terms-question-answer">
<summary>Hvað gerist frá því að ég spyr þar til ég fæ svar?</summary>

1. Aðstoðarmaðurinn les föst fyrirmæli, fyrirtækisminni og notandaminni.
2. Hann leitar í aðgerðaskránni með þínum orðum.
3. Hann les hjálp valinnar aðgerðar til að vita hvað hún þarf og hverju hún skilar.
4. Hann kallar á aðgerðina.
5. Foundation athugar heimildir þínar, keyrir aðgerðina í þínu nafni og skráir beiðni og svar í **Bifröst skilaboð**.
6. Aðstoðarmaðurinn svarar á einföldu máli.

Fyrir breytingar getur aðstoðarmaðurinn sýnt forskoðun fyrst, til dæmis færslurnar sem bókun myndi
búa til án þess að bóka þær. Í raunumhverfi verður hann að staðfesta áður en breyting er send inn.
Ef eitthvað fer úrskeiðis segir villan hvað á að gera næst; aðstoðarmaðurinn getur leiðrétt beiðnina
eða spurt þig.

**Frá spurningu að svari, með þínum heimildum alla leið:**

```mermaid
sequenceDiagram
  actor You as Þú
  participant A as Aðstoðarmaðurinn þinn
  participant B as Bifröst
  participant BC as Business Central hjá þér
  You->>A: Spurðu með eigin orðum
  A->>B: Finna hvað getur svarað og hvernig á að nota það
  A->>B: Sækja gögnin í þínu nafni
  B->>BC: Athuga heimildir, keyra í þínu nafni, skrá ferilinn
  BC-->>A: Niðurstaðan
  A-->>You: Svarið á einföldu máli
  Note over A,BC: Breytingar: forskoða fyrst.<br/>Í raunumhverfi staðfestir aðstoðarmaðurinn áður en hann sendir inn
```

Sjá dæmi í [Hvað gerist þegar þú spyrð](/documentation/how-it-works/#what-happens-when-you-ask) og
staðfestingarreglur í [Hvað getur aðstoðarmaðurinn séð eða breytt?](#what-can-my-assistant-do).

</details>

<details id="terms-operations">
<summary>Hvað eru aðgerðir (skilaboðategundir) og hvernig tengjast þær verkfærum aðstoðarmannsins?</summary>

| Bifröst-hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Aðgerðir (skilaboðategundir) | Það sem aðstoðarmaður getur gert í Business Central þegar hann les eða breytir viðskiptagögnum. | **Uppsetning Bifröst › Skilaboðategundir**, með takmörkunum eftir fyrirtæki, hópi og notanda. | Kerfisstjórar stjórna aðgengi; heimildir innskráðs notanda gilda áfram. |

Tenging veitir aðstoðarmanninum verkfæri til að ná í Business Central. Bifröst-aðgerðir lýsa vinnunni
sem fer fram á bak við tenginguna. Eitt verkfæri getur leitt til margra aðgerða; verkfæralistinn er ekki
endilega afrit af síðunni **Skilaboðategundir**. Sjá [Bifröst skilaboðategundir](/help/foundation/bifrost-message-types/)
fyrir listann í Business Central.

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Connectors](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory) tengja þjónustur; verkfæri þeirra veita aðgang en skilgreina ekki Bifröst-heimildir. |
| Microsoft 365 Copilot | [Actions í gegnum MCP eða API plugins](https://learn.microsoft.com/en-us/plugins/declarative-agent-architecture) eru aðgerðir sem agent getur notað. Agent nær yfir meira en eina aðgerð. |
| ChatGPT | [Apps í plugins](https://learn.chatgpt.com/docs/build-plugins) tengja þjónustur og studdar aðgerðir. Þau veita ekki auknar heimildir í Business Central. |
| Grok | [Apps og connectors](https://grok.com/product/grok/changelog) tengja ytri þjónustur. Þótt þau séu til staðar þýðir það ekki að tiltekin Bifröst-aðgerð sé í boði. |

</details>

<details id="terms-company-memory">
<summary>Hvað er fyrirtækisminni og er það það sama og minni Claude?</summary>

| Bifröst-hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Fyrirtækisminni | Sameiginlegar staðreyndir og venjur fyrirtækisins sem allir tengdir aðstoðarmenn lesa í hverju spjalli við fyrirtækið. | **Uppsetning Bifröst › Tengt › Minni** í núverandi fyrirtæki. | Fólk með heimild til að breyta fyrirtækisminni; allir í fyrirtækinu geta lesið það. |

Til dæmis er það staðreynd um reksturinn að fjárhagsár fyrirtækisins hefjist 1. júlí. Hún á heima í
fyrirtækisminni fremur en á aðgangi eins einstaklings hjá aðstoðarmanni. Bifröst geymir þetta minni í
Business Central svo sama samhengi fyrirtækisins sé tiltækt óháð því hvaða tengda aðstoðarmann þú notar.

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Project knowledge og project instructions](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) í sameiginlegu verkefni eru næsti samanburður. Eigið minni Claude tilheyrir Claude, ekki fyrirtækinu í BC. |
| Microsoft 365 Copilot | [Knowledge sources](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) hjá agent geta veitt sameiginlegt samhengi um reksturinn. Þær eru aðskildar frá persónulegu Copilot Memory. |
| ChatGPT | [Projects](https://learn.chatgpt.com/docs/projects) veita spjöllum sínum sameiginlegar skrár og fyrirmæli. Þau ná yfir verkefnið, ekki allar tengingar við fyrirtækið í BC. |
| Grok | [Projects og Collections search](https://grok.com/news/grok-business) veita fyrirtækjaþekkingu. Ekkert beint samsvarandi hugtak er fyrir fyrirtækisminni Bifröst sem nýtist milli ólíkra aðstoðarmanna. |

</details>

<details id="terms-user-memory">
<summary>Hvað er notandaminni og fylgir það mér til annars aðstoðarmanns?</summary>

| Bifröst-hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Notandaminni | Óskir þínar sem tengdir aðstoðarmenn geta notað í Bifröst-spjöllunum þínum. | **Uppsetning Bifröst › Tengt › Notandaminni**, tengt BC-notandanum þínum. | Þú viðheldur eigin óskum. |

Notandaminni Bifröst fylgir notandanum þínum í Business Central þegar þú skiptir um aðstoðarmann. Það
hvorki afritar né samstillir eigið minni þjónustuveitandans. Ósk um heilar krónur í skýrslum getur átt
heima hér; sameiginlegar bókhaldsvenjur fyrirtækisins eiga heima í fyrirtækisminni.

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) varðveitir samhengi milli samtala í Claude. Það er aðskilið frá notandaminni Bifröst. |
| Microsoft 365 Copilot | [Copilot Memory / Saved memories](https://support.microsoft.com/en-us/microsoft-365-copilot/manage-copilot-memory-in-microsoft-365-copilot) lagar Copilot að þér; það uppfærir ekki minni í BC. |
| ChatGPT | [ChatGPT memory](https://learn.chatgpt.com/docs/customization/memories) er stjórnað í sérstillingum ChatGPT, aðskilið frá minninu í BC. |
| Grok | [Memory](https://grok.com/product/grok/changelog) er stjórnað í Grok. Vistað samhengi þar er aðskilið frá óskunum sem Bifröst geymir. |

</details>

<details id="terms-system-prompt">
<summary>Hvað eru kerfisfyrirmæli og hvernig eru þau frábrugðin minni?</summary>

| Bifröst-hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Kerfisfyrirmæli (system prompt) | Viðvarandi fyrirmæli um vinnubrögð aðstoðarmannsins í Bifröst-samtölum, fremur en staðreyndir til að muna. | **Uppsetning Bifröst › Notandauppsetning › Kerfisleiðbeiningar**, eða **Hópar › Kerfisleiðbeiningar**. | Notendur setja eigin fyrirmæli; kerfisstjórar viðhalda fyrirmælum hópa. |

Eigin fyrirmæli notandans ganga fyrir ef þau eru ekki auð. Séu þau auð notar Bifröst fyrirmæli úthlutaðs
hóps og síðan fyrirmæli sjálfgefna hópsins ef þörf er á. Þetta eru varakostir, ekki þrír textar lagðir
saman. Sjá [Notandauppsetningu](/help/foundation/bifrost-user-setup-editor/) og [Hópa](/help/foundation/bifrost-groups/).
Fyrirmæli leiðbeina aðstoðarmanninum; þau koma ekki í stað heimilda í Business Central og veita ekki aðgang.

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Instructions for Claude og project instructions](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features) gilda fyrir aðgang eða verkefni, fremur en að fylgja forgangsröð notanda og hópa í Bifröst. |
| Microsoft 365 Copilot | [Agent instructions](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) skilgreina hegðun agent; persónuleg [custom instructions](https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you) laga Copilot-samtöl að þér. |
| ChatGPT | [Custom instructions](https://learn.chatgpt.com/docs/prompting) og [project instructions](https://learn.chatgpt.com/docs/projects) leiðbeina ChatGPT innan síns gildissviðs. Þetta eru aðrar stillingar en fyrirmælin í BC. |
| Grok | [Custom instructions](https://grok.com/product/grok/changelog) móta svör Grok. Breyting á þeim breytir ekki notanda- eða hópauppsetningu Bifröst. |

</details>

<details id="terms-language-model-skill">
<summary>Hvað merkir „hæfni“ á mállíkansspjaldi Bifröst?</summary>

| Bifröst-hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Hæfni (skill) í Mállíkönum | Fyrirmæli sem fylgja hverju Bifröst-spjalli sem notar viðkomandi mállíkan **inni í Business Central**. | Ritillinn **Hæfni** á spjaldinu **Bifröst mállíkan**. | Kerfisstjórinn sem stillir mállíkanið. |

**Þessi hæfni er aðeins fyrir Bifröst-spjall inni í Business Central. Hún er aldrei send til eða notuð
af ytri aðstoðarmanni tengdum Bifröst, þar á meðal Claude, Microsoft 365 Copilot, ChatGPT eða Grok.**
Það gildir líka þegar spjallið inni í BC notar líkan frá sama þjónustuveitanda og ytri aðstoðarmaðurinn.

Fyrir ytri aðstoðarmann notarðu kerfisfyrirmæli notanda eða hóps í Bifröst, Bifröst-minni eða eigin
fyrirmæli og verkefnahæfni þess aðstoðarmanns. Breyting á mállíkansspjaldinu breytir ekki hegðun hans.
Sjá [Bifröst-spjall](/language-models/chat/) og [mállíkansspjaldið](/help/language-models/bifrost-lang-model-card/#skill).

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Project instructions](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features) eru nær en Claude Skills: viðvarandi leiðbeiningar fremur en verklag sem er aðeins hlaðið þegar verkefni kallar á það. |
| Microsoft 365 Copilot | [Agent instructions](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) eru næsta hugtak. Ekkert beint samsvarandi hugtak er fyrir þessa stillingu á mállíkansspjaldi BC. |
| ChatGPT | [Custom instructions](https://learn.chatgpt.com/docs/prompting) eru næsta hugtak. Þau eru í ChatGPT og lesa ekki hæfnina á þessu spjaldi. |
| Grok | [Custom instructions](https://grok.com/product/grok/changelog) eru næsta hugtak. Þau eru í Grok og lesa ekki hæfnina á þessu spjaldi. |

</details>

<details id="terms-task-skills">
<summary>Hvað eru Claude skills eða hæfni fyrir viðskiptaverkefni og hvenær nýtast þau?</summary>

| Hugtak | Hvað það er og hvenær það er notað | Hvar það er | Hver stillir það |
|---|---|---|---|
| Verkefnahæfni / business skills | Endurnýtanlegt verklag fyrir ákveðið verk, hlaðið eða valið þegar verkið kallar á það. | Í hæfni- eða verklagsstillingum aðstoðarmannsins, **ekki** á mállíkansspjaldi í BC. | Höfundur hæfninnar eða fyrirtækið; stjórnendur vinnusvæðis ráða aðgengi. |

Hæfni fyrir mánaðaruppgjör getur lýst hvaða aðgerðir á að nota, í hvaða röð og hvar einstaklingur þarf
að yfirfara niðurstöðuna. Hún er verklag, ekki ný heimild eða ný Business Central-aðgerð. Geymsla og
virkjun fara eftir aðstoðarmanninum.

| Aðstoðarmaður | Næsta hugtak og munurinn |
|---|---|
| Claude | [Skills](https://support.claude.com/en/articles/12512176-what-are-skills) safna saman verklagsfyrirmælum og stuðningsefni. Claude hleður viðeigandi hæfni þegar þörf er á. |
| Microsoft 365 Copilot | [Agents og custom skills (preview)](https://learn.microsoft.com/en-us/plugins/declarative-agent-best-practices): agent býður sérstakt vinnuumhverfi; skill veitir afmarkaðar verklagsleiðbeiningar þar sem það er stutt. |
| ChatGPT | [GPTs og plugins sem taka við af þeim](https://learn.chatgpt.com/docs/migrate-custom-gpts) pakka saman endurnýtanlegu verklagi. Plugins geta innihaldið verkefnahæfni og apps; OpenAI er að færa verklag sérsniðinna Enterprise GPTs yfir í plugins. |
| Grok | [Grok Bot skills / recorded playbooks](https://grok.com/guides/bot/grok-bot-for-mobile-app-development) eru skyldur eiginleiki fyrir verkefni. Þau tilheyra Grok Bot; þau eru ekki fyrirmælin á Bifröst-spjaldinu sem fylgja hverju spjalli. |

</details>

<details id="terms-choose">
<summary>Minni, kerfisfyrirmæli eða hæfni: hvað nota ég í hvað?</summary>

| Það sem þú þarft | Hvar það á heima |
|---|---|
| Staðreynd sem allir í fyrirtækinu eiga að þekkja | [Fyrirtækisminni](#terms-company-memory). |
| Þín eigin ósk | [Notandaminni](#terms-user-memory). |
| Hegðun sem aðstoðarmaðurinn á alltaf að fylgja | [Kerfisfyrirmæli](#terms-system-prompt). Eigin fyrirmæli ytri aðstoðarmanns geta einnig gilt. |
| Endurtekið verkefni með aðferð og yfirferðarskrefum | [Verkefnahæfni](#terms-task-skills) í aðstoðarmanninum. |
| Fyrirmæli fyrir hvert spjall með tilteknu líkani inni í BC | [Hæfni í Mállíkönum](#terms-language-model-skill). |
| Stjórn á því hvað má lesa eða breyta í BC | [Aðgengi að aðgerðum og heimildir](#terms-operations), í umsjón kerfisstjóra. |

Fyrirtækisminni er sameiginlegt. Þar eiga hvorki lykilorð né persónuupplýsingar heima. Sjá staðsetningu
og aðgang í [Hvað aðstoðarmaðurinn man](/documentation/end-customers/users/#what-the-assistant-remembers).

</details>

## Innskráning og aðgangur {#sign-in-and-access}

<details id="on-behalf-of">
<summary>Hvernig fær Bifröst MCP-þjónninn token sem hann notar til að kalla á Business Central?</summary>

Með **on-behalf-of** skiptum. Þegar notandi skráir sig inn gefur Microsoft Entra ID út *token* fyrir þann notanda til
Bifröst MCP-þjónsins. Til að kalla á Business Central skiptir þjónninn því fyrir Business Central-*token* fyrir hönd
notandans. *Token* notandans er ekki einfaldlega skilað áfram.

Þar með keyrir hvert kall sem innskráði notandinn og heimildir notandans sjálfs gilda alltaf.

</details>

<details id="refresh-tokens">
<summary>Hver geymir refresh token: þjónn Origo eða gervigreindarbiðlarinn?</summary>

Þegar aðstoðarmaður notar innskráningu í gegnum Bifröst starfar MCP-þjónninn sem OAuth-milliliður
milli aðstoðarmannsins og Microsoft Entra ID.

- **Token frá Entra.** MCP-þjónninn geymir þau *token* sem hann fær frá Microsoft Entra ID og sendir þau
  ekki til aðstoðarmannsins. Sjá [hvernig Origo verndar innskráningar](#stored-sign-ins).
- **Token gervigreindarbiðlarans.** Gervigreindarbiðlarinn fær sérstök *access token* og *refresh token* sem
  MCP-þjónninn gefur út. Þau virka aðeins gagnvart MCP-þjóninum og innihalda engin Microsoft-auðkenni. Hvert
  *refresh token* biðlarans má aðeins nota einu sinni: hver endurnýjun skilar nýju og ógildir það gamla.
  Það virkar líka aðeins fyrir þá biðlaraskráningu sem það var gefið út fyrir.

</details>

<LinkedFaqAnswer id="stored-sign-ins" question="Geymir Origo innskráningarupplýsingar notenda á sínum þjónum? Ef svo er, hvernig eru þær varðar og hve lengi eru þær geymdar?">

**Já, þegar aðstoðarmaðurinn notar innskráningu í gegnum Bifröst.** Origo geymir *access token* og
*refresh token* frá Microsoft Entra ID svo tengingin haldist virk. Þau eru dulkóðuð í
geymslu. Origo fær ekki Microsoft-lykilorðið þitt og geymir það ekki. Aðstoðarmaður sem fær *token*
beint frá Microsoft sér sjálfur um sín *refresh token*.

**Hve lengi?** Tengingin getur haldist virk á meðan Microsoft Entra ID leyfir endurnýjun.
Ef Microsoft krefst nýrrar innskráningar þarftu að skrá þig inn aftur. Þegar *token* rennur út eða er
afturkallað er ekki lengur hægt að nota það, en það segir ekki til um hvenær því er eytt úr
geymslu. [Hafðu samband við þjónustuver Bifrastar](/support/) til að fá upplýsingar um geymslutíma.
Sjá einnig [Persónuvernd](/licensing/privacy/) um meðferð Origo á þjónustugögnum.

</LinkedFaqAnswer>

<details id="ending-access">
<summary>Hve lengi varir aðgangur notanda og hvernig er honum lokið?</summary>

Aðstoðarmaður getur haldið tengingu án nýrrar innskráningar á meðan Microsoft Entra ID leyfir
endurnýjun. Hann starfar áfram fyrir hönd innskráðs notanda, með heimildum hans.

- **Fyrir einn notanda:** gerðu notandann óvirkan eða riftu setum hans í Microsoft Entra ID. Næsta endurnýjun
  mistekst og notandinn þarf að skrá sig inn aftur.
- **Fyrir alla fyrirtækjaheildina:** gerðu fyrirtækjaforritið *Origo Bifrost* óvirkt eða eyddu því; sjá
  [Afturkalla það](/setup/consent/#withdraw-it).

</details>

<details id="azure-resource-manager">
<summary>Biður Bifröst enn um heimild fyrir Azure Resource Manager?</summary>

Nei. Bifröst biður ekki lengur um heimild fyrir Azure Resource Manager (ARM) og notar hana ekki.
Enn þarf [samþykki fyrir aðgangi að Business Central](/setup/consent/#what-the-consent-grants).

Hafi fyrirtækið áður veitt ARM-heimild fellur hún ekki sjálfkrafa úr gildi. Stjórnandi í Microsoft
Entra ID getur afturkallað **Azure Service Management** án þess að afturkalla heimildina fyrir
Business Central. Sjá [útgáfuskýringar MCP frá 16. nóvember (á ensku)](/mcp/release-notes/#16-november-2026)
fyrir frekari upplýsingar og hvað á að gera ef fyrirtæki í öðrum leigjanda sést ekki.

</details>

<details id="app-credential">
<summary>Hvar er auðkenni Bifröst forritsins sjálfs geymt?</summary>

On-behalf-of skiptin nota auðkenni forritsins *Origo Bifrost*. Origo geymir það í eigin Azure leigjanda og
skiptir því út reglulega.

</details>

## Öryggisprófanir {#security-testing}

<details id="penetration-test">
<summary>Hefur Bifröst verið árásarprófað?</summary>

Já. Syndis ehf., óháð öryggisfyrirtæki, gerði árásarpróf (penetration test) á Bifröst MCP með „white box“
aðferð 3.–9. nóvember 2026. Prófið náði yfir OWASP Top 10 fyrir vef- og gervigreindarforrit.

- **Niðurstaða:** engir alvarlegir veikleikar fundust.
- **Endurprófun:** 26. nóvember 2026 prófaði Syndis alla veikleika sem fundust aftur og staðfesti að þeir voru
  allir lagfærðir.
- **Opnir veikleikar eftir endurprófun:** 0 critical, 0 high, 0 medium, 0 low og 0 informational.
- **Staðfesting:** Syndis gaf út staðfestingarbréf dagsett 30. nóvember 2026.

</details>

## Vottun {#certification}

<details id="iso-27001">
<summary>Er Origo með vottun í upplýsingaöryggi (ISO/IEC 27001)?</summary>

Já. BSI hefur vottað stjórnkerfi Origo fyrir upplýsingaöryggi samkvæmt ISO/IEC 27001:2022
(vottorð nr. IS 80473). Gildissviðið nær til allra viðskiptaferla, þjónustu og reksturs innan Origo,
þar á meðal hugbúnaðar og stafrænna lausna.

- **Skráð frá:** 20. október 2004.
- **Gildistími:** í gildi frá 31. desember 2025 og rennur út 30. desember 2028.
- **Síðasta endurskoðun:** 30. nóvember 2026.

Vottorðið á við stjórnkerfi Origo fyrir upplýsingaöryggi, ekki einstakar vörur eða þjónustu.
[Sækja vottorðið (PDF, á ensku)](/certificates/Origo-ISO-27001-IS-80473.pdf).
Hægt er að sannreyna útprentað afrit á [www.bsigroup.com/ClientDirectory](https://www.bsigroup.com/ClientDirectory).

</details>
