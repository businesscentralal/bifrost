---
id: index
title: "Leyfi"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Hvernig leyfismálum Bifröst er háttað: leyfistegundirnar Prufuleyfi og Áskrift, og hvernig leigjandi færist á milli þeirra."
---

Hvert kall í Bifröst sem vinnur raunverulegt verk er talið sem ein **skilaboð**. Hvernig leigjandi
greiðir fyrir skilaboðin fer eftir **tegund leyfis** hans, og tegund leyfisins fer eftir því hvort
leigjandinn er í viðskiptum við **samstarfsaðila** Bifröst.

## Tvær tegundir leyfa

| | **Prufuleyfi** | **Áskrift** |
|---|---|---|
| Hver | Allir leigjendur þegar Bifröst Foundation er sett upp, og allir leigjendur sem hafa engan samstarfsaðila | Leigjandi sem hefur samþykkt boð frá samstarfsaðila Bifröst (*viðskiptavinur*) |
| Hvernig er greitt | Í skýinu byrjar þú með prufuskilaboðin. Skilaboð sem eru keypt eftir prufuna tilheyra sömu leyfistegund og þú notar þau þar til þau klárast. [Á staðnum](./license-types.md#on-premises-installations) óskar þú eftir leyfi hjá Origo; enginn skilaboðakvóti er keyptur | Samstarfsaðilinn rukkar þig í hverjum mánuði fyrir skilaboðin sem þú notaðir |
| Takmörk | Í skýinu prufuskilaboðin og skilaboð sem eru keypt eftir prufuna, fyrir hvern [pott](./license-types.md#two-pools). Á staðnum fjöldi notenda sem leyfið heimilar. Valfrjáls **mánaðarlegur kvóti** sem þú setur sjálfur | Valfrjáls **mánaðarlegur kvóti** fyrir fyrirtæki og notendur, sem þú setur sjálfur - enginn kvóti er keyptur |
| Prufuskilaboð | Virkjuð einu sinni fyrir hvern leigjanda; fjöldi þeirra er í [skrefi 2, Settu upp Business Central](/setup/#business-central). [Á staðnum](./license-types.md#on-premises-installations): 90 dagar eða 1.000 skilaboð, einu sinni fyrir hvert umhverfi | Eiga ekki við - prufuskilaboðin tilheyra aðeins leyfistegundinni **Prufuleyfi**. Mánaðarlegu kvótarnir gilda áfram og notkun er áfram talin |

Ný uppsetning byrjar alltaf á leyfistegundinni **Prufuleyfi**: kerfisstjórinn samþykkir
notendaleyfissamninginn (EULA) og virkjar prufuleyfið í
[Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/). Í uppsetningu á staðnum
ræsir **Virkja prufuleyfi** eða **Ljúka** í leiðsögninni
[staðbundið prufuleyfi](./license-types.md#on-premises-installations) fyrir umhverfið. Leigjandi verður ekki
áskriftarviðskiptavinur fyrr en síðar, þegar samstarfsaðili býður honum og hann þiggur boðið.

Sjá [Tegundir leyfa](./license-types.md) fyrir allar reglurnar, þar á meðal um sandkassa og
uppsetningar á staðnum.

## Hvernig leigjandi færist á milli tegunda leyfa {#how-a-tenant-moves-between-license-types}

Leigjandi fer á **áskriftarleyfi** þegar hann þiggur boð frá samstarfsaðila Bifröst og fer aftur á
leyfistegundina **Prufuleyfi** þegar því sambandi lýkur. Tegund leyfis gildir fyrir **allan
leigjandann**: þegar leigjandi þiggur boð fara öll fyrirtæki hans á áskrift, líka fyrirtæki sem
stofnuð eru síðar.

```mermaid
stateDiagram-v2
    state "Prufuleyfi" as Trial
    state "Áskrift" as Subscription
    [*] --> Trial: Bifröst sett upp, notendaleyfissamningur samþykktur, prufuleyfi virkjað
    Trial --> Subscription: þiggur boð samstarfsaðila
    Subscription --> Trial: sambandinu við samstarfsaðilann lýkur
```

Breyting á sambandi leigjandans við samstarfsaðila tekur gildi þegar leyfisstjóri velur
**Samstilla** á síðunni Uppsetning Bifröst.

## Í þessum hluta

- [Tegundir leyfa](./license-types.md) - Prufuleyfi, Áskrift, sandkassi og uppsetning á staðnum í smáatriðum
- [Notkunarskilmálar](./eula.md) og [Persónuvernd](./privacy.md)
- [Notkun og reikningsfærsla](./usage-and-billing.md) - hvernig notkun þín er tilkynnt og hvar þú sérð hana
