---
id: production-journal
title: "Bóka notkun og afköst"
sidebar_label: "Framleiðslubók"
sidebar_position: 2
description: "Skoðaðu framleiðslubók útgefinnar pöntunar, forskoðaðu bókunina, bókaðu hana og bakfærðu bókaða færslu."
---

# Bóka notkun og afköst

Framleiðslubókin geymir notkun íhluta og afköst útgefinnar framleiðslupöntunar. Bifröst framleiðsla býr til
línurnar á sama hátt og síðan **Framleiðslubók** í Business Central, og þú skoðar niðurstöðuna á stöðluðu síðunum:
**Framleiðslubók**, forskoðun bókunar og **Birgðafærslur**.

Þessi leiðbeining heldur áfram frá [Framleiðslupantanir frá upphafi til enda](./production-orders.md):
pöntunin er **Útgefin**.

## Skoða bókina

Bókin fyrir útgefna pöntun inniheldur eina línu fyrir hvern íhlut sem á að nota og eina fyrir afköst hverrar
aðgerðar í vinnsluleiðinni, með því magni sem pöntunin gerir ráð fyrir. Ekkert er bókað með því að skoða.

![Framleiðslubók með einni notkunarlínu og einni afkastalínu](/img/guides/is-is/manufacturing-production-journal-lines.png)

## Forskoða bókunina

Forskoðunin sýnir hvað bókunin myndi búa til, svo sem birgðafærslur og tengdar fjárhagsfærslur, og heldur
engu eftir: að forskoðun lokinni eru höfuðbækurnar eins og áður. Notaðu hana til að athuga magn og kostnað
áður en þú bókar.

![Forskoðun bókunar með færslunum sem bókunin myndi búa til](/img/guides/is-is/manufacturing-production-journal-preview.png)

## Bóka

Bókun bókarinnar býr til notkunar- og afkastafærslur. Forskoðunin og bókunin stöðvast með villulista þegar
uppsetning er ófullnægjandi, til dæmis *Gen. Prod. Posting Group must have a value* þegar vinnustöð aðgerðar hefur
enga almenna framleiðslubókunarflokk, eða þegar íhlutur á enga birgðir. Lagfærðu uppsetninguna og keyrðu
forskoðunina aftur. Tvær reglur gilda:

- **Fjöldi kemur fyrst.** Beiðnin segir hversu margar bókarlínur hún myndi bóka og ekkert er bókað fyrr en
  fjöldinn er staðfestur.
- **Bókun er sérstök heimild.** Notandinn þarf bókunarheimildarsafnið (`BIFROST MfgPost ori`) auk aðalsafnsins.
  Án þess segir svarið frá því og nefnir heimildarsafnið sem stjórnandi þarf að úthluta.

Ef bókun mistekst er öll vinnan dregin til baka. Leiðréttu vöruna, uppsetninguna eða færsluna sem skilaboð
Business Central nefna og reyndu aftur.

## Athuga niðurstöðuna

Opnaðu **Birgðafærslur** fyrir vöruna: afköstin birtast sem jákvæð færsla og notkunin sem neikvæð, hvort tveggja
tengt framleiðslupöntuninni.

![Birgðafærslur pöntunarinnar eftir bókun: afköst 5, notkun -10](/img/guides/is-is/manufacturing-production-journal-ledger.png)

## Bakfæra bókun

Röng bókun er leiðrétt í heild, aldrei línu fyrir línu:

1. Veldu bókuðu afkasta- eða notkunarfærsluna.
2. Staðfestu nákvæman fjölda færslna sem verða bakfærðar.
3. Bakfærslan er bókuð og vísar á upprunalegu færsluna, svo leiðréttingin er rekjanleg.

Sömu heimildar- og afturköllunarreglur gilda og um bókun.
