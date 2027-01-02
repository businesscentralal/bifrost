---
id: vend-vat-gl-map
title: "VSK fjárhagsreikn.vörpun lánardrottins"
sidebar_label: "VSK fjárhagsreikn.vörpun lánardrottins"
sidebar_position: 4
---

**VSK fjárhagsreikn.vörpun lánardrottins** ræður á hvaða fjárhagsreikning lína í mótteknum rafrænum
reikningi bókast, eftir lánardrottni og VSK-prósentu, svo hver lína lendi á reikningi með réttum VSK.

Þegar móttekið skjal verður að innkaupareikningi eða færslubókarlínum fær hver lína sem er ekki vara
fjárhagsreikning sinn fyrst hér: færsluna fyrir lánardrottininn og VSK-prósentu línunnar, eða annars
færslu lánardrottinsins fyrir 0 %. Aðeins þegar lánardrottinn hefur enga samsvarandi færslu ræður
**Vörpun texta á reikning** í Business Central.
Reikningur með bakfærðan VSK tekur aðeins við línum án VSK: hann er ekki notaður sem 0 % færsla fyrir línu
sem er með VSK.

Opnaðu síðuna með aðgerðinni **VSK fjárhagsreikn.vörpun** á [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/),
eða af lánardrottnaspjaldinu, lánardrottnalistanum og skjölum á innleið, þar sem hún opnast síuð á
lánardrottininn.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Nr. lánardrottins** | Lánardrottinninn sem færslan á við um. |
| **Fjárhagsreikn.nr.** | Fjárhagsreikningurinn fyrir línur með þessari VSK-prósentu. Reikningurinn þarf að hafa **Almenna bókunartegund** Innkaup og **Beina bókun** á, og má ekki vera lokaður. |
| **VSK%** | Ekki hægt að breyta. Reiknað út frá **VSK viðsk.bókunarflokki** lánardrottins og **VSK vörubókunarflokki** fjárhagsreikningsins. 0 fyrir reikning með bakfærðan VSK. |
| **Lýsing** | Valfrjáls lýsing. |

## Ábendingar {#tips}

- Færsla fyrir reikning með bakfærðan VSK sem sýnir aðra prósentu en 0 er með gamla prósentu, til dæmis
  úr eldri útgáfu. Eyddu henni og stofnaðu hana aftur. Lánardrottinn getur aðeins haft eina færslu fyrir
  hverja VSK-prósentu, svo þetta er ekki hægt ef hann er þegar með aðra færslu fyrir 0%.
- VSK-prósentan fylgir reikningnum sem þú velur, svo bættu við einni færslu á hvern reikning: annar
  fjárhagsreikningur gefur aðra VSK-prósentu.
- Ef lánardrottinn sendir línur með mismunandi VSK-prósentum bætir þú við færslu fyrir reikning með hverja
  prósentu.
- Fyrir lánardrottna án færslna hér varpar þú línum eftir texta þeirra með **Vörpun texta á reikning** í
  Business Central.
- Fyrir innkaupaskjal velur þú fjárhagsreikning með sömu VSK-prósentu og línan, annars er ekkert
  innkaupaskjal stofnað. Fjárhagsreikningur með 0% VSK er undantekningin: þá verður VSK línunnar hluti
  af kostnaðinum. Reikningur með bakfærðan VSK tekur aðeins við línum án VSK: lína með VSK sem lendir á
  slíkum reikningi stöðvar skjalið.
- Hvort skjöl lánardrottins verða að innkaupareikningi eða færslubókarlínum er stillt í **Bókunaraðferð
  skjala á innleið** á lánardrottnaspjaldinu.

![Flipinn Reikningsfærsla á lánardrottnaspjaldi, þar sem Bókunaraðferð skjala á innleið er Innkaupaskjal](/img/iceland-docex/is-is/vendor-posting-mode.png)
