---
id: bifrost-user-setup-list
title: "Uppsetning notanda Bifröst"
---

Síðan **Uppsetning notanda Bifröst** sýnir uppsetningu Bifröst fyrir hvern notanda: hópinn sem notandinn
tilheyrir, hvaðan kerfisleiðbeiningar notandans koma og sem hvað skilaboð hans eru gjaldfærð. Opnaðu línu til
að breyta henni í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/). Upplýsingareiturinn
[Forskoðun notandauppsetningar](/help/foundation/bifrost-user-setup-fact-box/) sýnir notkun Bifröst og tengdar færslur
valins notanda. Hún sýnir ekki kerfisleiðbeiningarnar; dálkurinn **Virkur uppruni leiðbeininga** sýnir hvaðan þær koma.

## Hvenær lína verður til {#when-a-row-is-created}

Uppsetning Bifröst fyrir notanda verður ekki til þegar notandinn sendir fyrstu skilaboðin. Hún verður til á einhvern þessara hátta:

-   Kerfisstjóri bætir henni við fyrir fram með **Nýtt** (sjá hér að neðan).
-   Í fyrsta sinn sem aðstoðarmaður notandans spyr Bifröst hver notandinn sé. Aðstoðarmenn gera það þegar þeir tengjast og það er yfirleitt fyrsta kallið þeirra.
-   Þegar notandinn opnar Bifröst-spjallið eða þennan lista.

Önnur köll stofna ekki uppsetninguna.

## Bæta notanda við fyrir fram með Nýtt {#add-a-user-in-advance-with-new}

Kerfisstjóri Bifröst, eða notandi með heimildasamstæðuna SUPER, getur valið **Nýtt** til að bæta við notanda sem hefur enga uppsetningu enn. Ritillinn opnast með uppflettingu sem sýnir aðeins þá Business Central notendur sem eru til en hafa enga uppsetningu. Veldu notandann til að stofna uppsetninguna.

Nýja uppsetningin fær sömu sjálfgildi og sjálfvirk stofnun: **Gjaldfærslutegund** er ákvörðuð þegar uppsetningin er stofnuð, og upphaflegur mánaðarlegur skilaboðakvóti og önnur sjálfgildi koma úr [Uppsetningu Bifröst](/help/foundation/bifrost-setup/). Aðrir reitir eru læstir þar til notandinn hefur verið valinn. Eftir það getur kerfisstjórinn stillt hópinn, kerfisleiðbeiningarnar og kvótana áður en notandinn notar Bifröst í fyrsta sinn.

Þegar notandinn notar Bifröst í fyrsta sinn helst uppsetningin sem bætt var við fyrir fram óbreytt. Enginn annar getur bætt við uppsetningu handvirkt: aðrir notendur sjá enga aðgerð **Nýtt** og geta aðeins fengið sína eigin uppsetningu með sjálfvirkri stofnun.

## Skilaboð, gjaldfærsla og kvóti {#messages-charging-and-quota}

-   **Skráning.** Skilaboð notandans eru skráð á þann notanda, með eða án uppsetningar.
-   **Gjaldfærsla.** Notandi með uppsetningu er gjaldfærður eftir **Gjaldfærslutegund** í uppsetningunni. Notandi án uppsetningar getur samt notað Bifröst og er gjaldfærður úr þeim potti sem á við um reikninginn: **Notandi** fyrir einstakling, **Forritsskráning** fyrir forrit.
-   **Kvóti notanda.** **Mánaðarlegur skilaboðakvóti notanda** er reitur í uppsetningunni, svo notandi án uppsetningar hefur engan eigin kvóta. Kvótar fyrirtækisins og pottanna gilda um alla notendur. Sjá [Hvernig mánaðarlegu kvótarnir eru taldir](/licensing/license-types/#how-monthly-quotas-are-counted).
-   **Fjöldi notenda.** Leyfið telur einstaka notendur sem hafa uppsetningu með stöðuna **Virkur** í að minnsta kosti einu fyrirtæki. Hver notandi er talinn einu sinni þvert á öll fyrirtæki. Notandi án uppsetningar, eða aðeins með óvirkar uppsetningar, er ekki talinn.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Öryggiskenni notanda** | Einstakt öryggisauðkenni Business Central notandans. |
| **Notandanafn** / **Fullt nafn notanda** | Notandinn (lesskráð, dregið af öryggiskenni notanda). |
| **Hópkóði** | Hópur þessa notanda eða forrits. Tómt gildi notar sjálfgefinn hóp. Aðeins notandi sem má breyta hópum getur breytt honum. |
| **Er með reitaaðgangsfærslu** | Lesskráð. Hvort notandinn hefur eigin línur í reitaaðgangi. Eigin línur koma í stað allra reitaaðgangsreglna hópsins. |
| **Virkur uppruni leiðbeininga** | Lesskráð. Hvort kerfisleiðbeiningarnar koma frá notandanum, hópi notandans eða sjálfgefna hópnum. |
| **Gjaldfærslutegund** | Lesskráð. Sem hvað skilaboð þessa notanda eru gjaldfærð: **Notandi**, **Forritsskráning**, **Innri**, **Sýniumhverfi** eða **Þjónustuaðili**. Ákvörðuð þegar notandinn er settur upp og uppfærð með **Samstilla** á síðunni Uppsetning Bifröst og með daglegu notkunarsamstillingunni. Notandi samstarfsaðila með framselda heimild er **Þjónustuaðili** á öllum leyfistegundum; annars eru aðeins **Notandi** og **Forritsskráning** notuð á prufuleyfi. Sjá [Gjaldfærslutegundir í áskrift](/licensing/license-types/#charge-types). |

## Ábendingar {#tips}

-   Notendur sem eru ekki kerfisstjórar sjá aðeins sína eigin færslu á þessari síðu og geta ekki bætt við uppsetningu fyrir aðra.
-   Tengdar færslur (fjárhagsreikningur, starfsmaður, viðskiptamaður, lánardrottinn, forði, sölumaður, tengiliður, birgðageymsla) og kerfisleiðbeiningar eru stilltar í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/). Notandasniðið sem aðstoðarmaður les notar þær.
-   Þegar tengireitur er auður fellur svarið til baka á staðlaða úrlausn Business Central (t.d. Eigandi vinnuskýrslu fyrir Forða, Notandauppsetning fyrir Sölumann).
