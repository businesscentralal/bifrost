---
id: user-scenarios
title: "Notkunardæmi undirverktaka"
sidebar_label: "Notkunardæmi"
sidebar_position: 5
description: "Settu upp undirverktöku, reiknaðu og framkvæmdu vinnublaðið, sendu afhendingarlistann, beittu undirverktakaverðum og leiðréttu eða opnaðu aftur verk í vinnslu."
---

# Notkunardæmi undirverktaka

Þessi dæmi hjálpa framleiðsluskipuleggjanda, innkaupafulltrúa eða kerfisstjóra framleiðslu að stýra undirverktöku með aðstoðarmanni eða samþættingu og yfirfara niðurstöðuna í Business Central. Ljúktu fyrst við [forsendurnar](./index.md#before-you-start). Dæmin nota sýnigögn; aðstoðarmaðurinn les tiltækar aðgerðir úr uppsettu umhverfi þínu.

## Settu upp undirverktöku fyrir fyrirtæki {#configure-subcontracting-for-a-company}

1. Biddu um að sniðmát undirverktakavinnublaðs **SUBCONTR** og hópur þess **DEFAULT** séu vistuð á framleiðsluuppsetningu. Þú þarft `BIFROST SC Full ori` og heimild til að breyta framleiðsluuppsetningu.
2. Bættu við sjálfgildum fyrirtækisins ef þú vilt: upplýsingalínu framleiðslupöntunar á innkaupapöntunum undirverktaka, innkaupsverði íhluta (**Standard** eða **Prod. Order Component**), flutningstíma íhluta, til dæmis **2D**, og sjálfgefinni staðsetningu íhluta (**Purchase**, **Company** eða **Manufacturing**).
3. Opnaðu **Framleiðsluuppsetningu** og athugaðu gildin.

**Niðurstaða:** sniðmát, hópur og sjálfgildi eru vistuð. Í Business Central 29 eða nýrri er aðstoðuð uppsetning undirverktaka frá Microsoft merkt lokin. Í Business Central 28.5, sem hefur enga slíka aðstoðaða uppsetningu, eru aðeins gildin vistuð og þú færð viðvörun um það.

## Skipuleggðu og pantaðu aðgerðir hjá undirverktökum {#plan-and-order-subcontracted-operations}

1. Biddu um að undirverktakavinnublaðið sé reiknað fyrir sniðmátið **SUBCONTR** og hópinn **DEFAULT**. Hópurinn er tæmdur og fylltur með tillögum úr aðgerðum útgefinna framleiðslupantana á vinnustöðvum undirverktaka.
2. Biddu um upplýsingar um vinnublaðslínu: vöru hennar, vinnustöð og aðgerð framleiðslupöntunarinnar að baki henni.
3. Samþykktu línurnar sem þú vilt panta á síðunni **Undirverktakavinnublað**.
4. Biddu um að hópurinn sé framkvæmdur.
5. Opnaðu **Innkaupapantanir** og athugaðu nýju innkaupapantanir undirverktaka.

**Niðurstaða:** ein eða fleiri innkaupapantanir undirverktaka eru búnar til úr samþykktu línunum og þær línur eru fjarlægðar af vinnublaðinu. Línur sem ekki voru samþykktar verða eftir. Ef engin lína í hópnum er samþykkt er kallinu hafnað og engu breytt.

## Sendu undirverktakanum afhendingarlistann {#send-the-dispatch-list-to-the-subcontractor}

1. Biddu um afhendingarlista innkaupapöntunar undirverktaka **106001**. Þú þarft `BIFROST SC Read ori` eða `BIFROST SC Full ori` og heimild til að lesa innkaupapantanir.
2. Opnaðu PDF-skrána sem þú færð og sendu hana undirverktakanum.

**Niðurstaða:** staðlaður afhendingarlisti undirverktaka sem PDF-skrá. Ekkert er sett í skjalasafn eða skráð, og prentfjöldi innkaupapöntunarinnar breytist ekki. Innkaupapöntun án undirverktakalína tengdra framleiðslupöntun er hafnað.

## Uppfærðu kostnað undirverktöku eftir verðbreytingu {#update-subcontracting-costs-after-a-price-change}

1. Uppfærðu verðlista undirverktaka í Business Central.
2. Biddu um að undirverktakaverðum sé beitt á útgefnu framleiðslupöntunina **101001**, aðgerð **30**, og tilgreindu að þú búist við að ein aðgerð breytist.
3. Farðu yfir svarið: fyrir hverja aðgerð, hvort verð fannst, innkaupsverð og kostnaðarverð. Aðgerð án nothæfs verðs heldur kostnaði sínum.
4. Opnaðu leið framleiðslupöntunarinnar og athugaðu kostnaðinn.

**Niðurstaða:** kostnaður valinna aðgerða fylgir gildandi undirverktakaverðum. Ef fjöldi valinna aðgerða er annar en þú tilgreindir, eða einhver aðgerð mistekst, breytist ekkert.

## Leiðréttu WIP-magn hjá undirverktaka {#correct-the-wip-quantity-at-a-subcontractor}

1. Biddu um að WIP-magn undirverktaka á útgefnu framleiðslupöntuninni **101001**, aðgerð **30**, verði sett á **8**.
2. Ef beiðnin passar við fleiri en eina WIP-magntölu skaltu þrengja hana eftir línu framleiðslupöntunar, staðsetningu eða magni í flutningi.
3. Athugaðu WIP-færslur undirverktaka í Business Central.

**Niðurstaða:** ein jákvæð eða neikvæð leiðréttingarfærsla færir WIP-magnið í **8**. Ef magnið er þegar **8** er ekkert skrifað.

## Opnaðu aftur verk í vinnslu á lokinni framleiðslupöntun {#reopen-the-wip-of-a-finished-production-order}

1. Biddu um að lokin framleiðslupöntun **101001** sé opnuð aftur. Þú þarft `BIFROST SC Full ori` og staðlaðar framleiðsluheimildir.
2. Opnaðu **Útgefnar framleiðslupantanir** og athugaðu pöntunina og WIP-færslur undirverktaka á henni.

**Niðurstaða:** pöntunin er aftur útgefin með stöðubreytingu Business Central sjálfs og WIP-færslur undirverktaka á henni eru opnaðar aftur. Engar fjárhagsfærslur eru bókaðar. Athuganir Business Central við enduropnun lokinnar pöntunar gilda, og endurtekið kall mistekst án breytinga.

Fyrir sömu vinnu á stöðluðu síðunum, með myndum, lestu [notkunarleiðbeiningarnar](./usage/plan-and-order.md).

Sjá [útgáfuskýringarnar](/subcontracting/release-notes/) um breytingar í forritinu.
