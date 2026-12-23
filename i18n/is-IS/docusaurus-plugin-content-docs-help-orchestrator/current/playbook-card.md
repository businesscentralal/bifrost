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

Hlutinn **Skref** sýnir skrefin í þeirri röð sem þau keyra. Veldu **Skilaboð** í **Tegund skrefs** til að kalla á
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

**Reitaumbreytingar** sýna varpanir skrefsins sem er valið í **Skref**. Notaðu þær með skrefi af tegundinni
**Umbreyting** til að undirbúa gögn fyrir síðara skref. Hver vörpun setur gildi á markslóð í nýjum JSON-hlut.
Hún breytir gögnum keðjunnar en ekki færslum í Business Central.

| Reitur | Lýsing |
| --- | --- |
| **Markslóð** | Hvert gildið fer í niðurstöðunni. Notaðu punkta á milli hluta og eina markslóð fyrir hverja vörpun. |
| **Upprunaslóð** | Hvaðan gildið er lesið í inntaki skrefsins, eða **@-slóð** á gildi sem keyrslan hefur þegar safnað. Þarf ekki fyrir **Fasti**. |
| **Aðgerð** | **Afrita** heldur gildinu og tegund þess; **Fasti** notar **Viðfang 1** sem texta; **Skipta um formerki** snýr formerki tölugildis; **Skipta út texta** skiptir út texta sem passar og gerir greinarmun á há- og lágstöfum. **Fletta upp** finnur gildið í lista úr fyrra skrefi og skilar einum eiginleika færslunnar sem passar. **Afmörkunartexti** breytir einum eiginleika lista í afmörkun sem velur nákvæmlega þær færslur. **Sníða tölu** og **Sníða dagsetningu** skrifa tölu eða dagsetningu sem texta. |
| **Viðfang 1** | Textinn fyrir **Fasti**, eða textinn sem leitað er að fyrir **Skipta út texta**; leitartextinn má ekki vera auður. Fyrir **Fletta upp** er það listinn sem leitað er í. Fyrir **Afmörkunartexti** er það eiginleikinn sem er lesinn úr hverri færslu. Fyrir **Sníða tölu** og **Sníða dagsetningu** er það .NET-sniðstrengur, til dæmis `0.00` eða `dd.MM.yyyy`, ekki Business Central-snið á borð við `<Day,2>.<Month,2>.<Year4>`. |
| **Viðfang 2** | Textinn sem kemur í staðinn fyrir **Skipta út texta**. Fyrir **Fletta upp** er það eiginleikinn sem á að passa við gildið. Fyrir **Sníða tölu** og **Sníða dagsetningu** er það .NET-menningarheiti, til dæmis `is-IS`, valið úr uppflettingunni, eða **@-slóð** á menningarheiti eða tungumálakóða. Autt gefur hlutlausan texta. |
| **Viðfang 3** | Fyrir **Fletta upp**: eiginleikinn sem er skilað. |

Sniðinn texti er eins hjá öllum notendum, óháð tungumáli þeirra og svæði. Dagsetning með tíma er skrifuð í UTC.
**Sannreyna** finnur snið og menningarheiti sem ekki er hægt að nota.

Bættu við að minnsta kosti einni vörpun. Breyttu inntaki skrefsins í [Ritli keðjusniðmáts](/help/orchestrator/playbook-template-editor/)
og notaðu síðan niðurstöðuna í síðara skrefi eins og svar aðgerðar.

### Sækja gildi úr annarri töflu {#look-up-values-from-another-table}

Notaðu **Afmörkunartexti** og **Fletta upp** saman til að lesa aðra töflu einu sinni í stað þess að lesa
hana fyrir hverja línu:

1. Skref af tegundinni **Umbreyting** með **Afmörkunartexti** safnar kóðum línanna í eina afmörkun.
2. Skref af tegundinni **Skilaboð** les færslurnar með þeirri afmörkun.
3. Skref af tegundinni **Umbreyting** sem er endurtekið fyrir hverja línu notar **Fletta upp** til að sækja gildið í þær færslur.

**Fletta upp** ber saman nákvæman texta, einnig há- og lágstafi. Gildi sem er ekki í listanum stöðvar skrefið og
skilaboðin nefna skrefið, röðina og gildið. Ef gildi má vanta skaltu bæta við síðari vörpun með
**Sjálfgefið gildi** sem les `@_row.` og markslóð uppflettingarinnar.

**Afmörkunartexti** hafnar tómum lista, því tóm afmörkun myndi velja allar færslur. Aðgerðin hafnar einnig afmörkun
sem er lengri en 40.000 stafir eða 2.000 liðir, sem eru um 1.000 mismunandi gildi. Skiptu lengri lista á fleiri skref.

Í hjálpinni sem fylgir uppsettu forriti er heilt dæmi á ensku sem hægt er að flytja inn og keyra. Biddu
aðstoðarmanninn þinn að fletta því upp.

## Tímaáætlun {#schedule}

| Reitur | Lýsing |
| --- | --- |
| **Tímasett** | Sýnir hvort keðjan hafi vinnsluraðarfærslu sem keyrir hana eftir tímaáætlun. |

## Upphafsbeiðni {#initial-request}

| Reitur | Lýsing |
| --- | --- |
| **Upphafsbeiðni JSON** | JSON-gögnin sem fyrsta skrefið fær þegar keyrsla hefst án eigin beiðni, til dæmis með **Keyra núna** eða eftir tímaáætlun. Breyttu þeim beint í reitnum. |

## Sniðmát beiðna {#request-templates}

Skref af tegundinni **Skilaboð** byggir beiðni sína á sniðmátinu sem er sýnt í upplýsingareitnum
**Sniðmát beiðni**. Í skrefi af tegundinni **Umbreyting** leggur sama sniðmát til inntakið fyrir reitavarpanir þess.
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
| **Keyra núna** | Keyrir keðjuna strax, í forgrunni, með **Upphafsbeiðni JSON**. Þegar keyrslu lýkur sýna skilaboð stöðu hennar og **Síðasta keyrsla** uppfærist. |
| **Tímasetja** | Opnar [Tímasetja keðju](/help/orchestrator/schedule-playbook/), sem stofnar vinnsluraðarfærslu sem keyrir keðjuna eftir endurtekinni tímaáætlun. Aðeins í boði meðan keðjan er ekki tímasett. |
| **Vinnsluraðarstjórafærsla** | Opnar [vinnsluraðarfærslu](/help/orchestrator/scheduled-entry-card/) keðjunnar, þar sem þú breytir áætluninni, lokar henni eða keyrir einu sinni. Aðeins í boði þegar keðjan er tímasett. |
| **Keyrsluskrá** | Opnar [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/) síaða á þessa keðju. |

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
