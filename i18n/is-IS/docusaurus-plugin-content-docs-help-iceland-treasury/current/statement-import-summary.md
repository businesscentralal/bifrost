---
id: statement-import-summary
title: "Innfærsla yfirlits — samantekt"
---

Þegar bankayfirlit hefur verið flutt inn í afstemmingu bankareiknings sýnir Business Central
tilkynningu með yfirlitsnúmeri og fjölda lína. Veldu **Sýna samantekt** í tilkynningunni til að opna síðuna
**Innfærsla yfirlits — samantekt**. Samantektin sýnir hvað barst og hvernig stöðurnar ganga upp, svo
bókarinn geti farið yfir innflutninginn áður en línurnar eru paraðar.

Allt á henni er aðeins til lestrar. Innflutningurinn gengur ekki til baka þótt henni sé lokað.

## Niðurstaða {#result}

| Reitur | Lýsing |
| --- | --- |
| **Númer bankareiknings** | Bankareikningurinn í Business Central sem yfirlitið var flutt inn á. Hjá Arion banka heitir reiturinn **Bankareikningsnúmer**. |
| **Nr. yfirlits** | Yfirlitsnúmer afstemmingarinnar. |
| **Línur innfærðar** | Hversu margar afstemmingarlínur innflutningurinn stofnaði. |

## Aðvörun {#warning}

Aðvörun birtist þegar eitthvað stemmir ekki, oftast þegar opnunarstaðan sem reiknuð er út frá yfirlitinu
er önnur en staðan sem afstemmingin byrjar á. Það þýðir yfirleitt að innflutningurinn hófst á röngum
degi, eða að hluti tímabilsins hafi verið fluttur inn áður. Línurnar eru samt komnar inn: farðu yfir þær
og flyttu inn aftur fyrir rétt tímabil ef stöðurnar eru rangar.

## Stöður {#balances}

| Reitur | Lýsing |
| --- | --- |
| **Reiknuð opnunarstaða** | Opnunarstaðan reiknuð út frá yfirlitinu: staða fyrstu línu að frádreginni upphæð hennar. |
| **Reiknuð lokastaða** | Lokastaðan reiknuð út frá yfirlitinu: staða síðustu línu. Ef bankinn sendir ekki lokastöðu er hún reiknuð eins og lýst er hér á eftir. |
| **Staða frá banka** | Lokastaðan sem bankinn gaf upp. |
| **Ráðstöfunarfé** | Upphæðin sem er til ráðstöfunar á reikningnum, eins og bankinn gaf hana upp. |
| **Yfirdráttur** | Yfirdráttarheimild reikningsins. |
| **Heild bíður færslu** | Samtala færslna sem bíða bókunar á reikningnum. |

Þegar bankinn sendir stöðuna ættu **Reiknuð lokastaða** og **Staða frá banka** að stemma. **Ráðstöfunarfé**
getur verið annað en lokastaðan, því þar eru yfirdrátturinn og upphæðir í bið teknar með.

Þegar bankinn sendir ekki lokastöðu reiknar innflutningurinn hana: **Staða síðasta yfirlits** að viðbættri samtölu
allra yfirlitslína á afstemmingunni. Útkoman er skráð í reitinn **Lokastaða yfirlits** og birtist sem **Reiknuð
lokastaða**. Hún er reiknuð út frá línunum og sannar því ekki að allar færslur hafi borist. Berðu hana saman við
stöðuna í netbankanum.

## Reikningur {#account}

Flokkurinn **Reikningur** endurtekur það sem bankinn sendi um reikninginn: reikningsnúmer, IBAN, mynt,
kennitölu eiganda, sérheiti reikningsins, stöðu hans og aðrar upplýsingar. Notaðu hann til að ganga úr
skugga um að yfirlitið sé fyrir reikninginn sem þú ætlaðir.

## Kortafærslur frá Landsbankanum {#card-imports-from-landsbankinn}

Landsbankinn sendir kortafærslur án stöðu og því er lokastaðan alltaf reiknuð. Í samantektinni er engin aðvörun, engar
upplýsingar um reikning og engin staða frá banka. **Niðurstaða** er eins og fyrir bankareikning og undir **Stöður** eru
tveir reitir:

| Reitur | Lýsing |
| --- | --- |
| **Opnunarstaða** | Opnunarstaðan sem er skráð á afstemminguna, í reitnum **Staða síðasta yfirlits**. |
| **Reiknuð lokastaða** | Opnunarstaðan að viðbættri samtölu allra yfirlitslína á afstemmingunni, einnig lína sem voru þar fyrir innflutninginn. Innflutningurinn skráir hana í reitinn **Lokastaða yfirlits**. |

## Kortafærslur frá Kardio {#card-imports-from-kardio}

Þegar kortafærslur frá Kardio hafa verið fluttar inn sýnir samantektin aðeins það sem er til fyrir kort. Þar er engin
aðvörun, engar upplýsingar um reikning og engin staða frá banka.

| Reitur | Lýsing |
| --- | --- |
| **Kortaþjónusta** | Þjónustan sem kortafærslurnar komu frá. |
| **Bankareikningsnr.** | Bankareikningurinn í Business Central sem færslurnar voru fluttar inn á. |
| **Yfirlitsnr.** | Yfirlitsnúmer afstemmingarinnar. |
| **Innfluttar línur** | Hversu margar afstemmingarlínur þessi innflutningur stofnaði. |
| **Staða síðasta yfirlits** | Upphafsstaðan á afstemmingunni. |
| **Samtala yfirlitslína** | Samtala allra lína á afstemmingunni, einnig lína sem voru þar fyrir innflutninginn. |
| **Lokastaða yfirlits** | **Staða síðasta yfirlits** að viðbættri **Samtölu yfirlitslína**. Hún er reiknuð; Kardio sendir hana ekki. |

Kardio sýnir ekki hvort færsla er í bið eða hvort henni var hafnað og því er slíkum færslum ekki sleppt. Um uppsetninguna og
hvað gerist þegar sama tímabil er flutt inn aftur, sjá
[Flytja inn kortafærslur frá Kardio](/iceland-treasury/usage/statement-import/#import-card-transactions-from-kardio).

## Kortafærslur frá Síminn Pay {#card-imports-from-siminn-pay}

Samantektin sýnir sömu reiti og fyrir Kardio. Lokastaðan er líka reiknuð hér því að Síminn Pay sendir hana ekki. Aðeins
samþykktar færslur eru fluttar inn. Um uppsetninguna og hvað stöðvar innflutninginn, sjá
[Flytja inn kortafærslur frá Síminn Pay](/iceland-treasury/usage/statement-import/#import-card-transactions-from-siminn-pay).

## Gott að vita {#good-to-know}

- Hvert innflutt yfirlit er líka borið saman við opnar greiðslur reikningsins. Greiðsla sem yfirlitið
  sýnir er merkt greidd í [Greiðslubunkar í banka](/help/iceland-treasury/bank-payment-batches/).
- Hvernig upphaf tímabilsins er valið: [Veldu upphafsdagsetningu](/help/iceland-treasury/date-input-dialog/).
