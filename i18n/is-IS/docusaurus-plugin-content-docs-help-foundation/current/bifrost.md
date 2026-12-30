---
id: bifrost
title: "Bifröst"
---

Síðan **Bifröst** gefur daglegt yfirlit yfir Bifröst í núverandi fyrirtæki. Hér sérðu virkni, tengiupplýsingar, kvótanotkun og leyfisstöðu og getur síðan opnað skilaboðin eða annálana sem þarf að skoða. Finndu **Bifröst** í leitinni. Til að breyta stillingum opnarðu [Uppsetningu Bifröst](/help/foundation/bifrost-setup/) úr **Uppsetning**.

## Tenging {#connection}

| Reitur | Lýsing |
| --- | --- |
| **Biðja um Tengingu** | Auðkennir leigjanda, umhverfi og fyrirtæki fyrir tengingu aðstoðarmannsins. Birtist í Business Central á netinu. Sjá [Tengdu aðstoðarmanninn þinn](/setup/#connect-your-ai). |
| **Heiti umhverfis** | Núverandi Business Central umhverfi á netinu. |
| **Kenni fyrirtækis** | Auðkenni núverandi fyrirtækis. |
| **Entra leigjandakenni** | Leigjandakenni Microsoft Entra. Uppsetningar á staðnum án Microsoft Entra sýna sjálfgefið gildi í staðinn. |
| **Vefslóð verkefna-API**, **Vefslóð biðraðar-API** | Tengivistföng fyrir þetta fyrirtæki, aðgengileg undir *Sýna meira*. |

## Staða {#status}

**Tegund leyfis** sýnir leyfistegund fyrirtækisins. Í uppsetningu á staðnum sýnir **Staða leyfis** einnig leyfisstöðuna sem er staðfest á staðnum. **Uppsetningarhamur til** sýnir hvenær núverandi uppsetningargluggi rennur út; autt merkir að uppsetningarhamur sé óvirkur. Opnaðu [Uppsetningu Bifröst](/help/foundation/bifrost-setup/#setup-mode) til að hefja eða breyta uppsetningarham.

**Villuleitarstilling beiðna** varar við þegar fullar beiðnir og svör eru geymd óhulin. Breyttu stillingunni í Uppsetningu Bifröst og slökktu á henni að villuleit lokinni.

[Leyfisspjaldið](/help/foundation/license-fact-box/) birtist leyfisstjórum. Reitir þess fara eftir uppsetningunni. Sjá [Leyfistegundir](/licensing/license-types/) til að skilja stöðu og kvóta.

## Virkni og kvótar {#activity-and-quotas}

| Vísir | Hvað þú getur gert |
| --- | --- |
| **Skilaboð (24 klst.)** | Opna skilaboð sem bárust síðustu 24 klukkustundir. |
| **Misheppnaðar beiðnir (24 klst.)** | Opna annál beiðna síaðan á misheppnaðar beiðnir síðustu 24 klukkustunda. |
| **Virk verkefni** | Opna skilaboð með bakgrunnsverkefni. |
| **Notaður mánaðarkvóti** | Opna skilaboðin sem telja upp í fyrirtækiskvótann í þessum almanaksmánuði. |
| **Hámark mánaðarkvóta** | Opna Uppsetningu Bifröst til að skoða eða breyta fyrirtækiskvótanum. Núll merkir engin takmörk. |
| **Kvóti eftir** | Opna Leyfisnotkun. Vísirinn sýnir eftirstandandi mánaðarkvóta notendapotts sem leyfisþjónustan skilaði síðast og er auður þegar engin tala er þekkt. |

Þegar Bifröst stjórnandi er uppsettur er hlutinn **Keðjukeyrslur** einnig á síðunni. Hann sýnir **Keyrslur til staðfestingar**, keðjukeyrslurnar sem bíða þinnar staðfestingar. Sjá [Keyrslur til staðfestingar](/help/orchestrator/playbook-instances/#runs-to-confirm).

Fyrirtækiskvótinn og staða notendapottsins eru ólík takmörk. Sjá [Hvernig mánaðarkvótar eru taldir](/licensing/license-types/#how-monthly-quotas-are-counted) áður en þú breytir kvóta.

## Aðgerðir {#monitoring-and-related}

Valmyndastikan flokkar aðgerðirnar eftir verkefnum, í þessari röð:

![Valmyndastika Bifröst með Mælaborðum, Bifröst skilaboðum, Uppsetningu, Verkfærum og Forritum](/img/help/foundation/bifrost-1039-1-menubar.png)

![Valmynd skipta hnappsins Bifröst skilaboð með Bifröst skilaboðum, Annáli beiðna, Skilaboðagerðum og Eyðingarannál](/img/help/foundation/bifrost-1039-2-arrow.png)

Skjámyndirnar sýna aðgerðir sem eru tiltækar í einni uppsetningu. Færslurnar sem þú sérð fara eftir uppsetningunni þinni og heimildum.

| Færsla | Hvað hún opnar |
| --- | --- |
| **Mælaborð** | [Mælaborð Bifröst](/help/foundation/bifrost-dashboards/), listi yfir öll mælaborð. |
| **Mín Bifröst mælaborð** | [Þinn eigin listi yfir mælaborð](/help/foundation/bifrost-dashboards/#my-dashboards). |
| **Bifröst keðjur** | Þegar Bifröst stjórnandi er uppsettur: [listi yfir keðjur](/help/orchestrator/playbooks/). |
| **Bifröst skilaboð** | Skiptur hnappur. Veldu hnappinn sjálfan til að skoða biðröðina í [Bifröst skilaboðum](/help/foundation/bifrost-messages/). Veldu örina fyrir **Annál beiðna** til að rannsaka útleiðarbeiðnir, **Skilaboðagerðir** til að sjá [hvaða aðgerðir eru virkar fyrir þig](/help/foundation/bifrost-message-types/) og **Eyðingarannál**. |
| **Uppsetning** | [Uppsetning Bifröst](/help/foundation/bifrost-setup/). **Uppruni seta** opnar [uppruna seta allra notenda](/help/foundation/session-source-approval/#session-sources); aðeins samþykktarstjóri sér aðgerðina og listinn finnst ekki í leitinni. Uppsett Bifröst-forrit sem hefur uppsetningarsíðu bætir uppsetningaraðgerð sinni við þennan flokk og við **Tengt > Uppsetning** og getur bætt þar við öðrum síðum forritsins. |
| **Verkfæri** | **Minni fyrirtækis**, **Notandaminni**, **Þýðingar Bifröst** og **Samþætting Bifröst**. Uppsett Bifröst-forrit getur bætt eigin síðum við hér, til dæmis síðunni **Notkunarlínur tímaskýrslna** úr Bifröst verkefnum. |
| **Leyfi** | **Tengingastaða** og **Leyfisnotkun**, fyrir leyfisstjóra í Business Central í skýinu. Síður fyrir umsjón samstarfsaðila og viðskiptavina, aðeins í fyrirtæki sem er skráð til að nota þær. |
| **Forrit** | **Finna forrit** opnar listann [Bifröst-forrit](/help/foundation/bifrost-apps/). Uppsett Bifröst-forrit getur bætt eigin síðum við hér, til dæmis síðunum **Notkunarskrá mállíkana** og **Dagleg mállíkananotkun** úr Bifröst mállíkönum. |
| **Tengingar** | Tenglar sem hjálpa þér að finna Bifröst í verslun aðstoðarmannsins. |

Uppsett Bifröst-forrit getur líka bætt eigin flokki við valmyndastikuna. Bifröst CSP bætir til dæmis við flokknum **CSP** með listunum sínum.

**Tengt** veitir einnig aðgang að þessum síðum: Uppsetning Bifröst og uppsetningarsíður uppsettra forrita eru í flokknum **Uppsetning**, minni, þýðingar og samþætting í flokknum **Verkfæri**, og síður sem uppsett forrit bæta við undir **Forrit** í flokknum **Forrit**. Þú sérð aðeins færslurnar sem eiga við uppsetninguna þína og heimildir. **Tengingastaða** og **Leyfisnotkun** birtast leyfisstjórum í Business Central í skýinu, en ekki í uppsetningu á staðnum eða í DEV-viðbót í sandkassa í skýinu. Síður fyrir umsjón samstarfsaðila og viðskiptavina birtast aðeins í fyrirtæki sem er skráð til að nota þær, og til að opna þær þarf leyfisstjórnunarheimild. **Tengingar** birtast í raunumhverfi í Business Central í skýinu. Undir **Tengt** eru sömu tenglar í flokknum **Forritaverslanir fyrir gervigreindarvirkja**.

Upplýsingaspjöldin [Virk bakgrunnsverkefni](/help/foundation/active-tasks-fact-box/) og [Bakgrunnslotur](/help/foundation/bg-sessions-fact-box/) hjálpa þér að fylgjast með vinnslu.

Til að rannsaka vandamál byrjarðu á vísi misheppnaðra beiðna eða viðeigandi skilaboðum og skoðar síðan annálsupplýsingar áður en þú breytir uppsetningu.
