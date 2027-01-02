---
id: card-settlement-card
title: "Kortauppgjör: spjald"
---

Spjaldið **Kortauppgjör** sýnir eitt uppgjör og er skrifvarið. Opnaðu það með **Spjald** á listanum [Kortauppgjör](/help/iceland-treasury/card-settlements/).

- Í **Almennt** má sjá færsluhirði, auðkenni söluaðila og uppgjörs, uppgjörsdag og útborgunardag, gjaldmiðil, stöðu, auðkenni reiknings hjá þjónustunni og tilvísun í bankayfirlit. Hakað er við **Breytt hjá þjónustu** þegar þjónustan skilar síðar annarri upphæð eða öðrum gjaldmiðli.
- Undir **Skilaðar upphæðir** má sjá brúttófjárhæð, frádrátt, þóknun, nettófjárhæð og fjölda sölunóta.
- Undir **Línur** má sjá númer sölunóta, færslutegundir, fjárhæðir og sundurliðun gjalda.
- Undir **Gjöld** má sjá frádráttarkóða, fjárhæðir, gjaldmiðla og lýsingar.

## Uppgjör frá Rapyd

Rapyd skilar aðeins nettóupphæð uppgjörs og því eru brúttóupphæð, frádráttur og þóknun 0. Gjöldin eru á línunum og **Gjöld** er tómt.

**Staða pörunar** á línunum sýnir hvort línan tilheyrir skuldfærslu í Business Central. Greiðsla er aðeins pöruð eftir auðkenni, aldrei eftir upphæð.

| Staða pörunar | Merking |
| --- | --- |
| Pöruð | Línan tilheyrir einni skuldfærslu. |
| Pöruð - upphæð víkur frá | Auðkennin passa en upphæð eða gjaldmiðill er ekki sá sami og á skuldfærslunni. |
| Ópöruð | Engin skuldfærsla fannst, fleiri en ein fundust eða skuldfærslan tilheyrir þegar annarri línu. |
| Ekki skuldfærsla | Línan er endurgreiðsla eða bakfærsla. |

Hakað er við **Breytt hjá þjónustu** þegar þjónustan skilar síðar öðrum upphæðum, öðrum gjaldmiðli eða öðru uppgjöri fyrir línuna. Vistuðu gildunum er ekki breytt.
