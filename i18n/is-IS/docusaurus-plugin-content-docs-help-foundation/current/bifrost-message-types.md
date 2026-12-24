---
id: bifrost-message-types
title: "Bifröst-skilaboðagerðir"
---

Listinn **Bifröst-skilaboðagerðir** hjálpar notendum og kerfisstjórum að sjá hvaða uppsettu aðgerðir eru virkar fyrir núverandi notanda og hvers vegna aðgerð kann að vera ótiltæk. Opnaðu **Skilaboðagerðir** frá [Bifröst](/help/foundation/bifrost/) eða [Uppsetningu Bifröst](/help/foundation/bifrost-setup/). Listinn lýsir uppsettu forritunum þínum; þessi hjálparsíða útskýrir listann en telur ekki upp aðgerðir þeirra.

## Dálkar og afmarkanir {#columns-and-filters}

| Dálkur | Lýsing |
| --- | --- |
| **Heiti**, **Lýsing** | Heiti og lýsing aðgerðarinnar úr uppsetta forritinu. |
| **Afmarkanir töflunúmer** | Taflan sem aðgerðin afmarkar eða núll ef hún afmarkar ekki tiltekna töflu. |
| **Stefna** | Hvort aðgerðin er innleið eða útleið. |
| **Virkt fyrir þig** | Hvort aðgerðin er virk fyrir þinn notanda. Sjá ástæðuna í **Tiltækileika**. |

Listinn sýnir fyrst virkar aðgerðir. Veldu **Sýna allt** til að hafa óvirkar aðgerðir með og síðan **Sýna aðeins virkar** til að fara aftur í virka listann. Þegar aðgerð er valin uppfærast bæði upplýsingaspjöldin.

## Tiltækileiki {#availability}

Upplýsingaspjaldið **Tiltækileiki** sýnir **Virkt fyrir þig**, **Hópurinn þinn** og **Ástæða**. Hópurinn þinn er sá sem þér er úthlutað eða sjálfgefni hópurinn ef enginn er úthlutaður. Ástæðan útskýrir hvort hópurinn þinn, heimild sem vantar, bókunarheimild eða forritið sem býður aðgerðina hafi áhrif á tiltækileikann.

Ef aðgerð er ótiltæk skaltu fyrst lesa ástæðuna. Biddu kerfisstjórann þinn að kanna viðeigandi hóp, heimild eða forritsuppsetningu; að sýna allar aðgerðir veitir ekki aðgang að þeim.

## Hópar {#groups}

Upplýsingaspjaldið **Hópar** sýnir kóða og heiti hvers hóps, hvort hann er sjálfgefinn, hvort hann **Gerir þessa tegund óvirka** og fjölda í reitnum **Meðlimir**. Fyrir sjálfgefna hópinn eru notendur án úthlutaðs hóps taldir með.

Þetta er yfirlit til lestrar. Kerfisstjórar geta valið hópkóða til að opna spjald hans eða valið **Hópar…** til að opna [Bifröst-hópa](/help/foundation/bifrost-groups/) og breyta óvirkum aðgerðum hópsins. Breytingarnar hafa áhrif á meðlimi hópsins.

## Hlaða niður hjálp {#download-help}

Veldu aðgerðirnar sem þú þarft og síðan **Hlaða niður hjálp**. JSON-skráin inniheldur hjálp þeirra úr uppsettu forritunum og samsvarar því umhverfinu sem þú notar. Til að finna aðgerðir fyrir fulltrúa notarðu MCP-verkfærin `describe_domains` og `describe_message_type` eða `Help.MessageTypes.Get` og `Help.Implementation.Get`.

Til að rannsaka aðgerð sem vantar velurðu **Sýna allt**, velur aðgerðina og lest **Tiltækileika** áður en þú biður kerfisstjóra að breyta aðgangi.
