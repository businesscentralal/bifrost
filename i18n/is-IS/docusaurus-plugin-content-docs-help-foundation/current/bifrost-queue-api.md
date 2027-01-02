---
id: bifrost-queue-api
title: "Bifrost Queue API"
---

Notaðu þessa API-síðu til að senda Bifröst skilaboð í ósamstillta vinnslu. Business Central vistar beiðnina, býr til bakgrunnsverk og skilar svarinu síðar í gegnum response-endapunkt eða vefkróka.

## Endapunktur

`/api/origo/bifrost/v1.0/queues`

## Hlutverk síðunnar

-   Tekur við Bifröst-beiðni með type, source, subject og data.
-   Býr til Bifröst skilaboðafærslu fyrir núverandi notanda.
-   Setur vinnsluna í bakgrunn og skilar tilvísun í skilaboðin.

## Vinnsla skilaboða reynd aftur {#retrying-a-message}

Aðgerðin `Microsoft.NAV.RetryTask` á skilaboðum í biðröð vinnur aftur úr þeim í bakgrunni.

| Skilaboðin | Svar |
| --- | --- |
| Vinnslan tókst | Villa. Ekkert verkefni er stofnað og skilaboðin og svar þeirra eru óbreytt. |
| Vinnslan mistókst, fór aldrei fram eða hætt var við hana | Skilaboðin eru sett aftur í vinnslu. |
| Verkefni skilaboðanna er í bið eða í gangi | Skilaboðin eru ekki sett aftur í vinnslu. |

Skilaboð sem unnið var úr áður en Business Central vistaði niðurstöðuna teljast hafa tekist ef vistaða svarið hefur stöðuna `Success`.

Notandi getur unnið aftur úr skilaboðum sem tókust á síðunni [Bifröst skilaboð](/help/foundation/bifrost-messages/), að fenginni staðfestingu.
