---
id: bifrost-user-setup-editor
title: "Ritill notandauppsetningar"
---

Í **Ritli notandauppsetningar** stillir þú hvern notanda Bifröst: hóp, gjaldfærslutegund,
hvernig uppruni setu er samþykktur, mánaðarlegan skilaboðakvóta, eigin reitaaðgangsreglur notandans, tengingu notandans við færslur í
Business Central og eigin kerfisleiðbeiningar.

## Almennt {#general}

| Reitur | Lýsing |
| --- | --- |
| **Notandi** | Notandinn sem þú breytir uppsetningu fyrir. |
| **Hópkóði** | Hópur þessa notanda eða forrits. Tómt gildi notar sjálfgefinn hóp. Aðeins notandi sem má breyta hópum getur breytt honum. |
| **Tungumálakóði** | Valfrjáls. Þitt eigið tungumál fyrir Bifröst-skilaboð. Það er notað á undan tungumáli hópsins þíns og gildir þegar beiðni tilgreinir ekkert tungumál. Hafðu reitinn auðan til að nota tungumál hópsins. Sjá [Hvaða tungumál er notað](/help/foundation/bifrost-groups/#which-language-is-used). |
| **Virkt tungumál** | Lesskráð. Tungumálið sem Bifröst notar fyrir þennan notanda þegar beiðni tilgreinir ekkert, til dæmis enska (Bandaríkin) (1033). |
| **Virkur uppruni tungumáls** | Lesskráð. Hvaðan virka tungumálið kemur: **Notandi**, **Hópur**, **Sjálfgefinn hópur**, **Uppsetning Bifröst**, **Upplýsingar um fyrirtæki** eða **Innbyggt**. |
| **Er með reitaaðgangsfærslu** | Lesskráð. Hvort notandinn hefur eigin línur í reitaaðgangi. Eigin línur koma í stað allra reitaaðgangsreglna hópsins. |
| **Virkur uppruni leiðbeininga** | Lesskráð. Hvort kerfisleiðbeiningarnar koma frá notandanum, hópi notandans eða sjálfgefna hópnum. |
| **Gjaldfærslutegund** | Lesskráð. Sem hvað skilaboð þessa notanda eru gjaldfærð: **Notandi**, **Forritsskráning**, **Innri**, **Sýniumhverfi** eða **Þjónustuaðili**. Ákvörðuð þegar notandinn er settur upp og uppfærð með **Samstilla** á síðunni Uppsetning Bifröst og með daglegu notkunarsamstillingunni. Notandi samstarfsaðila með framselda heimild er **Þjónustuaðili** á öllum leyfistegundum; annars eru aðeins **Notandi** og **Forritsskráning** notuð á prufuleyfi. Sjá [Gjaldfærslutegundir í áskrift](/licensing/license-types/#charge-types). |
| **Tegund samþykktar** | Hvort uppruni skilaboða er samþykktur sjálfvirkt eða krefst samþykktar fyrir þennan notanda. Þegar krafist er samþykktar þarf að samþykkja nýjan uppruna á síðunni [Samþykkja uppruna setu](/help/foundation/session-source-approval/) áður en skilaboð frá honum eru móttekin. |
| **Kóði mállíkans** | Sýndur þegar [Bifröst mállíkön](/language-models/) eru uppsett: mállíkanið sem þessi notandi spjallar við í [Spjalla með Bifröst](/help/language-models/bifrost-chat/). Til og með Bifröst mállíkönum 28.0.7: þegar hann er auður er spjallið ekki í boði fyrir þennan notanda. Frá 28.0.8 (væntanlegt, ekki enn gefið út): þegar hann er auður spjallar notandinn við kóðann á hópnum sínum, annars kóðann á sjálfgefna hópnum; spjallið er aðeins ekki í boði þegar enginn þeirra hefur kóða. |
| **Gildandi kóði mállíkans** | Væntanlegt í Bifröst mállíkönum 28.0.8 (ekki enn gefið út). Lesskráð. Mállíkanið sem þessi notandi spjallar við: eigin kóði notandans, annars kóðinn á hópi notandans, annars kóðinn á sjálfgefna hópnum. |
| **Uppruni kóða mállíkans** | Væntanlegt í Bifröst mállíkönum 28.0.8 (ekki enn gefið út). Lesskráð. Hvaðan gildandi kóðinn kemur: **Notandi**, **Hópur** eða **Sjálfgefið**. Auður þegar enginn kóði gildir. |

## Mánaðarlegur kvóti {#monthly-quota}

| Reitur | Lýsing |
| --- | --- |
| **Mánaðarlegur skilaboðakvóti notanda** | Hámarksfjöldi gjaldskyldra skilaboða sem notandinn má nota í almanaksmánuði, á hvorri leyfistegundinni sem er. `0` þýðir engin takmörk. Þegar kvótanum er náð er köllum notandans hafnað til næsta mánaðar. Telur öll skilaboð notandans í mánuðinum, hver sem gjaldfærslutegund þeirra er - sjá [Hvernig mánaðarlegu kvótarnir eru taldir](/licensing/license-types/#how-monthly-quotas-are-counted). |

## Tengdar færslur {#linked-records}

Þessir reitir tengja notandann við færslur í Business Central svo kerfið þekki samhengi hans sjálfkrafa.

| Reitur | Lýsing |
| --- | --- |
| **Fjárhagsreikn.nr. (til/frá eiganda)** | Fjárhagsreikningurinn sem notaður er fyrir viðskipti til/frá eiganda. |
| **Starfsmannanr.** | Starfsmaðurinn sem er tengdur notandanum. |
| **Viðskiptavinarnr.** | Viðskiptavinurinn sem er tengdur notandanum. |
| **Lánardrottnsnr.** | Lánardrottinninn sem er tengdur notandanum. |
| **Forðanr.** | Forðinn sem er tengdur notandanum. |
| **Kóði sölumanns** | Sölumaðurinn/innkaupaaðilinn sem er tengdur notandanum. |
| **Tengiliðsnr.** | Tengiliðurinn sem er tengdur notandanum. |
| **Kóði birgðageymslu** | Sjálfgefin birgðageymsla notandans. |

## Reitaaðgangur {#field-access}

Hlutinn **Reitaaðgangur** sýnir eigin [reitaaðgangsreglur Bifröst](/help/foundation/bifrost-field-accesses/) notandans, með sömu reitum og sú síða: **Töflunúmer**, **Heiti töflu**, **Reitur nr.**, **Heiti reits** og **Tegund takmarkana**. Reglur sem notandinn fær frá Bifröst-hópi eru ekki sýndar hér; þær eru á spjaldi hópsins. Þegar notandinn hefur eigin reglur koma þær í stað allra reitaaðgangsreglna hópsins (sjá **Er með reitaaðgangsfærslu**).

Þú getur bætt við, breytt og eytt reglum notandans beint á spjaldinu. Ný regla tilheyrir alltaf notanda spjaldsins. Reglurnar eru prófaðar á sama hátt og á síðunni Reitaaðgangur Bifröst og aðeins stjórnandi Bifröst (BIFROST Full ori) getur breytt þeim.

## Kerfisleiðbeiningar {#system-prompt}

Eigin texti á markdown-sniði sem gefur gervigreindinni viðbótarleiðbeiningar í spjalli, þegar
forrit sem býður upp á spjall, svo sem [Bifröst mállíkön](/language-models/), hefur verið sett upp og stillt. Notaðu hann til að laga hegðun gervigreindarinnar að notandanum, bæta við
samhengi fyrirtækisins eða takmarka svör við tiltekin svið.

Textinn vistast sjálfkrafa skömmu eftir að þú hættir að skrifa og einnig þegar þú yfirgefur reitinn, lokar síðunni eða ferð á annan notanda. Bendillinn, valið og skrunstaðan haldast óbreytt meðan vistað er og texti sem þú slærð inn er aldrei leystur af hólmi með eldri vistaðri útgáfu. Drög sem ekki tókst að vista haldast í ritlinum. **Virkur uppruni leiðbeininga** sýnir Notandi, Hópur eða Sjálfgefið.

![Ritill kerfisleiðbeininga með upplýsingareitnum Forskoðun notandauppsetningar](/img/help/foundation/bifrost-user-setup-editor-1039.png)

Upplýsingareiturinn [Forskoðun notandauppsetningar](/help/foundation/bifrost-user-setup-fact-box/) sýnir gjaldskyld skilaboð notandans í þessum og síðasta mánuði og heiti tengdu færslnanna.

## Sjá einnig {#see-also}

-   [Forskoðun notandauppsetningar](/help/foundation/bifrost-user-setup-fact-box/) – Fljótlegt yfirlit
-   [Samþykkja uppruna setu](/help/foundation/session-source-approval/) – Samþykkja uppruna skilaboða fyrir notandann þinn
-   [Mánaðarlegir kvótar](/licensing/license-types/#monthly-quotas) – Mánaðarlegur kvóti fyrirtækis og notanda
