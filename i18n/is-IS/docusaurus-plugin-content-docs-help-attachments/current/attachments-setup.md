---
id: attachments-setup
title: "Uppsetning Bifröst viðhengja"
sidebar_position: 1
---

**Uppsetning Bifröst viðhengja** safnar saman geymslutengingum og uppsetningu skráareikninga fyrir
forritið. Opnaðu síðuna úr hópnum **Forrit** á **Uppsetning Bifröst**, eða á síðunni **Bifröst** með
hnappnum **Uppsetning** í valmyndastikunni.

Hlutinn **Geymslutengingar** sýnir uppsettar tengingar. Hver tenging tengir kóða við skráareikning í
Business Central. Opnaðu [Uppsetning Bifröst geymslu](/help/attachments/storage-setup/) til að viðhalda þeim.

## Aðgerðir

| Aðgerð | Hlutverk |
| --- | --- |
| **Uppsetningarleiðsögn geymslu** | Opnar leiðsögn Business Central fyrir nýjan skráargeymslureikning. |
| **Uppsetning geymslu** | Opnar skráða skráareikninga. Aðgangsupplýsingar þeirra eru viðhaldnar í reikningsuppsetningu Business Central. |
| **Uppsetning Bifröst geymslu** | Opnar lista forritsins yfir geymslutengingar. |
| **Uppsetningarleiðsögn** | Opnar sameiginlega uppsetningarleiðsögn Bifröst fyrir fyrirtækið. Bifröst Attachments sendir engar HTTP-beiðnir sjálft og því sýnir leiðsögnin **Ekki þörf** fyrir forritið, eða **Virkt** ef þegar er kveikt á þeim fyrir það. Leiðsögnin biður ekki um auðkenni: skráðu þau á **Uppsetning › Leyndarmál** í Uppsetningu Bifröst. |
| **Hreinsa upphleðslulotur** | Fjarlægir yfirgefnar upphleðslulotur og geymda búta þeirra. |

Notaðu **Hreinsa upphleðslulotur** þegar hreinsa þarf yfirgefnar upphleðslur. Aðgerðin eyðir
tímabundnum upphleðslugögnum; samræmdu notkun hennar við þá sem annast upphleðslur.

Byrjaðu á [geymsluuppsetningu](/help/attachments/storage-setup/) til að stofna tengingu.

Ráðlögð geymsla: **Azure Blob**. Azure File Share og SharePoint eru áfram aðrir valkostir.

::what-you-need{app="attachments"}

Útgefandasíða og auðkenni hvers tengils eru ekki tilgreind í birtum heimildum; spurðu ráðgjafann þinn. Sjá skráðar uppsetningarheimildir hér að neðan.

Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð

```text
Við viljum setja upp Bifröst viðhengi með Foundation. Ráðlögð geymsla: Azure Blob.
Kerfisstjóri: undirbúið valinn skráareikning fyrirtækisins og heimildir hjá veitu; skráið auðkenni í reikningsuppsetningu Business Central.
Í Uppsetning Bifröst viðhengja er notuð Uppsetningarleiðsögn geymslu eða Uppsetning geymslu fyrir reikning sem er til.
Stofnið Bifröst-geymslutengingu, veljið tengil og skráareikning, ákveðið valfrjálsa Grunnslóð og virkjið tenginguna.
Aðgerðin Prófa tengingu staðfestir aðgengi; yfirfarið sérstaklega réttindi sem fyrirhuguð skráarverk þurfa.
Úthlutið Bifröst geymsla og þeim Foundation-heimildum sem verkið þarf.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Prófaðu þetta

1. „Hvaða skráareikninga getur þetta fyrirtæki notað?“
2. „Er geymslutengingin virk og í hvaða möppu byrjar hún?“
3. „Hvaða skrár eru þegar í þeirri tengingu?“
