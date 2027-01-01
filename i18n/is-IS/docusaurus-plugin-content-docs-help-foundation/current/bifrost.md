---
id: bifrost
title: "Bifröst"
---

Síðan **Bifröst** gefur daglegt yfirlit yfir Bifröst í núverandi fyrirtæki. Hér sérðu virkni, tengiupplýsingar, kvótanotkun og leyfisstöðu og getur síðan opnað skilaboðin eða annálana sem þarf að skoða. Finndu **Bifröst** í leitinni. Til að breyta stillingum opnarðu [Uppsetningu Bifröst](/help/foundation/bifrost-setup/) úr **Uppsetning**.

## Virkni og kvótar {#activity-and-quotas}

Síðan opnast á virknivísunum.

| Vísir | Hvað þú getur gert |
| --- | --- |
| **Skilaboð (24 klst.)** | Opna skilaboð sem bárust síðustu 24 klukkustundir. |
| **Misheppnuð skilaboð (24 klst.)** | Opna skilaboð sem bárust síðustu 24 klukkustundir og enduðu með villu. Vísirinn er rauður þegar hann er ekki núll. |
| **Misheppnuð köll út (24 klst.)** | Opna annál beiðna síaðan á köll þín til annarra þjónusta sem mistókust síðustu 24 klukkustundir. |
| **Virk verkefni** | Opna skilaboð frá síðustu 48 klukkustundum sem hafa bakgrunnsverkefni í bið eða í vinnslu. |
| **Notaður mánaðarkvóti** | Opna skilaboð sem teljast í kvóta fyrirtækisins í þessum almanaksmánuði. Vísirinn telur allt fyrirtækið; notandi sem er ekki kerfisstjóri sér aðeins eigin skilaboð í listanum. |
| **Hámark mánaðarkvóta** | Opna Uppsetningu Bifröst til að skoða eða breyta kvóta fyrirtækisins. Vísirinn sést aðeins þegar hámark er stillt. |
| **Inneign hjá leyfisþjónustu** | Opna Leyfisnotkun. Vísirinn sýnir inneign notendapotts sem leyfisþjónustan skilaði síðast. Hann sést aðeins fyrir prufuleyfi í Business Central á netinu þegar tala er þekkt. |

