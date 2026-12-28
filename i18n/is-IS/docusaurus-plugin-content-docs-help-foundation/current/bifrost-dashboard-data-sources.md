---
id: bifrost-dashboard-data-sources
title: "Gagnagjafar mælaborðs"
---

**Gagnagjafar mælaborðs** sýnir hvaðan tölur [mælaborðs](/help/foundation/bifrost-dashboards/) koma. Hver lína er einn gagnagjafi sem er lesinn þegar mælaborðið uppfærist. Síðan er skrifvarin. Gagnagjafar eru skrifaðir ásamt mælaborðinu og fjarlægðir þegar mælaborðið er fjarlægt.

Opnaðu síðuna með **Gagnagjafar** á lista mælaborða eða í skoðara mælaborðs. Hún sýnir þá aðeins gagnagjafa þess mælaborðs.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði mælaborðs** | Mælaborðið sem þessi gagnagjafi fyllir. |
| **Raðnúmer** | Staða gagnagjafans meðal gagnagjafa mælaborðsins. |
| **Lykill gagnagjafa** | Lykillinn sem mælaborðið finnur gögn þessa gagnagjafa undir. |
| **Skilaboðategund** | Lestraraðgerðin sem uppfærslan kallar á til að sækja gögnin. |
| **Athugasemd** | Athugasemd um þennan gagnagjafa. |
| **Hámarksfjöldi síðna** | Stilling höfundar um hve margar síður af svari í síðum uppfærslan les úr þessum gagnagjafa (sjálfgefið 50). Engin efri mörk eru á gildinu. Gagnagjafi stoppar við eigin hámark eða þegar gögnin klárast. |
| **Síðustærð** | Stilling höfundar um hve margar línur uppfærslan les á hverri síðu (sjálfgefið 1000). Engin efri mörk eru á gildinu. |
| **Beiðni** | Beiðnin sem uppfærslan sendir þeirri aðgerð. |

## Aðgerðir {#actions}

Síðan hefur engar eigin aðgerðir. Notaðu bakkhnappinn til að fara aftur í mælaborðið.

## Algeng verkefni {#common-tasks}

- **Finna hvað fæðir myndrit:** berðu gögn myndritsins saman við **Lykill gagnagjafa** og lestu **Beiðni**.
- **Skilja hæga uppfærslu:** hleðslusvæðið sýnir fyrir gagnagjafann sem lauk síðast fjölda síðna, línur og tíma í millisekúndum. Gögn uppfærslunnar geyma þessar tölur fyrir hvern gagnagjafa ásamt stöðu hans (hlaðinn, brást eða ekki hlaðinn) svo þú sjáir hvaða gagnagjafi er hægur.
