---
id: playbook-step-logs
title: "Atburðaskrá keðjuskrefa"
sidebar_label: "Atburðaskrá keðjuskrefa"
sidebar_position: 28
---

Hlutinn **Atburðaskrá skrefa** á síðunni [Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/) sýnir hvert skref sem keyrði í einni keyrslu keðju. Skref sem ítrar yfir fylki fær eina línu á hvern hlut. Notaðu hann til að finna hvar keyrsla fór úrskeiðis og hvað aðgerðin fékk og skilaði. Listinn er óbreytanlegur.

Veldu línu til að sjá beiðni hennar og svar í upplýsingareitnum [Valið skref](/help/orchestrator/playbook-step-log-detail-fact-box/).

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Skrefnúmer** | Skrefið sem keyrði. |
| **Ítrunarnúmer** | Númer hlutarins þegar skrefið ítrar yfir fylki; `0` fyrir eitt kall. |
| **Gerð skrefs** | Gerð skrefsins: **Skilaboð** kallaði á aðgerð, **Umbreyting** undirbjó gögn staðbundið og **Stöðva með villu** lauk keyrslunni sem misheppnaðri. Skref af gerðinni **Bíða eftir staðfestingu** fær línu þegar keyrslan er staðfest en enga línu þegar henni er hafnað eða hún rennur út. Skref þar sem **Breytanlegur listi** er útfylltur fær línuna um leið og keyrslan stöðvast, með stöðuna _Bíður staðfestingar_, og heldur henni líka þegar keyrslunni er hafnað eða hún rennur út: **Beiðni send** geymir upphaflegu línurnar og **Svar móttekið** hverja breytingu og hverja línu sem var fjarlægð eða sett aftur inn. Svarið er einnig í [Upplýsingum um keðjukeyrslu](/help/orchestrator/playbook-instance-card/#confirmation-answer). |
| **Skilaboðagerð** | Aðgerðin sem skref af gerðinni **Skilaboð** keyrði. Autt fyrir skref af öðrum gerðum. |
| **Staða** | Niðurstaða skrefsins: _Lokið_ (grænt), _Mistókst_ (rautt) eða _Hætt við_ þegar skrefi eða hlut var sleppt eða ekki lokið, þegar breytingar voru afturkallaðar, eða þegar hlutur í skrefi af tegundinni **Athugun** sem endurtekur sig fékk svarið nei; ástæðan er í **Villuboð** eða **Niðurstaða**. Skref af gerðinni **Bíða eftir staðfestingu** þar sem **Breytanlegur listi** er útfylltur er með stöðuna _Bíður staðfestingar_ á meðan keyrslan bíður. Línan heldur þeirri stöðu þegar keyrslunni er hafnað eða enginn svarar í tæka tíð. |
| **Tímalengd** | Hversu lengi skrefið tók. |
| **Villuboð** | Hvers vegna skrefið mistókst eða hvers vegna því var sleppt. Ef skrefið keyrði aðra keðju sem mistókst birtast villuboð þeirrar keðju hér, einnig þegar skrefið sjálft er með stöðuna _Lokið_ eða _Hætt við_. Ef skrefið mistókst vegna eigin árangursskilyrðis kemur skilyrðið fyrst. |
| **Niðurstaða** | Niðurstaða sem er ekki villa, til dæmis **Athugun** sem svaraði nei, leit þar sem ekkert var að reyna eða tilraun sem er ekki lokið enn. |
| **Staðfesting** | Fyrir skref sem er stillt til að staðfesta út frá forskoðun sinni: fjöldinn í forskoðuninni og fjöldinn sem var notaður til að staðfesta, eða hvers vegna staðfestingu var hafnað. Fyrir skref af gerðinni **Bíða eftir staðfestingu**: hver staðfesti keyrsluna, hvenær og hver ræsti hana. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Sækja beiðni** | Sækir beiðni aðgerðarinnar eða inntak umbreytingarinnar, sem JSON-skrá. |
| **Sækja svar** | Sækir svar aðgerðarinnar eða niðurstöðu umbreytingarinnar, sem JSON-skrá. |
| **Sækja vinnusvæði** | Sækir gildin sem keðjan hafði safnað þegar skrefið mistókst. Aðeins í boði á línum sem mistókust. |

## Algeng verk {#common-tasks}

- **Finna orsök villu:** leitaðu að fyrstu rauðu línunni, lestu **Villuboð** og berðu síðan beiðnina í upplýsingareitnum **Valið skref** saman við það sem aðgerðin eða umbreytingin býst við. Þegar aðgerðin svaraði með lista yfir vandamál sýna **Villuboð** fyrsta vandamálið og, ef vandamálin eru fleiri, fjölda hinna; allur listinn er í **Svar móttekið**. Ef engin lína er rauð skaltu leita að línu með stöðuna _Lokið_ eða _Hætt við_ þar sem **Villuboð** sýna villu en ekki aðeins ástæðu þess að skrefinu var sleppt: skrefið [keyrði aðra keðju](/help/orchestrator/playbook-steps/#run-another-playbook) sem mistókst. Opnaðu keyrslu þeirrar keðju í [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/) til að sjá skrefið sem mistókst og, ef um lista yfir vandamál er að ræða, allan listann.
- **Yfirfara staðfestingu:** lestu **Staðfesting** ásamt **Staða** og **Villuboð**. Í skrefi sem staðfestir út frá forskoðun sinni skráir athugasemdin fjöldann sem var notaður til að staðfesta; staðan sýnir hvort skrefinu lauk með árangri.