Þegar Bifröst stjórnandi er uppsettur er hlutinn **Keðjukeyrslur** einnig á síðunni. Hann sýnir **Keyrslur (24 klst.)**, **Misheppnaðar keyrslur (24 klst.)**, **Í keyrslu núna**, **Bíða næstu tilraunar** og **Keyrslur til staðfestingar**. Veldu tölu til að opna viðeigandi keyrslur. **Keyrslur til staðfestingar** telur keyrslur sem eru ekki útrunnar og þú mátt staðfesta. Sjá [Keyrslur til staðfestingar](/help/orchestrator/playbook-instances/#runs-to-confirm) um síur og heimildir.

Fyrirtækiskvótinn og inneign notendapottsins eru aðskilin mörk. Sjá [Hvernig mánaðarkvótarnir eru taldir](/licensing/license-types/#how-monthly-quotas-are-counted) áður en kvóta er breytt.

## Staða {#status}

| Reitur | Lýsing |
| --- | --- |
| **Tegund leyfis** | Leyfistegund fyrirtækisins. |
| **Staða leyfis** | Leyfisstaðan sem er staðfest á staðnum. Birtist í uppsetningu á staðnum. |
| **Uppsetningarhamur** | _Óvirkur_, eða _Virkur til_ með dagsetningu og tíma þegar uppsetningarglugganum lýkur. Ræstu eða breyttu uppsetningarham í [Uppsetningu Bifröst](/help/foundation/bifrost-setup/#setup-mode). |
| **Villuleitarstilling beiðna** | Varar við þegar annáll beiðna geymir allt innihald ómaskað. Breyttu stillingunni í Uppsetningu Bifröst og slökktu á henni eftir villuleit. |
| **Breytingaskrárvernd** | Hvort gervigreindaraðstoðarmenn og samþættingar geti breytt reitum sem breytingaskráin rekur ekki þegar skrifað er beint í töflur. Birtist í viðvörunarlit þegar gildið er _Opið_. |
| **Krefjast staðfestingar fyrir óafturkræf skilaboð** | Hvort skilaboð sem ekki er hægt að afturkalla, til dæmis bókun, þurfi að tilgreina hve margar færslur þau hafa áhrif á áður en þau keyra. Birtist í viðvörunarlit þegar slökkt er á þessu. |

**Breytingaskrárvernd** og **Krefjast staðfestingar fyrir óafturkræf skilaboð** eru skrifvarin hér. Veldu gildið til að opna Uppsetningu Bifröst, þar sem kerfisstjóri getur breytt því.

[Upplýsingareitur leyfis](/help/foundation/license-fact-box/) birtist leyfisstjórum. Reitirnir fara eftir uppsetningunni. Sjá [leyfistegundir](/licensing/license-types/) til að skilja stöðuna og kvótana.

## Tenging {#connection}

Þessi hluti er lokaður þegar síðan opnast.

| Reitur | Lýsing |
| --- | --- |
| **Tengingartexti** | Texti sem þú afritar í gervigreindaraðstoðarmanninn þinn til að tengja hann við þetta fyrirtæki. Birtist í Business Central á netinu. Sjá [Tengdu aðstoðarmanninn þinn](/setup/#connect-your-ai). |
| **Heiti umhverfis** | Núverandi umhverfi Business Central á netinu. |
| **Kenni fyrirtækis** | Auðkenni núverandi fyrirtækis, undir *Sýna meira*. |
| **Entra leigjandakenni** | Auðkenni Microsoft Entra-leigjandans, undir *Sýna meira*. Í uppsetningu á staðnum án Microsoft Entra birtist sjálfgefið gildi. |
| **Vefslóð verkefna-API**, **Vefslóð biðraðar-API** | Tengingarslóðir fyrirtækisins, undir *Sýna meira*. |

## Aðgerðir {#monitoring-and-related}

Valmyndastikan raðar aðgerðunum eftir verkefnum, í þessari röð:

![Valmyndastika Bifröst með Mælaborð, Bifröst keðjur, Ferill, Fletta, Uppsetning, Verkfæri og Leyfi](/img/help/foundation/bifrost-1039-1-menubar.png)

![Valmyndin Ferill með Bifröst skilaboðum, Annáli beiðna, Eyðingaskrá, Keyrsluskrá keðju, Notkunarskrá mállíkana og Dagleg mállíkananotkun](/img/help/foundation/bifrost-1039-2-history.png)

Skjámyndirnar sýna aðgerðir í einni uppsetningu. Hvaða færslur þú sérð fer eftir uppsetningu og heimildum.

| Færsla | Það sem hún opnar |
| --- | --- |
| **Mælaborð** | [Bifröst mælaborð](/help/foundation/bifrost-dashboards/), listann yfir öll mælaborð. |
| **Bifröst keðjur** | Þegar Bifröst stjórnandi er uppsettur: [listann yfir keðjur](/help/orchestrator/playbooks/). |
| **Ferill** | Skrárnar: [Bifröst skilaboð](/help/foundation/bifrost-messages/) til að skoða biðröðina, **Annáll beiðna** til að rannsaka útleiðarbeiðnir og **Eyðingaskrá**. Uppsett forrit bæta sínum skrám hér við, til dæmis **Keyrsluskrá keðju** (Bifröst stjórnandi), **Ferilskrá kortaaðgerða** (Bifröst Ísland Fjárstýring) og **Notkunarskrá mállíkana** og **Dagleg mállíkananotkun** (Bifröst mállíkön). |
| **Fletta** | Gögn: **Minni fyrirtækis**, **Notandaminni**, **Þýðingar Bifröst**, **Samþætting Bifröst** og **Skilaboðagerðir**, sem sýna [hvaða aðgerðir eru virkar fyrir þig](/help/foundation/bifrost-message-types/). Uppsett forrit bæta gagnasíðum sínum hér við, til dæmis **Bifreiðagögn** (Bifröst Ísland). |
| **Uppsetning** | [Uppsetningu Bifröst](/help/foundation/bifrost-setup/). **Uppruni seta** opnar [uppruna seta allra notenda](/help/foundation/session-source-approval/#session-sources); aðeins samþykktarkerfisstjóri sér aðgerðina og listinn finnst ekki í leit. Uppsett Bifröst-forrit með uppsetningarsíðu bætir uppsetningaraðgerð sinni í þennan flokk og í **Tengt > Uppsetning**. |
| **Verkfæri** | **Finna forrit** opnar listann [Bifröst-forrit](/help/foundation/bifrost-apps/). Uppsett forrit bæta verkfærum sínum hér við, til dæmis **Töflugögnum** úr Bifröst stjórnanda. |
| **Leyfi** | **Samstilla leyfi** les leyfið aftur frá leyfisþjónustunni, eins og í Uppsetningu Bifröst, fyrir leyfisstjóra. **Tengingastaða** og **Leyfisnotkun** eru fyrir leyfisstjóra í Business Central á netinu. Umsjónarsíður samstarfsaðila og viðskiptavina birtast aðeins í fyrirtæki sem er skráð fyrir þær. |
| **Kort** | Þegar Bifröst Ísland Fjárstýring er uppsett: kortasíður forritsins. |
| **Tengingar** | Tenglar sem hjálpa þér að finna Bifröst í verslun aðstoðarmannsins. |

Uppsett Bifröst-forrit getur einnig bætt eigin flokki við valmyndastikuna. Bifröst CSP bætir til dæmis við flokknum **CSP** með listum sínum.

**Tengt** veitir einnig aðgang að þessum síðum. **Bifröst skilaboð**, **Annáll beiðna**, **Eyðingaskrá**, **Mælaborð**, **Tengingastaða**, **Leyfisnotkun** og umsjónarsíður samstarfsaðila og viðskiptavina eru talin beint upp. Uppsett forrit bæta einnig við beinum færslum: **Bifröst keðjur** og **Keyrsluskrá keðju** (Bifröst stjórnandi), **Notkunarskrá mállíkana** og **Dagleg mállíkananotkun** (Bifröst mállíkön) og **Ferilskrá kortaaðgerða** (Bifröst Ísland Fjárstýring). Aðrar færslur eru í flokkunum **Fletta** (með minnissíðurnar tvær undir **Minni**), **Uppsetning** og **Verkfæri**. Síður sem uppsett forrit bæta undir **Forrit**, til dæmis kortasíðurnar, eru í flokknum **Forrit**. Þú sérð aðeins færslur sem eiga við uppsetningu þína og heimildir. **Tengingastaða** og **Leyfisnotkun** birtast ekki í uppsetningu á staðnum eða fyrir DEV-viðbót í sandkassa á netinu. Leyfisstjórnunarheimild þarf til að opna umsjónarsíður samstarfsaðila og viðskiptavina. **Tengingar** birtast í raunumhverfi Business Central á netinu. Undir **Tengt** eru sömu tenglar í flokknum **Forritaverslanir fyrir gervigreindarfulltrúa**.

Upplýsingareitirnir [Virk bakgrunnsverkefni](/help/foundation/active-tasks-fact-box/) og [Bakgrunnslotur](/help/foundation/bg-sessions-fact-box/) hjálpa þér að fylgjast með vinnslu. Báðir eru faldir sjálfgefið; notaðu **Sérstilla** til að bæta þeim á síðuna.

Við bilanagreiningu skaltu byrja á vísinum **Misheppnuð skilaboð (24 klst.)** eða **Misheppnuð köll út (24 klst.)** og skoða síðan skilaboðin eða annálinn áður en uppsetningu er breytt.
