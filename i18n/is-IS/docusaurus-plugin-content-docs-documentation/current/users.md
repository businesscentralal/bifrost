---
id: users
slug: /end-customers/users
sidebar_position: 2
title: "Notkun Bifröst"
sidebar_label: "Notendur"
description: "Hvað þú getur beðið gervigreindaraðstoðarmann að gera í Business Central í gegnum Bifröst, hvað hann gerir ekki, og hvað á að gera þegar hann segir nei."
---

import {UserStart, ChatExample, WhenItSaysNo, GoodHabits} from '@site/src/components/Site/UsersParts';

# Notkun Bifröst

Einhver í fyrirtækinu þínu hefur tengt gervigreindaraðstoðarmann, til dæmis Copilot eða Claude, við Business Central og
sagt þér að nú getirðu beðið hann að gera hluti. Bifröst er hlutinn sem breytir beiðni þinni í eitthvað sem Business
Central gerir. Þessi síða segir hvað það þýðir fyrir þig.

## Áður en þú byrjar {#before-you-start}

<UserStart />

## Hvernig samtal lítur út {#what-a-conversation-looks-like}

<ChatExample />

Hér er raunverulegt svar, í Claude, við spurningu um birgðir:

![Raunverulegt svar í Claude: hve mikið af vöru 1896-S er hægt að lofa í þessari viku](/img/setup/claude-answer-availability.png)

Talan 510 gerir ráð fyrir 7 einingum sem eru í pöntun og eiga að koma í vikunni; aðstoðarmaðurinn segir það, og gefur
örugga tölu, 503, ef þær tefjast.

**Athugaðu það sjálf(ur).** Biddu um tengil á færsluna, og opnaðu hana í Business Central:

![Claude fær tengil á vöruna frá Business Central. Leigjandinn er falinn á myndinni.](/img/setup/claude-answer-link.png)

Tengillinn opnar síðuna í Business Central með þínum eigin réttindum, svo þú sérð sömu tölur og svarið byggði á:

![Vöruspjaldið sem tengillinn opnar: birgðir 510, 7 á innkaupalínum og 6 á sölulínum](/img/setup/bc-item-card-from-link.png)

Á bak við samtal eins og það hér að ofan spurði aðstoðarmaðurinn Bifröst hvaða aðgerðir væru til, las leiðbeiningarnar
um bókun sölupöntunar, spurði þig um það eina sem hann gat ekki vitað, og síðan bókaði Business Central pöntunina með sömu
athugunum, númeraröðum og færslum og þegar þú bókar hana sjálf(ur).

## Hvað þú getur spurt um {#what-you-can-ask}

Það þarf ekki að kenna aðstoðarmanninum hvað er hægt: hann spyr Bifröst um listann yfir það sem hann getur gert í
Business Central. Sá listi stækkar með forritunum sem fyrirtækið þitt hefur sett upp.

import AskOrAct from '@site/src/components/AskOrAct';

<AskOrAct />

- **Flettu einhverju upp.** *„Hver er staða Adatum?" · „Er vara 1896-S til á lager?" · „Hvaða sölupantanir eru komnar
  fram yfir afhendingardag?"* Þetta les aðeins.
- **Gerðu eitt.** *„Gefðu út pöntun 1023." · „Bókaðu innkaupareikninginn frá Fabrikam."* Aðstoðarmenn spyrja yfirleitt
  áður en þeir breyta einhverju; ef þinn gerir það ekki, segðu honum að gera það. Fyrir bókun getur hann sýnt þér fyrst
  hvað bókunin myndi gera. Aðrar breytingar, til dæmis að breyta tilboði í pöntun, gerast þegar þú segir já, svo spurðu
  fyrst hvað hann ætlar að gera.
- **Gerðu röð af hlutum.** *„Stofnaðu sölureikning fyrir septembertímana í Adatum-verkinu og sendu hann."* Nokkrar
  aðgerðir í röð, þar sem niðurstaða einnar nærir þá næstu. Ef skref mistekst getur aðstoðarmaðurinn sagt þér hvert og af
  hverju.
- **Notaðu það sem önnur forrit bæta við.** Hvert Bifröst forrit sem fyrirtækið þitt setur upp bætir við eigin aðgerðum,
  og aðstoðarmaðurinn getur sameinað þær í sama samtali; sjá [forritalistann](/apps/).
- **Spurðu hvað er hægt.** *„Hvað geturðu gert með innkaupapantanir?"* Aðstoðarmaðurinn flettir því upp í Bifröst og
  segir þér.

## Athugaðu hvað aðstoðarmaðurinn gerði {#check-what-the-assistant-did}

- **Opnaðu færsluna.** Biddu um tengil á hana og opnaðu hana í Business Central, eins og að ofan. Þegar breyting
  skiptir máli skaltu skoða færsluna sjálfa: samantekt aðstoðarmannsins, eða „búið“, sannar ekki að niðurstaðan sé sú
  sem þú ætlaðir.
