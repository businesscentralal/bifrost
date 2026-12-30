---
id: technician-setup
title: "Uppsetning tæknimanna"
sidebar_position: 3
---

**Uppsetning tæknimanna** tengir hvern vettvangstæknimann við bílinn sem hann vinnur úr. Síðan er fyrir
kerfisstjórann sem setur upp vettvangsþjónustu. Þegar bíll er skráður getur aðstoðarmaður tæknimannsins
séð hvað er í bílnum og skráð vörurnar sem voru notaðar í heimsókn, teknar af birgðum bílsins.

Opnaðu síðuna á [síðunni **Bifröst**](/help/foundation/bifrost/), með hnappnum **Uppsetning** í valmyndastikunni eða úr
**Tengt**. Hún finnst ekki í leit. Aðgerðin birtist notendum sem hafa réttindi á síðuna. Bættu við einni línu fyrir
hvern tæknimann.

![Uppsetning tæknimanna](/img/projects/is-is/technician-setup.png)

## Fleiri en einn forði {#more-than-one-resource}

Notandi getur átt fleiri en einn tæknimannsforða. Hver forði hefur eigin uppsetningarlínu og staðsetningu bíls. Hægt er að velja hvaða eigin forða á að nota fyrir heimsóknir, vörur úr bíl, undirritun og skýrslur heimsókna og eftirfylgnibeiðnir. Ef enginn er valinn fyrir heimsókn, vörur úr bíl eða eftirfylgnibeiðni er forðinn í reitnum **Forðanr.** í notandauppsetningu Bifröst notaður. Ef sá reitur er auður og notandinn á fleiri en einn forða biður beiðnin um val áður en nokkuð er skráð. Undirritun og skýrslur heimsókna nota ekki forðann í notandauppsetningunni: notandi sem á fleiri en einn forða verður að velja forða í beiðninni, jafnvel þótt notandauppsetningin tilgreini forða. Vali á forða annars eiganda er hafnað. Sjá [Val á forða](/projects/usage/field-service/#choosing-the-resource).

## Reitir {#fields}

| Reitur | Hvað hann gerir |
| --- | --- |
| **Aðfangsnr. starfsmanns** | Númer forða tæknimannsins. Ein lína fyrir hvern forða. |
| **Staðsetningarkóði bíls** | Staðsetningin sem geymir birgðirnar í bíl tæknimannsins. Settu hvern bíl upp sem staðsetningu í Business Central. |
| **Sjálfgefinn hólfkóði** | Hólfið sem vörur eru teknar úr þegar tæknimaðurinn segir ekki hvaða hólf. Aðeins er hægt að velja hólf á staðsetningu bílsins. Hafðu reitinn auðan ef staðsetning bílsins notar ekki hólf. |

## Til hvers hún er notuð {#what-it-is-used-for}

- **Vörur notaðar í heimsókn.** Þegar tæknimaður segir aðstoðarmanninum hvaða vörur voru notaðar er hver
  vara fundin eftir vörunúmeri, vörutilvísun eða lýsingu og skráð sem opin notkunarlína á staðsetningu
  bílsins og sjálfgefna hólfinu. Ef vara passar við fleiri en eina vöru er ekkert skráð, svo
  tæknimaðurinn geti sagt hvaða vöru hann átti við. Vara sem vantar í bílinn er skráð með viðvörun.
- **Birgðir í bíl.** Aðstoðarmaðurinn getur sýnt hvað er í bílnum, að frádregnum vörum sem eru skráðar en
  ekki bókaðar, og hvaða vörur eru undir endurpöntunarmarki (birgðahaldseiningar fyrir staðsetningu
  bílsins, annars vörunnar).
- **Notkunarlínur** sem eru skráðar svona fara í gegnum sama samþykktarferli og önnur notkun á
  tímaskýrslum; sjá [Notkunarlínur tímaskýrslna](/help/projects/ts-usage-lines/). Áfylling bílsins er
  venjuleg birgðavinna í Business Central, til dæmis með flutningspöntun.

## Gott að vita {#good-to-know}

- **Hver getur breytt henni.** Notendur með `PROJ TS ADMIN ori` geta opnað síðuna og breytt henni.
  Tæknimenn með `PROJ FIELD TECH ori` nota uppsetninguna en geta ekki breytt henni.
- **Án línu hér** getur tæknimaður samt skráð heimsóknir og tíma, en ekki vörur úr bíl: aðstoðarmaðurinn
  svarar að kerfisstjóri þurfi að skrá staðsetningu bílsins hér.

Meira um forritið: [Bifröst verkefni](/projects/).
