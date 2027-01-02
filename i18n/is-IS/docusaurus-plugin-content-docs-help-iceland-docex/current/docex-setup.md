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
| **InExchange** | **InExchange umhverfi** (Raunumhverfi eða Prófun), **Fyrirtækisauðkenni (UUID)**, **API lykill notanda**, **Hugbúnaðarlykill** og reitirnir undir **Móttökusnið** |
| **Unimaze** | **Unimaze umhverfi** (Raunumhverfi eða Prófun), **Notandanafn**, **Lykilorð eða API lykill** |
| **Centara** | **Centara umhverfi** (Raunumhverfi eða Prófunarumhverfi), **Biðlaraauðkenni**, **Biðlaraleyndarmál** |

- **Umhverfi** ræður hvaða þjónusta er kölluð. Innskráningarupplýsingar eru geymdar fyrir hvert net
  **og** hvert umhverfi, svo prófunarupplýsingar eru aldrei notaðar í kalli á raunumhverfi. Þegar þú skiptir um
  umhverfi sýna reitirnir gildi þess umhverfis.
- **Advania notandanafn fyrir vefviðmót** er aðeins notað af **Opna Advania vefviðmót**, til að opna
  vefviðmót Advania með einni innskráningu. Það eru ekki innskráningarupplýsingar.

## Innskráningarupplýsingar {#credentials}

Þú slærð innskráningarupplýsingarnar inn í reiti hvers flokks. Reitirnir eru faldir.

- **Notandanafn**, **Fyrirtækisauðkenni (UUID)** og **Biðlaraauðkenni** eru auðkenni: augað birtir geymda gildið.
- **Lykilorð**, **API lykill notanda**, **Hugbúnaðarlykill**, **Lykilorð eða API lykill** og **Biðlaraleyndarmál** eru leyndarmál: geymt leyndarmál birtist
  sem átta punktar og geymda gildið er aldrei sýnt.
- Nýtt gildi kemur í stað þess sem geymt er. Ef reitur er hreinsaður er gildið fjarlægt eftir að þú staðfestir.

![Flokkurinn Unimaze með umhverfið stillt á Prófun. Notandanafnið og lykilorðið eru geymd og falin.](/img/iceland-docex/is-is/docex-setup.png)

| Net | Gildi |
| --- | --- |
| Advania | Notandanafn og lykilorð vefþjónustunotandans hjá Advania. |
| Unimaze | Notandanafn og lykilorð. Til að skrá þig inn með API lykli í staðinn skilur þú notandanafnið eftir autt og slærð lykilinn inn í **Lykilorð eða API lykill**. |
| InExchange | Fyrirtækisauðkenni (UUID) og API lykill notanda frá InExchange. Ef reiturinn **Hugbúnaðarlykill** er auður notar forritið sinn eigin lykil, og til þess þarf örugga tengingu. Fylltu hann aðeins út ef Origo lætur þig fá lykil: þá er sá lykill notaður í stað lykils forritsins. |
| Centara | Biðlaraauðkenni og biðlaraleyndarmál úr þjónustugátt Centara. Centara þarf engan API lykil. |

