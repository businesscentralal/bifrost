---
id: production-journal
title: "Bóka notkun og afköst"
sidebar_label: "Framleiðslubók"
sidebar_position: 2
description: "Skoðaðu framleiðslubók útgefinnar pöntunar, forskoðaðu bókunina, bókaðu hana og bakfærðu bókaða færslu."
---

# Bóka notkun og afköst

Framleiðslubókin geymir notkun íhluta og afköst útgefinnar framleiðslupöntunar. Bifröst framleiðsla býr til
línurnar á sama hátt og síðan **Production Journal** í Business Central, og þú skoðar niðurstöðuna á stöðluðu síðunum:
**Production Journal**, **Posting Preview** og **Item Ledger Entries**. Skelin er á íslensku (**Heim**, **Stjórna**, **Loka**);
síðuheiti framleiðslunnar eru á ensku, eins og á myndunum.

Þessi leiðbeining heldur áfram frá [Framleiðslupantanir frá upphafi til enda](./production-orders.md):
pöntunin er **Released**.

## Skoða bókina

Bókin fyrir útgefna pöntun inniheldur eina línu fyrir hvern íhlut sem á að nota og eina fyrir afköst hverrar
aðgerðar í vinnsluleiðinni, með því magni sem pöntunin gerir ráð fyrir. Ekkert er bókað með því að skoða.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér framleiðslubókina fyrir þessa útgefnu pöntun.“
:::

![Framleiðslubók með einni notkunarlínu og einni afkastalínu](/img/guides/is-is/manufacturing-production-journal-lines.png)

## Forskoða bókunina

Forskoðunin sýnir hvað bókunin myndi búa til, svo sem birgðafærslur og tengdar fjárhagsfærslur, og heldur
engu eftir: að forskoðun lokinni eru höfuðbækurnar eins og áður. Notaðu hana til að athuga magn og kostnað
áður en þú bókar.

:::tip[Dæmi um fyrirmæli]
„Forskoðaðu bókunina og segðu mér hvort hún gengi upp. Ekki bóka.“
:::

![Forskoðun bókunar með færslunum sem bókunin myndi búa til](/img/guides/is-is/manufacturing-production-journal-preview.png)

## Bóka

Bókun bókarinnar býr til birgðafærslur fyrir notkun og afköst. Forskoðunin og bókunin stöðvast með villulista þegar
uppsetning er ófullnægjandi, til dæmis *Gen. Prod. Posting Group must have a value* þegar vinnustöð aðgerðar hefur
enga almenna framleiðslubókunarflokk, eða þegar íhlutur á enga birgðir. Lagfærðu uppsetninguna og keyrðu
forskoðunina aftur. Tvær reglur gilda:

- **Fjöldi kemur fyrst.** Beiðnin segir hversu margar bókarlínur hún myndi bóka og ekkert er bókað fyrr en
  fjöldinn er staðfestur.
- **Bókun er sérstök heimild.** Notandinn þarf bókunarheimildasamstæðuna (`BIFROST MfgPost ori`) auk aðalheimildasamstæðunnar.
  Án hennar segir svarið frá því og nefnir heimildasamstæðuna sem kerfisstjóri þarf að úthluta.

Ef bókun mistekst er öll vinnan dregin til baka. Leiðréttu vöruna, uppsetninguna eða færsluna sem skilaboð
Business Central nefna og reyndu aftur.

:::tip[Dæmi um fyrirmæli]
„Hvað myndi stöðva mig í að ljúka þessari pöntun? Breyttu engu.“
:::

## Athuga niðurstöðuna

Opnaðu **Item Ledger Entries** fyrir vöruna: afköstin birtast sem jákvæð færsla og notkunin sem neikvæð, hvort tveggja
tengt framleiðslupöntuninni.

![Birgðafærslur pöntunarinnar eftir bókun: afköst 5, notkun -10](/img/guides/is-is/manufacturing-production-journal-ledger.png)

## Bakfæra bókun {#reverse-a-posting}

Röng bókun er leiðrétt í heild, aldrei línu fyrir línu:

1. Veldu bókuðu birgðafærsluna fyrir afköst eða notkun.
2. Staðfestu nákvæman fjölda færslna sem verða bakfærðar.
3. Bakfærslan er bókuð og vísar á upprunalegu færsluna, svo leiðréttingin er rekjanleg.

Sömu heimildar- og afturköllunarreglur gilda og um bókun.
