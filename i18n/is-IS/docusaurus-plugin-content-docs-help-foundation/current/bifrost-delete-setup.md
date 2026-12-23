---
id: bifrost-delete-setup
title: "Uppsetning eyðingaskráningar"
---

Síðan **Uppsetning eyðingaskráningar** stýrir því hvaða töflur í Business Central skrá eyddar færslur í [Eyðingaskrá Bifröst](/help/foundation/bifrost-delete-log/). Hver lína tengir töflu við eyðingaskráningu og getur valfrjálst vistað fulla JSON-mynd af færslunni þegar henni er eytt.

## Reitir

| Reitur | Lýsing |
| --- | --- |
| **Töflukenni** | Auðkenni töflunnar sem á að skrá eyðingar fyrir. Þessi reitur er nauðsynlegur. |
| **Heiti töflu** | Heiti töflunnar (skrifvarið, dregið af taflanúmeri). |
| **Vista færslu** | Þegar virkt er vistuð full JSON-mynd af færslunni í eyðingarskrá þegar henni er eytt. Gagnlegt til eftirlits en eykur geymslunotkun. |

## Ábendingar

-   Bættu aðeins við töflum sem þú þarft virkilega að rekja eyðingar á. Hver rakin tafla eykur álag á eyðingaraðgerðir.
-   Virkjaðu **Vista færslu** þegar þú þarft að vita hvaða gögn færslan innihélt, ekki aðeins að henni var eytt.
-   Hægt er að flytja JSON-gögn úr [eyðingaskránni](/help/foundation/bifrost-delete-log/) með **Flytja út JSON** aðgerðinni.
