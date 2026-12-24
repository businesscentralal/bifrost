---
id: bifrost-delete-log
title: "Eyðingaskrá Bifröst"
---

**Eyðingaskrá Bifröst** er skrifvarin eftirlitsskrá sem skráir allar eyðingar úr töflum sem raktar eru í [uppsetningu eyðingaskráningar](/help/foundation/bifrost-delete-setup/). Hver færsla greinir frá töflu, SystemId eyddu færslunnar, tíma eyðingar og notandanum sem framkvæmdi hana.

## Reitir

| Reitur | Lýsing |
| --- | --- |
| **Færslunúmer** | Raðnúmer sem er úthlutað sjálfkrafa þegar eyðing er skráð. |
| **Töflukenni** | Auðkenni töflunnar sem færslan var eytt úr. |
| **Heiti töflu** | Heiti töflunnar sem færslan var eytt úr. |
| **Kerfiskenni færslu** | SystemId (GUID) eyddu færslunnar. Ytri kerfi geta notað þetta til að bera kennsl á hvaða færslu var fjarlægð. |
| **Eytt þann** | Dagsetning og tími þegar færslunni var eytt. |
| **Notandakenni** | Auðkenni notandans sem eyddi færslunni. |

## Aðgerðir

| Aðgerð | Lýsing |
| --- | --- |
| **Flytja út JSON** | Sækir JSON-mynd sem vistuð var fyrir valda færslu. Aðeins virkt þegar færslan inniheldur geymd gögn (stillt í **Vista færslu** í [uppsetningu eyðingaskráningar](/help/foundation/bifrost-delete-setup/)). |

## Ábendingar

-   Þessi síða er skrifvarin. Færslur eru settar inn sjálfkrafa af eyðingaraðgerðum og er ekki hægt að breyta eða eyða af notendaviðmóti.
-   Ytri kerfi geta borið **Kerfiskenni færslu** saman við eigin færslur til að staðfesta eyðingar.
-   JSON-gögn eru aðeins tiltæk þegar **Vista færslu** er virkt á viðeigandi töflu í [uppsetningu eyðingaskráningar](/help/foundation/bifrost-delete-setup/).
