---
id: bifrost-setup-wizard
title: "Uppsetningarleiðsögn Bifröst"
---

**Uppsetningarleiðsögn Bifröst** er eini áfangastaður allra uppsetningartilkynninga Bifröst. Ekkert einstakt Bifröst-forrit sýnir eigin uppsetningartilkynningu — þegar eitthvað þarfnast athygli (leyfissamningurinn, útleiðar HTTP, auðkenni, prufuleyfið, tengingin við MCP-þjóninn) vísar [Uppsetning Bifröst](/help/foundation/bifrost-setup/) hingað og leiðsögnin fer yfir öll forrit sem eru uppsett.

Opnaðu hana úr listanum Uppsetning með hjálp, með **Uppsetningarleiðsögn** á Uppsetning Bifröst eða með **Hefja uppsetningarleiðsögn** í tilkynningu á Uppsetning Bifröst. Hvert fyrirtæki keyrir hana einu sinni: þar til leiðsögninni er lokið hafnar Bifröst öllum köllum fyrirtækisins.

## Skref

| Skref | Hvað gerist |
| --- | --- |
| **1. Velkomin í Bifröst** | Útskýrir hvað Bifröst geymir hjá Origo (einstefnutætigildi af leigjandaauðkenninu þínu, stillingar þessa fyrirtækis og skilaboðanotkun þess) og sýnir notendaleyfissamninginn. Veldu **Ég samþykki notendaleyfissamninginn** til að halda áfram. |
| **2. Virkja HTTP-biðlarabeiðnir** | Telur upp öll uppsett Bifröst-forrit og hvort þau megi senda útleiðar HTTP-beiðnir. Sjá [HTTP-skref](#http-step). |
| **3. Auðkenni** | Birtist ekki: leiðsögnin fer beint af HTTP-skrefinu á leyfisskrefið. Skráðu auðkenni með **Leyndarmál** á Uppsetning Bifröst - sjá [Auðkennaskref](#credentials-step). |
| **4. Leyfi** | Fer eftir umhverfinu - sjá [Leyfisskref](#licensing-step). |
| **5. MCP-þjónustenging og heimild forrits** | Sýnir vefslóð MCP-þjónsins sem þú bætir við gervigreindarfulltrúann þinn, tengilinn sem kerfisstjóri (Altækur kerfisstjóri eða Forritsstjóri í Microsoft Entra) notar til að heimila Origo Bifrost-fyrirtækjaforritið og tengla á Bifröst-tenginguna í verslunum gervigreindarfulltrúa. |
| **6. Uppsetningu lokið** | Veldu **Ljúka** til að samþykkja leyfissamninginn fyrir þetta fyrirtæki, skrá fyrirtækið hjá leyfisþjónustunni og, í raunumhverfi í skýinu á leyfistegundinni **Prufuleyfi**, virkja prufuna. Á áskrift virkjar **Ljúka** enga prufu. Í uppsetningu á staðnum, eða í DEV-viðbót í sandkassa í skýinu, samþykkir **Ljúka** leyfissamninginn, skráir fyrirtækið ekki hjá leyfisþjónustunni og virkjar prufuleyfi umhverfisins ef það hefur ekki verið virkjað. Í matsfyrirtæki utan raunumhverfis (fyrirtæki sem er merkt sem matsfyrirtæki og ber heiti sýnifyrirtækis frá Microsoft) samþykkir **Ljúka** ekki leyfissamninginn, skráir ekki fyrirtækið og virkjar ekkert prufuleyfi, enda er þess ekki þörf þar. Ef kveikt er á **Virkja ráðlagðar varðveislureglur** býr **Ljúka** þær einnig til og virkjar þær - sjá [Varðveislureglur](#retention-policies). Aðstoðaða uppsetningin er þá merkt sem lokið. |

### HTTP-skref {#http-step}

Flest Bifröst-forrit þurfa útleiðar HTTP — Bifröst Foundation þarf það til að ná sambandi við leyfisþjónustuna. Skrefið sýnir listann [Bifröst-forrit](/help/foundation/registered-apps/) með HTTP-stöðu hvers forrits.

-   **Virkja HTTP fyrir öll forrit** birtist hvenær sem að minnsta kosti eitt uppsett Bifröst-forrit er enn með útleiðar HTTP óvirkt. Aðgerðin virkjar útleiðar HTTP fyrir öll forritin á listanum í einu.
-   Ef þú hefur ekki heimild til að breyta stillingum viðbóta er aðgerðin óvirk og athugasemd útskýrir: _„Þú hefur ekki heimild til að breyta stillingum viðbóta. Biddu kerfisstjóra sem hefur SUPER heimildasamstæðuna (eða skrifheimild á töfluna NAV App Setting) um að virkja Leyfa HttpClient-beiðnir fyrir forritin hér að ofan.“_
-   **Staðfesta** les HTTP-stöðu allra forrita aftur án þess að fara af skrefinu.

### Auðkennaskref {#credentials-step}

Hvert uppsett Bifröst-forrit getur skráð auðkennin sem það þarf í sameiginlegu leyndarmálageymsluna (sjá [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/)). Leiðsögnin sýnir ekki skrefið [Auðkenni](/help/foundation/wizard-credentials/): skráðu gildin með **Leyndarmál** á Uppsetning Bifröst.

Auðkenni sem vantar eru aldrei villa, hvorki hér né á Uppsetning Bifröst — auðkenni sem er ekki skráð gerir óvirkar þær aðgerðir sem eru háðar því og hægt er að skrá það síðar með **Leyndarmál** á Uppsetning Bifröst.

### Leyfisskref {#licensing-step}

| Umhverfi | Hvað skrefið sýnir |
| --- | --- |
| **Raunumhverfi (í skýinu), Prufuleyfi** | Prufuskilaboðin: **1.000 notendaskilaboð + 1.000 forritsskráningarskilaboð**, virkjuð einu sinni fyrir hvern Microsoft Entra leigjanda. **Ljúka** virkjar prufuna ef leigjandinn hefur ekki fengið hana áður. Á leyfistegundinni **Prufuleyfi** útskýrir skrefið einnig hvernig áskriftarleyfið hefst: þegar Bifröst samstarfsaðili þinn býður leigjandanum sem viðskiptavin og þú samþykkir. |
| **Raunumhverfi (í skýinu), áskrift** | Virkjun prufuleyfis á ekki við um áskrift og **Ljúka** virkjar ekkert prufuleyfi. [Mánaðarlegir skilaboðakvótar](/licensing/license-types/#monthly-quotas) fyrirtækis og notanda gilda áfram. |
| **Sandkassi (í skýinu)** | **Sandkassaleyfi**: leyfi eru ekki virkjuð í sandkassa. Sjá [Sandkassaumhverfi](/licensing/license-types/#sandbox-environments) um hvernig leyfismálum er háttað í sandkassa. |
| **Á staðnum, eða DEV-viðbót í sandkassa í skýinu** | Prufuleyfi umhverfisins gildir í 90 daga eða fyrir 1.000 skilaboð, hvort sem kemur fyrr, og öll fyrirtæki umhverfisins deila því. **Virkja prufuleyfi** virkjar það í uppsetningunni sjálfri: ekkert er sent til leyfisþjónustunnar og engin notkun er tilkynnt. Aðgerðin sést þar til prufuleyfið hefur verið virkjað; ef þú velur hana ekki virkjar **Ljúka** prufuleyfið. **Virkjað þann** sýnir hvenær prufuleyfið byrjaði og **Staða** sýnir stöðu leyfis í umhverfinu. Prufuleyfi sem er útrunnið er ekki hægt að virkja aftur: veldu **Óska eftir leyfi** á Uppsetning Bifröst til að halda áfram. **Ljúka** lýkur óháð stöðu leyfis. |

Sjá [Leyfi](/licensing/) um leyfislíkanið.

### Varðveislureglur {#retention-policies}

Annálstöflur Bifröst stækka þar til varðveisluregla hreinsar þær. Í síðasta skrefinu er boðið upp á **Virkja ráðlagðar varðveislureglur**. Slökkt er á því í hvert sinn sem leiðsögnin er opnuð. Þegar kveikt er á því býr **Ljúka** til þessar reglur í fyrirtækinu og virkjar þær:

| Tafla | Geymt í |
| --- | --- |
| Bifröst skilaboð, Samþætting Bifröst og Tilkynning Bifröst | 3 mánuði |
| Eyðingaskrá Bifröst | 6 mánuði |
| Tímabundin geymsla fyrir skrár sem hlaðið er upp | 1 viku |
| Annáll beiðna Bifröst | 1 mánuð |

Virkri reglu sem fyrir er er ekki breytt. Óvirk regla sem hefur tímabil eða línur er virkjuð og tímabili hennar er ekki breytt. Óvirkri reglu sem hefur hvorugt er ekki breytt. Þú getur aðeins kveikt á þessu með heimildasamstæðunni Retention Pol. Admin eða SUPER. Annars getur kerfisstjóri valið **Virkja ráðlagðar varðveislureglur** á [Uppsetningu Bifröst](/help/foundation/bifrost-setup/) síðar.

## Ábendingar

-   Ný uppsetning byrjar alltaf á **prufuleyfi**. **Áskriftarleyfið** hefst síðar, þegar leigjandinn samþykkir boð frá Bifröst samstarfsaðila - sjá [Tegundir leyfa](/licensing/license-types/#subscription).
-   Ekkert sem þú gerir í leiðsögninni er óafturkræft: **Til baka** og **Áfram** henda aldrei gildum sem þú hefur þegar skráð og þú getur keyrt leiðsögnina aftur hvenær sem er.
-   **Afturkalla samþykki notendaleyfissamnings** á Uppsetning Bifröst dregur samþykkið til baka fyrir fyrirtækið; keyrðu leiðsögnina aftur til að endurheimta það.
