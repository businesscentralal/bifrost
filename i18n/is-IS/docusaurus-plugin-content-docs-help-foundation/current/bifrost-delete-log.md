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
| **Flytja út JSON** | Sækir JSON-mynd sem vistuð var fyrir valda færslu. Aðeins virkt þegar færslan inniheldur geymd gögn (stillt í **Vista færslu** í [uppsetningu eyðingaskráningar](/help/foundation/bifrost-delete-setup/)). **Væntanlegt:** skráin mun aðeins innihalda það sem þú mátt lesa í gegnum Bifröst. Þetta mun einnig eiga við um kerfisstjóra. |

### Hverju er sleppt í Flytja út JSON (væntanlegt)

:::note
Væntanleg virkni: þessar takmarkanir á útflutningi eru ekki tiltækar í núverandi útgáfu. Núverandi útgáfa sækir vistuðu gögnin óbreytt.
:::

-   Reitum sem þú mátt ekki lesa er sleppt: reitum sem eru lokaðir í Reitaaðgangi Bifröst, reitum sem Bifröst lokar sjálfgefið og reitum sem vísa í töflu sem þú getur ekki lesið. Reitum sem eru ekki lengur í töflunni er líka sleppt. Þá er almenn skýring í skránni.
-   Ef þú mátt ekki lesa töfluna eða færsluna er ekkert sótt og skilaboð segja hvers vegna.
-   Sumar töflur, til dæmis töflur tölvupósts, eru lokaðar öllum. Vistuðu gögnin eru áfram í skránni.
-   Kerfisstjóri getur opnað töflu eða reit sem er sjálfgefið lokaður með línu af gerðinni **Engin** í Reitaaðgangi Bifröst.

## Ábendingar

-   Þessi síða er skrifvarin. Færslur eru settar inn sjálfkrafa af eyðingaraðgerðum og er ekki hægt að breyta eða eyða af notendaviðmóti.
-   Ytri kerfi geta borið **Kerfiskenni færslu** saman við eigin færslur til að staðfesta eyðingar.
-   JSON-gögn eru aðeins tiltæk þegar **Vista færslu** er virkt á viðeigandi töflu í [uppsetningu eyðingaskráningar](/help/foundation/bifrost-delete-setup/).
