---
id: docex-setup
title: "Uppsetning skjalaskipta"
sidebar_label: "Uppsetning skjalaskipta"
sidebar_position: 2
---

Á **Uppsetning skjalaskipta** tengir þú Business Central við skjalaskiptanet Bifröst Ísland DocEx. Fyrir
hvert net velur þú umhverfi, geymir innskráningarupplýsingar og prófar tenginguna. Eftir það getur
aðstoðarmaðurinn, samþættingin eða tímasetta keyrslan þín sent og tekið á móti rafrænum reikningum.

Opnaðu síðuna úr **Uppsetning Bifröst**: veldu **Uppsetning skjalaskipta** í flokknum **Forrit**. Ein
uppsetning er til fyrir hvert fyrirtæki; hún verður til þegar síðan er opnuð í fyrsta sinn.

## Skjalaskiptanet {#networks}

Hvert net hefur eigin flokk með reit fyrir umhverfi og reitum fyrir innskráningarupplýsingar.

| Flokkur | Reitir |
| --- | --- |
| **Advania** | **Advania umhverfi** (Raunumhverfi eða Prófun), **Notandanafn**, **Lykilorð**, **Advania notandanafn fyrir vefviðmót** |
| **Unimaze** | **Unimaze umhverfi** (Raunumhverfi eða Prófun), **Notandanafn**, **Lykilorð eða API lykill** |
| **Centara** | **Centara umhverfi** (Raunumhverfi eða Prófunarumhverfi), **Biðlaraauðkenni**, **Biðlaraleyndarmál** |

- **Umhverfi** ræður hvaða þjónusta er kölluð. Innskráningarupplýsingar eru geymdar fyrir hvert net
  **og** hvert umhverfi, svo prófunarupplýsingar eru aldrei notaðar í kalli á raunumhverfi. Þegar þú skiptir um
  umhverfi sýna reitirnir gildi þess umhverfis.
- **Advania notandanafn fyrir vefviðmót** er aðeins notað af **Opna Advania vefviðmót**, til að opna
  vefviðmót Advania með einni innskráningu. Það eru ekki innskráningarupplýsingar.

## Innskráningarupplýsingar {#credentials}

Þú slærð innskráningarupplýsingarnar inn í reiti hvers flokks. Reitirnir eru faldir.

- **Notandanafn** og **Biðlaraauðkenni** eru auðkenni: augað birtir geymda gildið.
- **Lykilorð**, **Lykilorð eða API lykill** og **Biðlaraleyndarmál** eru leyndarmál: geymt leyndarmál birtist
  sem átta punktar og geymda gildið er aldrei sýnt.
- Nýtt gildi kemur í stað þess sem geymt er. Ef reitur er hreinsaður er gildið fjarlægt eftir að þú staðfestir.

![Flokkurinn Unimaze með umhverfið stillt á Prófun. Notandanafnið og lykilorðið eru geymd og falin.](/img/iceland-docex/is-is/docex-setup.png)

| Net | Gildi |
| --- | --- |
| Advania | Notandanafn og lykilorð vefþjónustunotandans hjá Advania. |
| Unimaze | Notandanafn og lykilorð. Til að skrá þig inn með API lykli í staðinn skilur þú notandanafnið eftir autt og slærð lykilinn inn í **Lykilorð eða API lykill**. |
| Centara | Biðlaraauðkenni og biðlaraleyndarmál úr þjónustugátt Centara. Centara þarf engan API lykil. |

Innskráningarupplýsingar eru geymdar í leyndarmálageymslu Bifröst. Þær eru ekki afritaðar úr eldra forriti
eða við uppfærslu: sláðu þær aftur inn eftir uppsetningu.

## Aðgerðir {#actions}