- **Sjáðu hvert kall.** Hvert kall sem aðstoðarmaður gerir fyrir þig er geymt á **Bifröst skilaboðum**
  (**Uppsetning Bifröst › Skilaboð › Bifröst skilaboð**), þar sem þú sérð þín eigin köll. Ef þú getur ekki opnað
  Uppsetningu Bifröst, spurðu kerfisstjórann. Hver lína er eitt kall: hvað var gert, hvort það tókst, og hvaða
  verkfæri kallaði. Veldu línu til að sjá beiðnina og svarið. Ef kall mistókst segir svarið hvað fór úrskeiðis á mæltu
  máli.

## Hvað aðstoðarmaðurinn man {#what-the-assistant-remembers}

Aðstoðarmaðurinn getur haft eigið minni. Bifröst geymir sérstakt minni í Business Central sem er tiltækt
óháð því hvaða aðstoðarmann þú tengir:

- **Fyrirtækisminni**, sameiginlegt öllum í fyrirtækinu: venjur á borð við *Fjárhagsárið okkar byrjar 1. júlí*.
- **Notandaminni**, aðeins þitt: hvernig þú vilt hafa hlutina, til dæmis *Sýndu upphæðir án aukastafa*.

Biddu aðstoðarmanninn að muna eitthvað (*„Mundu að fjárhagsárið okkar byrjar 1. júlí"*), eða gleyma því. Þú sérð minnin
í Business Central á **Uppsetning Bifröst › Tengt › Minni**.

![Fyrirtækisminni](/img/guides/is-is/company-memory.png)

![Notandaminni](/img/guides/is-is/user-memory.png)

Til að breyta fyrirtækisminninu þarf heimild sem kerfisstjórinn veitir (`BIFROST CoMem ori`). Settu ekki lykilorð eða
persónuupplýsingar í minni: allir í fyrirtækinu geta lesið fyrirtækisminnið.

Sjá [Hugtök: minni, fyrirmæli og hæfni](/faq/#terms-company-memory) fyrir muninn á Bifröst-minni,
minni aðstoðarmannsins, kerfisfyrirmælum og verkefnahæfni.

## Samþykki nýs aðstoðarmanns {#approving-a-new-assistant}

Fyrirtækið þitt gæti krafist þess að hver nýr aðstoðarmaður eða verkfæri sé samþykkt einu sinni áður en það getur starfað
fyrir þig. Í fyrsta sinn sem þú notar það gefur aðstoðarmaðurinn þér þá tengil. Opnaðu hann í Business Central og
samþykktu verkfærið, eða sendu kerfisstjóranum tengilinn. Eftir það virkar það eins og venjulega.

## Hver getur notað það {#who-can-use-it}

Hver sá sem kerfisstjóri hefur veitt Bifröst-heimildirnar fyrir notanda sinn í Business Central. Aðstoðarmaðurinn vinnur
þá sem sá notandi, innan þeirra marka sem kerfisstjórinn setur. Það er engin sérstök innskráning í Bifröst og ekkert að setja upp; þú bætir
Bifröst aðeins einu sinni við aðstoðarmanninn. Ef aðstoðarmaðurinn nær alls ekki í Business Central, spurðu
kerfisstjórann. Kerfisstjórinn hjálpar þér fyrst; Business Central samstarfsaðili fyrirtækisins styður Bifröst.

## Hvað það gerir ekki {#what-it-will-not-do}

- **Neitt sem uppsetningin þín í Bifröst leyfir ekki.** Aðstoðarmaðurinn vinnur sem þú, innan þeirra marka sem kerfisstjórinn setur. Ef þú getur ekki bókað reikninga í
  Business Central getur hann það ekki heldur.
- **Fer ekki framhjá Business Central.** Bókunarreglur, villuprófanir og endurskoðunarslóðin gilda eins og í Business
  Central biðlaranum.
- **Skilar ekki reitum sem kerfisstjórinn hefur takmarkað** fyrir Bifröst. Svarið sleppir þeim einfaldlega.
- **Starfar ekki fyrir þig úr aðstoðarmanni sem enginn hefur samþykkt**, ef fyrirtækið þitt krefst samþykktar. Nýr
  aðstoðarmaður þarf þá að vera samþykktur einu sinni áður en hann getur starfað sem þú.

**Hann getur raunverulega bókað, sent og eytt**, í þínu nafni. Aðstoðarmaðurinn er samt hugbúnaður sem getur
misskilið þig: segðu *„sýndu mér fyrst"*, og lestu það sem hann leggur til áður en þú segir já.

## Þegar hann segir nei {#when-it-says-no}

Veldu hvað aðstoðarmaðurinn segir til að sjá hvað það þýðir og hvern á að spyrja.

<WhenItSaysNo />

Ef aðstoðarmaðurinn bregst með því sem lítur út fyrir að vera tæknileg villa, biddu hann að sýna þér villutextann. Svar
Bifröst segir hvað fór úrskeiðis á mæltu máli. Sendu kerfisstjóranum þann texta, með tímanum: hann getur fundið kallið á
síðunni **Bifröst skilaboð** í Business Central. (Kerfisstjórar: orsakirnar og lausnirnar fyrir hverja línu hér að ofan
eru í [Úrræðaleit](/documentation/end-customers/administrators/#troubleshooting).)

## Góðar venjur {#good-habits}

<GoodHabits />

## Næst {#next}

- [Hvernig Bifröst virkar](/documentation/how-it-works/): hugmyndirnar á bak við það
