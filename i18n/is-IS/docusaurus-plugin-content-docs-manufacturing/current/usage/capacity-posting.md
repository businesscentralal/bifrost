---
id: capacity-posting
title: "Bóka afkastatíma"
sidebar_label: "Bóka afkastatíma"
sidebar_position: 6
description: "Bókaðu uppsetningartíma, keyrslutíma, stöðvunartíma og úrkast á aðgerðir útgefinna framleiðslupantana, eftir að þú hefur yfirfarið línurnar og staðfest fjölda þeirra."
---

# Bóka afkastatíma

Þessi leiðbeining er fyrir þann sem skráir tímann sem fer í verkin á verkgólfinu. Aðstoðarmaðurinn bókar hann á
aðgerðir útgefinna framleiðslupantana með bókun Business Central sjálfs og þú finnur niðurstöðuna á síðunni
**Capacity Ledger Entries**.

## Hvað er bókað {#what-is-posted}

- **Uppsetningartími, keyrslutími og stöðvunartími**, í mælieiningu vinnustöðvarinnar. Stöðvunartími þarf
  stöðvunarkóða.
- **Úrkast**, í mælieiningu vörunnar.

Framleitt magn og notkun eru ekki bókuð hér. Notaðu [Bóka notkun og afköst](./production-journal.md) til þess.

Hver lína tilheyrir aðgerð í **útgefinni** (Released) framleiðslupöntun, á vinnustöðinni eða vélastöðinni sem þú
nefnir. Línu án framleiðslupöntunar er hafnað, líka þegar á henni er aðeins stöðvunartími.

## Hvað þarf að vera virkt {#what-must-be-switched-on}

Bókun er sérstök heimild. Kerfisstjóri úthlutar **Bifröst - framleiðslubókun** (`BIFROST MfgPost ori`) ofan á
**Bifröst - framleiðsla** (`BIFROST Mfg ori`), eða ofan á `BIFROST Full ori` sem inniheldur hana. Þú þarft
bókunarheimildasamstæðuna frá fyrstu beiðni: án hennar færðu ekki heldur fjöldann og svarið nefnir
heimildasamstæðuna sem vantar. Þínar eigin heimildir í Business Central
gilda áfram.

## Yfirfara línurnar og fá fjöldann {#review-the-lines-and-get-the-count}

Gefðu aðstoðarmanninum upp tímann sem á að skrá og biddu um að sjá línurnar áður en nokkuð er bókað. Athugaðu
stöðina, framleiðslupöntunina, aðgerðina, dagsetninguna, tímana og úrkastið á hverri línu.

:::tip[Dæmi um fyrirmæli]
„Undirbúðu 0,25 klst. í uppsetningartíma og 0,5 klst. í keyrslutíma á aðgerð 10 í útgefinni framleiðslupöntun GUIDE-886-PROD, á vélastöðinni GUIDE-886-M, með dagsetningunni 31. desember 2026. Sýndu mér línurnar og fjöldann. Ekki bóka.“
:::

Svarið er fjöldi línanna sem yrðu bókaðar. Ekkert er bókað enn.

Fjöldinn er meira en tala en hann er ekki hermun:

| Þegar athugað þegar þú færð fjöldann | Aðeins athugað við bókun |
|---|---|
| Báðar heimildasamstæðurnar | Athuganir Business Central sjálfs, svo sem á bókunardagsetningu og bókunaruppsetningu |
| Innihald hverrar línu, svo sem dagsetningar og tímar | Hvort sami tími er þegar bókaður |
| Að framleiðslupöntunin sé útgefin | |
| Að aðgerðin tilheyri stöðinni | |

Engar bókaðar færslur eru sýndar fyrir fram.

## Staðfesta fjöldann og bóka {#confirm-the-count-and-post}

Staðfestu töluna þegar línurnar eru réttar. Línurnar eru aðeins bókaðar þegar staðfesta talan er nákvæmlega
fjöldi línanna. Þetta gildir líka þótt fyrirtækið hafi slökkt á staðfestingu fyrir aðrar aðgerðir.

:::tip[Dæmi um fyrirmæli]
„Línan er rétt. Ég staðfesti 1 línu. Bókaðu hana.“
:::

Svarið segir hve margar línur voru bókaðar og hve margar afkastafærslur urðu til. Bókuð færsla stendur áfram í
færsluskránni, svo yfirfarðu línurnar fyrst.

## Leiðrétta ranga bókun {#correct-a-wrong-posting}

Á meðan pöntunin er **útgefin** er hægt að bakfæra ranga afkastafærslu í heild á öllum aðgerðum nema þeirri
síðustu. Biddu aðstoðarmanninn um það og staðfestu fjöldann eins og við bókun.

:::tip[Dæmi um fyrirmæli]
„Bakfærðu afkastafærsluna sem þú varst að bóka á aðgerð 10 í framleiðslupöntun GUIDE-886-PROD. Aðgerð 10 er ekki sú síðasta. Sýndu mér fjöldann fyrst.“
:::

Færslu á síðustu aðgerðinni er ekki hægt að bakfæra svona. Tími sem var bókaður um leið og afköst er bakfærður
með birgðafærslunni fyrir afköstin; sjá [Bakfæra bókun](./production-journal.md#reverse-a-posting). Tími sem
var bókaður einn og sér á sér enga slíka færslu, svo þú þarft sjálf(ur) að bóka leiðréttinguna í Business Central.

## Ef eitthvað er að {#if-something-is-wrong}

- **Allt eða ekkert.** Ef ein lína mistekst er ekkert bókað. Leiðréttu það sem skilaboðin nefna og biddu aftur.
- **Línur eru taldar frá núlli í skilaboðunum.** *Lína 0* er fyrsta línan og *Lína 1* er önnur línan.
- **Sami tími tvisvar.** Línu sem er eins og bókuð færsla sem ekki hefur verið bakfærð er hafnað, svo beiðni sem er send tvisvar bókar tímann
  ekki tvisvar. Skilaboðin gefa upp númer bókuðu færslunnar. Skoðaðu þá færslu fyrst. Ef tíminn var í raun
  unninn aftur skaltu biðja sérstaklega um viðbótarbókunina.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér afkastafærsluna sem þú fannst. Vélin var keyrð í annað sinn þennan dag, svo bókaðu sömu línu einu sinni enn. Ég staðfesti 1 línu.“
:::
