---
id: copy-fields-mapping
title: "Reitaafritun - vörpun"
sidebar_label: "Reitaafritun - vörpun"
sidebar_position: 41
---

Notaðu þessa síðu til að skilgreina fyrir hvern viðtökureit hvaðan gildi hans kemur. Hún er ætluð kerfisstjórum
sem setja upp gagnaafritun. Að lestri loknum veistu hvaða umbreytingar má nota á varða upprunareiti.

## Umbreytingar á vörðum upprunareitum {#protected-sources}

Þegar upprunareitur reglu er varinn, það er að segja Bifröst grunnur tilkynnir hann sem varinn eða hann geymir mynd,
safn mynda eða tvíundarviðhengi, eru aðeins þessar umbreytingar leyfðar:

| Umbreyting | Leyfð á vörðum upprunareit |
| --- | --- |
| **Copy** | Já |
| **Substring** (Hlutstrengur) | Já |
| **Trim** (Snyrta) | Já |
| **Constant** (Fasti), **Template** (Sniðmát), **ValueMap** (Gildavörpun), **RegexReplace** (Regluleg segð) | Nei |

Hinar umbreytingarnar geta afhjúpað eða mótað varða gildið og er því hafnað. Þetta á líka við um **Constant** reglu
sem hefur upprunareit. **Constant** regla án upprunareits er óbreytt og áfram leyfð.

Höfnunin á sér stað þegar þú slærð inn regluna og aftur áður en afritun hefst, þannig að ekkert er skrifað ef vistuð
regla brýtur þessa reglu. Villuboðin sýna aldrei gildi úr upprunafærslunni.

Vörpun sem afritar varinn reit er merkt sem viðkvæm í forskoðun. Yfirfarðu hana áður en þú keyrir hana.

## Varðir reitir sem eru ekki þekktir {#limitation}

Reitir sem Bifröst grunnur tilkynnir ekki sem varða, til dæmis sumir lykilorðs- eða huldir reitir í stöðluðu
Business Central, eru ekki þekktir og falla ekki undir þessa reglu. Veldu slíka reiti ekki sem upprunareit og
yfirfarðu vörpunina sjálf(ur). Sjá [Töfluvörpunarspjald](/help/orchestrator/copy-table-mapping-card/).
