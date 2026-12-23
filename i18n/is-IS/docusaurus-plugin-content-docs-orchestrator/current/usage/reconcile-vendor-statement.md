---
title: "Afstemma yfirlit lánardrottins með keðju"
sidebar_position: 9
description: "Flyttu inn yfirlitsskrá lánardrottins og berðu hverja línu saman við lánardrottnafærslur hans í Business Central, með keðju sem aðeins les og gefur skýrslu."
---

Notaðu þessar leiðbeiningar til að bera yfirlit frá lánardrottni saman við það sem Business Central
segir að þú skuldir honum. Keðjan flytur yfirlitsskrána inn, ber hverja línu saman við
lánardrottnafærslurnar og skilar skýrslu með einni niðurstöðu fyrir hverja línu. Hún breytir engum
viðskiptagögnum: hún les aðeins og gefur skýrslu.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Attachments | Attachments les yfirlitsskrána; Orchestrator ber saman og gefur skýrslu |
| Gagnaskiptaskilgreiningu fyrir yfirlitsskrána | Hún les eina röð fyrir hverja yfirlitslínu |
| Vörpun töfluafritunar sem setur raðirnar í vinnutöflu | Hún námundar upphæðirnar og gefur þeim rétt formerki. Vinnutaflan er tæknilegt biðminni, ekki fjárhagsfærslur |
| Reikningsnúmer lánardrottins í **Númer utanaðk. skjals** á innkaupaskjölunum þínum | Samanburðurinn finnur færsluna eftir lánardrottni og því númeri |
| Heimild til að lesa lánardrottnafærslur, til að flytja inn um gagnaskipti og til að keyra keðjur | Sjá [Það sem keðja þarf til að virka](./what-a-playbook-needs.md#permissions) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Flytja yfirlitsskrána inn"] --> B["2. Ein röð fyrir hverja línu, námunduð og með formerki"]
  B --> C["3. Finna færsluna: lánardrottinn og númer utanaðk. skjals"]
  C --> D["4. Bera saman gjaldmiðil og eftirstöðvar"]
  D --> E["5. Skýrsla með einni niðurstöðu fyrir hverja línu"]
```

## Skrefin

1. **Flyttu yfirlitsskrána inn** með gagnaskiptaskilgreiningunni.
2. **Búðu til eina röð fyrir hverja línu.** Vörpunin námundar hverja upphæð og gefur debet- og
   kreditlínum rétt formerki. Námundunarnákvæmnin er fast gildi í reglu vörpunarinnar, svo gjaldmiðill
   með aðra nákvæmni þarf eigin reglu. Innflutningurinn, raðirnar og fjarlæging gagnaskiptafærslunnar
   eru vistuð saman eða alls ekki.
3. **Finndu færsluna.** Hver lína er borin saman við lánardrottnafærslur þess lánardrottins með sama
   **Númer utanaðk. skjals**. Upphæðin velur aldrei færslu, svo tveimur reikningum með sömu upphæð
   er ekki ruglað saman.
4. **Berðu saman.** Þegar nákvæmlega ein færsla finnst eru gjaldmiðill hennar og eftirstöðvar borin
   saman við yfirlitslínuna.
5. **Lestu skýrsluna.** Hver yfirlitslína fær eina niðurstöðu:

   | Niðurstaða | Hvað hún merkir | Hvað á að gera |
   |---|---|---|
   | Stemmir | Ein færsla, sami gjaldmiðill og eftirstöðvarnar eru jafnar upphæð yfirlitsins | Ekkert |
   | Önnur upphæð | Ein færsla, sami gjaldmiðill, aðrar eftirstöðvar | Athugaðu hvort greiðsla, hlutagreiðsla eða kreditreikningur sé ekki enn komin fram á yfirlitinu |
   | Annar gjaldmiðill | Ein færsla, í öðrum gjaldmiðli en yfirlitið | Athugaðu skjalið og yfirlitið |
   | Fannst ekki | Engin færsla fyrir þann lánardrottin og það númer | Reikninginn vantar í Business Central, eða númer hans er skráð öðruvísi þar |
   | Fleiri en ein | Nokkrar færslur fyrir þann lánardrottin og það númer | Athugaðu hvort skjal hafi verið skráð tvisvar |

   :::tip[Dæmi um fyrirmæli]

   „Stemmdu af yfirlitsskrána frá lánardrottni 10000 og teldu upp hverja línu sem stemmir ekki, með ástæðu.“

   :::

Lína sem kemur tvisvar fyrir í yfirlitinu er athuguð sérstaklega í hvort skipti. Ekki keyra keðjuna
tvisvar á sama tíma: keyrslurnar tvær myndu skrifa yfir vinnuraðir hvor annarrar.

Keðjan var keyrð á yfirliti með 100 línum á ensku og á íslensku með sömu niðurstöðum.

## Næstu skref

- [Flytja inn skrá með keðju](./file-import.md)
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md)
