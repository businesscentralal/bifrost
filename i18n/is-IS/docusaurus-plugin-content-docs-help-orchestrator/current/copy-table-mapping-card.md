---
id: copy-table-mapping-card
title: "Töfluvörpunarspjald"
sidebar_label: "Töfluvörpunarspjald"
sidebar_position: 40
---

Notaðu þessa síðu til að skilgreina hvaða færslur Bifröst stjórnandi afritar úr einni töflu í aðra og hvernig.
Hún er ætluð kerfisstjórum sem setja upp gagnaafritun. Að lestri loknum veistu hvaða afmarkanir upprunastaðar eru
samþykktar og hvers vegna afritun er hafnað þegar hún snertir varin gögn.

## Töfluafmörkun upprunastaðar {#source-filter}

Töfluafmörkun upprunastaðar takmarkar hvaða færslur eru afritaðar. Afmörkun má aðeins nota reiti sem eru opnir til
lestrar. Bifröst stjórnandi hafnar vörpuninni ef afmörkunin notar:

- reit sem Bifröst grunnur tilkynnir sem varinn, eða
- reit sem geymir mynd, safn mynda eða tvíundarviðhengi (Blob, Media og MediaSet reiti).

Ástæðan er sú að afmörkun afhjúpar upplýsingar um gildin sem hún passar við, jafnvel þótt gildin sjálf séu aldrei
sýnd. Höfnuð vörpun er ekki vistuð og vistuð vörpun sem síðar kemur í ljós að notar slíka afmörkun er hafnað þegar þú
forskoðar, keyrir eða setur afritunina í biðröð. Ekkert er afritað og engin talning birtist í því tilviki.

Afmarkanir á opnum reitum, til dæmis **Nr.**, virka eins og áður.

## Varðir reitir sem eru ekki þekktir {#limitation}

Bifröst stjórnandi treystir á Bifröst grunn til að vita hvaða reitir eru varðir. Sumir reitir í stöðluðu Business
Central sem geyma leyndarmál, svo sem tilteknir lykilorðs- eða huldir reitir, eru ekki tilkynntir af Bifröst grunni
í dag. Bifröst stjórnandi getur því ekki þekkt þá og hafnar þeim ekki. Notaðu slíka reiti ekki sjálf(ur) sem
afmörkun eða upprunareit og yfirfarðu vörpun sem snertir töflur með lykilorðum eða lyklum áður en þú keyrir hana.

## Ábendingar

- Settu afmörkunina á opinn reit og láttu reitareglurnar ákveða hvað er afritað. Sjá
  [Reitaafritun - vörpun](/help/orchestrator/copy-fields-mapping/).
- Forskoðaðu vörpun áður en þú keyrir hana og lagaðu höfnun á vörpuninni í stað þess að víkka heimildir.