![Flokkurinn InExchange með umhverfið stillt á Prófun. Fyrirtækisauðkennið (UUID) og API lykill notanda eru geymd og falin. Hakað er við Pantanir, Reikningssvör og Reikningar og kreditreikningar undir Móttökusnið.](/img/iceland-docex/is-is/docex-setup-inexchange.png)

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
| **InExchange** | **Hreinsa innskráningarupplýsingar** | Fjarlægir fyrirtækisauðkenni (UUID), API lykil notanda og hugbúnaðarlykil fyrir valið umhverfi, eftir að þú staðfestir. |
| | **Prófa InExchange tengingu** | Skráir sig inn hjá InExchange og sýnir nafn fyrirtækisins sem innskráningarupplýsingarnar tilheyra, eða segir hvers vegna tengingin mistókst. Niðurstaðan nefnir líka umhverfið, slóðina sem kallað var í og hvaðan hver lykill kom, en aldrei lykilinn sjálfan: sjá [Ef prófun á InExchange tengingu mistekst](#inexchange-connection-test). Prófunin les líka móttökusniðin sem InExchange er með á skrá fyrir fyrirtækið, uppfærir reitina undir **Móttökusnið** og sýnir hvort hvert snið er virkt, í bið eða með villu hjá InExchange. |
| | **Lesa móttökusnið** | Les móttökusniðin sem InExchange er með á skrá fyrir fyrirtækið og stillir reitina undir **Móttökusnið** eftir því. Hakað er við tegund skjala þegar InExchange er með snið hennar á skrá, hver sem staða sniðsins er; önnur hök hverfa. Niðurstaðan sýnir hvort hvert snið er virkt, í bið eða með villu hjá InExchange. Engu er breytt á netinu. |
| | **Forskoða móttökusnið** | Sýnir hverju **Skrá móttökusnið** myndi bæta við, og hvort hvert snið sem InExchange er þegar með á skrá er virkt, í bið eða með villu. Ekkert er sent. |
| | **Skrá móttökusnið** | Sendir þær tegundir skjala sem þú hakaðir við og InExchange er ekki með á skrá enn. Snið sem InExchange er þegar með á skrá er ekki sent aftur, jafnvel þótt það sé í bið eða með villu, og fyrri skráningar eru ekki fjarlægðar. Niðurstaðan sýnir hvort hvert snið er virkt, í bið eða með villu hjá InExchange. |
| | **Vefkrókur** | Opnar [vefkróka fyrirtækisins hjá InExchange](#inexchange-webhooks) fyrir valið umhverfi. Þar skráir þú þá og eyðir þeim. |
| **Centara** | **Hreinsa innskráningarupplýsingar** | Fjarlægir biðlaraauðkenni og biðlaraleyndarmál fyrir valið umhverfi, eftir að þú staðfestir. |
| | **Prófa Centara tengingu** | Skráir sig inn hjá Centara með biðlaraauðkenni og biðlaraleyndarmáli og les eitt sent skjal, og segir hvort tengingin tókst eða hvers vegna hún mistókst. |
| **Almennt** | Endurnýja stöðu öruggrar tengingar | Athugar öruggu tenginguna aftur og uppfærir stöðu hennar. |
| | **Leyndarmál forrits** | Opnar lista yfir leyndarmál forritsins: hver eru geymd, hvenær og af hverjum. |
| | **Uppsetningarleiðsögn** | Opnar Uppsetningarleiðsögn Bifröst, sem leyfir HTTP-beiðnir fyrir Bifröst-forritin. |
| | **Uppfæra BII gagnaskiptaskilgreiningar** | Býr til að nýju gagnaskiptaskilgreiningarnar sem lesa móttekna rafræna reikninga og kreditreikninga. Keyrðu hana áður en þú tekur á móti skjölum, og eftir uppfærslu ef beðið er um það. |
| | **BIS30 kóðavörpun** | Opnar [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/). |
| | **VSK fjárhagsreikn.vörpun** | Opnar [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/). |

![Skilaboðin eftir Prófa Unimaze tengingu: tengt við prófunarumhverfi Unimaze sem aðili fyrirtækisins, með fjölda skeyta í innhólfinu og hve mörg hafa ekki verið sótt í Business Central](/img/iceland-docex/is-is/test-unimaze-connection.png)

## Ef prófun á InExchange tengingu mistekst {#inexchange-connection-test}

Niðurstaða **Prófa InExchange tengingu** er í þremur hlutum. Lestu þá í þessari röð.

1. **Umhverfið og slóðin.** Fyrsta línan nefnir umhverfið, Raunumhverfi eða Prófun, og slóðina sem
   kallað var í. Raunumhverfi og Prófun eru tvær aðskildar þjónustur með aðskilda lykla: prófunarlykill
   virkar aðeins í Prófun og raunlykill aðeins í Raunumhverfi. Ef lyklunum er hafnað skaltu fyrst athuga
   að **InExchange umhverfi** sé það umhverfi sem lyklarnir þínir voru gefnir út fyrir.
2. **Hvaðan hvert gildi kom.** Fyrirtækisauðkennið (UUID) og API lykill notanda eru annaðhvort úr
   uppsetningunni eða ekki vistuð, og bæði þarf að skrá áður en prófunin getur tekist. Hugbúnaðarlykillinn
   er úr uppsetningunni ef þú skráðir hann; annars notar forritið eigin lykil, sem krefst
   [öruggrar tengingar](#secure-connection-status). Ef niðurstaðan segir að hugbúnaðarlykillinn sé ekki
   vistaður gat forritið ekki sótt eigin lykil: athugaðu öruggu tenginguna, eða skráðu hugbúnaðarlykil ef
   Origo hefur látið þig fá hann. Gildin sjálf eru aldrei sýnd.
3. **Svarið.** Þegar þjónustan hafnar beiðninni sýna skilaboðin HTTP-stöðuna, til dæmis 400 eða 401, og
   á eftir henni villukóðann og textann sem þjónustan sendi, ef hún sendi eitthvað.

Þegar þjónustan hafnaði beiðninni er sami villutexti geymdur í
[Annál beiðna Bifröst](/help/foundation/bifrost-request-log/), á færslu kallsins. Þar sér hver notandi
aðeins eigin færslur, svo sá sem keyrði prófunina opnar annálinn. Lyklar, token og innskráningargildi eru
fjarlægð úr textanum sem þjónustan sendi áður en hann er sýndur eða vistaður, og langur texti er styttur.
Lestu textann yfir áður en þú sendir hann til þess sem aðstoðar þig.

## Móttökusnið InExchange {#inexchange}

Reitirnir undir **Móttökusnið** í flokknum **InExchange** sýna hvaða móttökusnið InExchange er með á skrá
fyrir fyrirtækið, og þar velur þú hvaða tegundir skjala þú vilt taka á móti um InExchange: **Pantanir**, **Pöntunarsvör**, **Vörulistar**, **Vörulistasvör**,
**Afhendingartilkynningar**, **Áminningar**, **Reikningssvör** og **Reikningar og kreditreikningar**.

1. Veldu **Lesa móttökusnið**. Reitirnir sýna hvaða snið InExchange er með á skrá fyrir fyrirtækið í dag.
   Hakað er við tegund skjala þegar InExchange er með snið hennar á skrá, líka þegar sniðið er í bið eða
   með villu. Ekki er hægt að forskoða eða skrá fyrr en móttökusniðin hafa verið lesin einu sinni; **Prófa
   InExchange tengingu** les þau líka.
2. Hakaðu við þær tegundir skjala sem þú vilt taka á móti.
3. Veldu **Forskoða móttökusnið** til að sjá hverju yrði bætt við, í **Niðurstaða móttökusniða**.
4. Veldu **Skrá móttökusnið**. Aðeins er sent það sem InExchange er ekki enn með á skrá. Snið sem
   InExchange er þegar með á skrá er ekki sent aftur, jafnvel þótt það sé í bið eða með villu, og
   fyrri skráningar eru ekki fjarlægðar. Skráningin breytir því hvernig önnur fyrirtæki ná til þín á
   Peppol, svo skoðaðu forskoðunina fyrst.

Eftir hverja þessara aðgerða, og eftir **Prófa InExchange tengingu**, sýnir **Niðurstaða móttökusniða**
stöðuna sem InExchange gefur hverju sniði. Fyrirtækið getur tekið á móti tegund skjala þegar snið hennar
er virkt. Á meðan snið er í bið getur fyrirtækið ekki enn tekið á móti þeim skjölum: lestu móttökusniðin
aftur síðar. Ef snið er með villu sýnir niðurstaðan ástæðuna ef InExchange gaf hana upp. Forskoðunin
sýnir stöðu þeirra sniða sem InExchange er þegar með á skrá, ekki þeirra sem yrði bætt við.

Snið með sömu stöðu eru saman í línu, og snið með villu fá eina línu fyrir hverja ástæðu. Í línunum eru
heiti sniðanna eins og InExchange skrifar þau, til dæmis `INVOICE_AND_CREDIT_NOTE`:

| Staða | Lína í niðurstöðunni |
| --- | --- |
| Virk | _„Virk: [heiti sniðanna].“_ |
| Í bið | _„Í bið: [heiti sniðanna]. Fyrirtækið getur ekki tekið á móti þessum skjölum enn. Lestu móttökusniðin aftur síðar.“_ |
| Villa, með ástæðu | _„Villa: [heiti sniðanna]. Ástæða: [ástæðan frá InExchange]“_ |
| Villa, án ástæðu | _„Villa: [heiti sniðanna]. InExchange gaf enga ástæðu.“_ |

Ástæðan er textinn sem InExchange sendi. Hann er ekki þýddur. InExchange getur gefið sniði aðra stöðu en
þessar þrjár, og þá sýnir niðurstaðan þá stöðu eins og InExchange skrifaði hana.

Skráning fellur ekki niður þótt þú takir hakið af. Reikningar og kreditreikningar eru sóttir sem skjöl á
innleið og verða að innkaupaskjölum eða færslubókarlínum. Svar við reikningi sem þú sendir er vistað á
bókaða skjalinu þegar afhendingarstaðan er uppfærð. Áður en þú byggir á annarri tegund skjals skaltu sækja
eitt slíkt í prófunarumhverfi InExchange og athuga að það berist eins og þú býst við.

## Vefkrókar InExchange {#inexchange-webhooks}

Með vefkrók kallar InExchange á vefslóð sem þú velur þegar skjal berst fyrirtækinu. Þú þarft hann aðeins ef
annað kerfi hjá þér á að fá að vita það strax. Móttaka virkar án hans.

Veldu **Vefkrókur** í aðgerðaflokknum **InExchange**. Listinn opnast þegar InExchange hefur svarað. Hann sýnir
vefkróka fyrirtækisins fyrir valið umhverfi: vefslóð, atburði og hvort vefslóðin hafi fyrirspurn. Lykilorð og
gildi fyrirspurna eru aldrei sýnd.

- **Skrá vefkrók** biður um **Vefslóð** sem byrjar á `https://` og **Lykilorð** sem er 32 til 100 stafir:
  enskir bókstafir, tölustafir, `-` eða `_`. Þú staðfestir áður en nokkuð er skráð. InExchange skráir sig inn
  á vefslóðina með notandanafninu `bifrost` og þessu lykilorði. Lykilorðið er ekki geymt í Business Central.
- **Til að skipta um lykilorð** skráir þú sömu vefslóð aftur með nýja lykilorðinu. Nýi vefkrókurinn er skráður
  áður en sá gamli er fjarlægður. Ef vefslóðin er með fleiri en einn vefkrók, eða vefkrók fyrir aðra
  atburði, þarf að eyða þeim fyrst.
- **Eyða vefkrók** eyðir völdum vefkrók hjá InExchange eftir að þú staðfestir.

Þú þarft heimildasamstæðuna `BIFROST Full ori`.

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
5. Veldu **Prófa Advania tengingu**, **Prófa InExchange tengingu**, **Prófa Unimaze tengingu** eða
   **Prófa Centara tengingu** og lestu
   niðurstöðuna.
6. Ef þú tekur á móti reikningum velur þú **Uppfæra BII gagnaskiptaskilgreiningar** og fyllir út
   [BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/) og
   [VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/).
7. Sendu prófunarreikning frá upphafi til enda, skiptu síðan umhverfinu í **Raunumhverfi** og sláðu inn
   innskráningarupplýsingarnar fyrir raunumhverfið.
