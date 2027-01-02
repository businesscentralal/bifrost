---
id: index
title: "Bifröst gæðastjórnun"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Gæðaskoðanir og ráðstöfun birgða í Business Central úr aðstoðarmanni eða samþættingu."
---

# Bifröst gæðastjórnun

Bifröst gæðastjórnun gerir gæðateymum kleift að stofna skoðanir, skrá prófunarniðurstöður og ákveða hvað verður um skoðaðar vörur úr aðstoðarmanni eða samþættingu. Forritið notar **Quality Management** frá Microsoft í Business Central. Farðu yfir niðurstöðurnar á hefðbundnum síðum Quality Management.

Viðbótarforrit ofan á [Bifröst Foundation](/foundation/). Nýr í Bifröst? Byrjaðu á [Hvernig Bifröst virkar](/documentation/how-it-works/).

## Hvað þú getur gert {#what-you-can-do}

**Skoðanir**

- **Stofnað skoðun** fyrir upprunafærslu með völdu sniðmáti eða uppsettum stofnunarreglum.
- **Fundið skoðanir upprunafærslu** eftir vöru, vörurakningu eða skjali, nýjustu fyrst. Leitin breytir engu.
- **Skráð prófunargildi** á opinni skoðun. Business Central sannreynir gildið og endurreiknar niðurstöðu skoðunarinnar.
- **Bætt mynd við** opna skoðun sem nýjustu mynd hennar (JPEG, PNG eða BMP, allt að 1 MB). Nýja myndin kemur í stað þeirrar fyrri.
- **Lokið skoðun** eftir nauðsynlegar athuganir eða opnað lokna skoðun aftur þegar heimildir og skoðunarsagan leyfa það.
- **Stofnað endurskoðun** til að skoða vörurnar aftur og varðveita skoðunarsöguna.
- **Prentað skýrslu** fyrir eina skoðun sem PDF: greiningarvottorð, frávikaskýrslu eða almenna skoðunarskýrslu. Prentun breytir engu.

**Skoðaðar vörur**

Hver þessara aðgerða vinnur með samþykkt eða hafnað magn einnar skoðunar, eða hluta þess, með stöðluðum ráðstöfunum Microsoft.

- **Flutt skoðaðar vörur**, til dæmis á birgðastað eða í hólf fyrir sóttkví. Eftir aðferð er flutningsvinna undirbúin eða endurflokkun bókuð.
- **Stofnað millilagerfærslu** á annan birgðastað. Millilagerfærslan er stofnuð opin; ekkert er sent eða móttekið.
- **Stofnað frágang**, innri frágang eða vöruhúsafrágang. Ekkert er skráð.
- **Afskrifað vörur** með neikvæðri birgðaleiðréttingu sem er skilin eftir í birgðabók eða bókuð þegar þú biður um það.
- **Breytt vörurakningu**: nýtt lotu-, rað- eða pakkanúmer eða ný fyrningardagsetning, undirbúið í endurflokkunarbók eða bókað þegar þú biður um það.
- **Stofnað innkaupaskilapöntun** fyrir hafnað magn úr innkaupaskoðun. Skilapöntunin er stofnuð óbókuð til yfirferðar.

**Uppsetning**

- **Afritað skoðunarsniðmát** í nýjan sniðmátskóða með öllum línum þess og niðurstöðuskilyrðum. Afritunin skrifar aldrei yfir sniðmát: sniðmátskóða sem er þegar í notkun er hafnað.
- **Tímasett stofnunarreglur** eins tímaáætlunarflokks með einni endurtekinni verkbiðraðarfærslu. Færslan er stofnuð í bið nema þú biðjir um að hún sé virkjuð.

:::tip[Dæmi um fyrirmæli]
„Sýndu stöðu, prófunarniðurstöður og samþykkt og hafnað magn í gæðaeftirliti GUIDE-474-QI. Ekki flytja birgðir.“
:::

## Áður en þú byrjar {#before-you-start}

1. Fylgdu [Settu það upp](/setup/) til að undirbúa Foundation og tengja aðstoðarmanninn eða samþættinguna.
2. Settu upp Quality Management frá Microsoft og Bifröst Quality Management. Fáðu kerfisstjóra til að stilla gæðasniðmát, prófanir, númeraraðir, tengingar við upprunafærslur og stofnunarreglur í Business Central. Afskriftir og breytingar á vörurakningu nota færslubókarkeyrslurnar sem eru tilgreindar í uppsetningu Quality Management.
3. Biddu kerfisstjóra um heimildasamstæðuna **Bifröst - gæði fullur aðgangur** og þær Business Central heimildir sem þarf fyrir upprunaskjöl og birgðavinnu. Lesaðgangur nægir til að finna skoðanir og prenta skýrslur en leyfir ekki breytingar. Til að opna skoðun aftur þarf einnig gæðastjórnunarheimildir Microsoft.
4. Prófaðu skoðun með sýnigögnum og farðu yfir niðurstöðuna í Business Central áður en verkferlið er tekið í daglega notkun.

## Yfirferð áður en birgðum er breytt {#review-before-changing-stock}

Flutningur, afskrift og breyting á vörurakningu geta bókast strax þegar óskað er eftir bókun. Án bókunar er vinnan undirbúin í færslubók eða skjali til afgreiðslu síðar. Millilagerfærslur, frágangur og innkaupaskil eru alltaf stofnuð óbókuð. Athugaðu skoðunina, samþykkt eða hafnað magn, uppruna og áfangastað og hvort óskað sé eftir bókun áður en þú staðfestir.

Bókuðum birgðabreytingum verður ekki snúið við með því að endurtaka eða bakfæra beiðnina. Notaðu hefðbundið leiðréttingarferli Business Central.

Endurtekin stofnun skoðunar, endurskoðunar, flutnings, millilagerfærslu, frágangs, afskriftar, breytingar á vörurakningu, innkaupaskila eða tímaáætlunar getur búið til viðbótarvinnu. Athugaðu fyrri niðurstöðu áður en þú reynir aftur. Innkaupaskil bóka ekki kreditnótu lánardrottins; farðu yfir og afgreiddu skilin í Business Central.

Virkjuð tímaáætlun getur stofnað skoðanir í hverri keyrslu. Sumar stillingar stofnunarreglna stofna nýja skoðun eða endurskoðun í hvert sinn, jafnvel þótt skoðun sé þegar til; farðu yfir reglurnar áður en þú virkjar verkið.

Forritið bætir ekki við eigin síðum. Notaðu hefðbundnar síður Quality Management til að yfirfara skoðanir og sögu þeirra, verkbiðraðarfærslur til að yfirfara tímaáætlanir og hefðbundnar birgða-, vöruhúsa- og innkaupasíður til að yfirfara vinnuna sem verður til.

## Notkunarleiðbeiningar {#usage-guide}

- [Skoða mótteknar vörur](./usage/inspections.md): stofna skoðun, skrá niðurstöður og leiðrétta eða skoða aftur.
- [Aðskilja, flytja eða skila skoðuðum birgðum](./usage/dispositions.md): velja framhaldsverk og yfirfara áhrif á birgðir.

Næst: fylgdu [notkunardæmunum](./user-scenarios.md) eða lestu [útgáfuskýringarnar á ensku](/quality-management/release-notes/).