| Flokkur | Aðgerð | Hvað hún gerir |
| --- | --- | --- |
| **Advania** | **Hreinsa innskráningarupplýsingar** | Fjarlægir notandanafn og lykilorð fyrir valið umhverfi, eftir að þú staðfestir. |
| | **Prófa Advania tengingu** | Skráir sig inn hjá Advania og sýnir viðskiptafélagana sem notandinn má skiptast á skjölum við, með réttindum til að senda, sækja og skoða, eða segir hvers vegna tengingin mistókst og hvað á að athuga. |
| | **Opna Advania vefviðmót** | Opnar vefviðmót Advania í vafranum með einni innskráningu. |
| **Unimaze** | **Hreinsa innskráningarupplýsingar** | Fjarlægir notandanafn og lykilorð eða API lykil fyrir valið umhverfi, eftir að þú staðfestir. |
| | **Prófa Unimaze tengingu** | Skráir sig inn hjá Unimaze og sýnir aðila fyrirtækisins á netinu, sem finnst eftir **Kennitala fyrirtækis** í **Fyrirtækjaupplýsingum**, og hve mörg skeyti eru í innhólfinu og ósótt, eða segir hvers vegna tengingin mistókst og hvað á að athuga. |
| **Centara** | **Hreinsa innskráningarupplýsingar** | Fjarlægir biðlaraauðkenni og biðlaraleyndarmál fyrir valið umhverfi, eftir að þú staðfestir. |
| | **Prófa Centara tengingu** | Skráir sig inn hjá Centara með biðlaraauðkenni og biðlaraleyndarmáli og les eitt sent skjal, og segir hvort tengingin tókst eða hvers vegna hún mistókst. |
| **Almennt** | Endurnýja stöðu öruggrar tengingar | Athugar öruggu tenginguna aftur og uppfærir stöðu hennar. |
| | **Leyndarmál forrits** | Opnar lista yfir leyndarmál forritsins: hver eru geymd, hvenær og af hverjum. |
| | **Uppsetningarleiðsögn** | Opnar Uppsetningarleiðsögn Bifröst, sem leyfir HTTP-beiðnir fyrir Bifröst-forritin. |
| | **Uppfæra BII gagnaskiptaskilgreiningar** | Býr til að nýju gagnaskiptaskilgreiningarnar sem lesa móttekna rafræna reikninga og kreditreikninga. Keyrðu hana áður en þú tekur á móti skjölum, og eftir uppfærslu ef beðið er um það. |
| | **BIS30 kóðavörpun** | Opnar [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/). |
| | **VSK fjárhagsreikn.vörpun** | Opnar [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/). |

![Skilaboðin eftir Prófa Unimaze tengingu: tengt við prófunarumhverfi Unimaze sem aðili fyrirtækisins, með fjölda skeyta í innhólfinu og hve mörg hafa ekki verið sótt í Business Central](/img/iceland-docex/is-is/test-unimaze-connection.png)

## Fyrirtæki afritað í prófunarumhverfi {#copy-to-sandbox}

Þegar Business Central afritar fyrirtæki eða umhverfi úr raunumhverfi í prófunarumhverfi (sandbox) eyðir forritið öllum geymdum innskráningarupplýsingum skjalaskiptaneta og notandanafni Advania vefviðmóts í afritinu og skiptir öllum netum sem eru stillt á **Raunumhverfi** yfir í prófunarumhverfi netsins. Prófunarumhverfið getur því aldrei kallað á net með innskráningarupplýsingum raunumhverfis. Sláðu prófunarupplýsingarnar aftur inn í prófunarumhverfinu. Ekkert er hreinsað þegar fyrirtæki er einfaldlega opnað.

## Staða öruggrar tengingar {#secure-connection-status}

Staða öruggrar tengingar sýnir hvort forritið nær í gildin sem það þarf. Síðan athugar tenginguna þegar hún er opnuð; notaðu endurnýjunaraðgerðina til að athuga hana aftur.

| Staða | Merking |
| --- | --- |
| **Tengt** | Tengingin er tiltæk og öll gildi sem forritið þarf eru til staðar. |
| **Ekki tengt** | Tengingin er ekki tiltæk, eða gildi sem forritið þarf vantar. |
| **Ekki tengt (ekki AppSource uppsetning)** | Forritið var ekki sett upp frá AppSource og því er örugga tengingin ekki tiltæk. Við því er að búast í þróunaruppsetningu eða uppsetningu fyrir einn leigjanda, og síðan virkar áfram. |

Staðan sýnir aldrei heiti eða gildi leyndarmála.

## Útsendar HTTP-beiðnir {#outgoing-http-requests}

Samskipti við öll netin fara um HTTP. Þar til HTTP-beiðnir eru leyfðar fyrir Bifröst-forritin tekst ekkert kall til
skjalaskiptanets og **Uppsetning Bifröst** sýnir tilkynningu með **Hefja uppsetningarleiðsögn**. Veldu
hana, eða **Uppsetningarleiðsögn** á þessari síðu, og leyfðu beiðnirnar.

## Fyrstu skrefin {#get-started}

1. Á **Uppsetning Bifröst** velur þú **Uppsetning skjalaskipta**. Ef HTTP-beiðnir hafa ekki verið leyfðar
   velur þú fyrst **Uppsetningarleiðsögn**.
2. Gakktu úr skugga um að **Kennitala fyrirtækis** í **Fyrirtækjaupplýsingum** sé kennitala fyrirtækisins.
3. Veldu prófunarumhverfi fyrir hvert net sem þú notar (**Prófun**, hjá Centara **Prófunarumhverfi**).
4. Sláðu innskráningarupplýsingarnar inn í reitina í flokki netsins.
5. Veldu **Prófa Advania tengingu**, **Prófa Unimaze tengingu** eða **Prófa Centara tengingu** og lestu
   niðurstöðuna.
6. Ef þú tekur á móti reikningum velur þú **Uppfæra BII gagnaskiptaskilgreiningar** og fyllir út
   [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/) og
   [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/).
7. Sendu prófunarreikning frá upphafi til enda, skiptu síðan umhverfinu í **Raunumhverfi** og sláðu inn
   innskráningarupplýsingarnar fyrir raunumhverfið.
