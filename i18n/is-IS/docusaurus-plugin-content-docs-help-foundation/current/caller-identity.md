---
id: caller-identity
title: "Auðkenni kallara"
---

Upplýsingareiturinn **Auðkenni kallara** sýnir hver stofnaði Bifröst-skilaboð. Hann breytir notandakenni kerfisins í læsilegt nafn og segir hvort kallarinn er notandi eða Microsoft Entra forrit.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Nafn** | Birtingarnafn notandans eða forritsins sem stofnaði skilaboðin. |
| **Tegund** | Hvort kallarinn er notandi eða Microsoft Entra forrit. |

## Hvernig þetta virkar {#how-it-works}

Upplýsingareiturinn notar reitinn `SystemCreatedBy` á skilaboðafærslunni til að fletta upp auðkenni kallarans í skrám notenda og forrita. Þannig sést í endurskoðun hvaða samþætting eða notandi setti hver skilaboð af stað.

## Sjá einnig {#see-also}

-   [Bifröst skilaboð](/help/foundation/bifrost-messages/) – Listi skilaboða
