---
id: card-settlements
title: "Kortauppgjör"
---

**Kortauppgjör** er skrifvarinn listi yfir uppgjör kortaviðskipta. Notaðu færsluhirði, auðkenni söluaðila, auðkenni uppgjörs og uppgjörsdag til að finna tiltekið uppgjör. Listinn sýnir gjaldmiðil og brúttófjárhæð, frádrátt, þóknun og nettófjárhæð.

Veldu uppgjör og síðan **Spjald** til að opna [upplýsingar um kortauppgjörið](/help/iceland-treasury/card-settlement-card/), þar á meðal útborgunardag, línur og gjöld.

Hakað er við **Breytt hjá þjónustu** þegar þjónustan skilar síðar annarri upphæð eða öðrum gjaldmiðli fyrir vistað uppgjör. Vistuðu gildunum er ekki breytt.

## Flytja inn uppgjör frá Rapyd

Innflutningurinn er í appinu en hefur ekki verið gefinn út. Aðgerðirnar tvær hér fyrir neðan eru faldar þangað til.

1. Fylltu út **Færsluhirðingaraðild** á hverri virkri Rapyd-verslun á síðunni **Verslanir kortaþjónustu**.
2. Veldu **Flytja inn uppgjör frá Rapyd** á síðunni **Kortauppgjör**.
3. Veldu **Frá dagsetningu** og **Til dagsetningar** og síðan **Í lagi**. Stungið er upp á gærdeginum. Hægt er að lesa mest 31 dag í einu og dagur er dagur í UTC.

Skilaboðin sýna hve mörg uppgjör og margar línur bættust við og hve margar línur voru paraðar við skuldfærslu. Dagur er vistaður í heild eða alls ekki. Ef dagur er lesinn aftur bætist aðeins það nýja við. Ekkert er bókað.

Ef lestur mistekst fyrir eina verslun eru hinar samt lesnar og skilaboðin segja frá versluninni, deginum og ástæðunni. Hver innflutningur skráir líka eina línu í **Ferilskrá kortaaðgerða**.

Lína getur borist á undan uppgjöri sínu. Hún er þá vistuð og birtist á uppgjörinu þegar það berst.

**Para skuldfærslur hjá Rapyd** leitar aftur að skuldfærslum fyrir óparaðar línur. Notaðu aðgerðina ef skuldfærsla var skráð eftir innflutninginn. Hún les ekkert frá Rapyd.

Til að flytja inn sjálfvirkt stofnar þú verkraðarfærslu fyrir codeunit 10036069. Hver keyrsla les síðustu sjö liðna daga fyrir allar virkar Rapyd-verslanir. Appið stofnar ekki færsluna.
