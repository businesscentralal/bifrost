---
id: index
title: "Bifröst undirverktakar"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Stýrðu undirverktakaforriti Microsoft úr aðstoðarmanni eða samþættingu: undirverktakavinnublað, innkaupapantanir undirverktaka, afhendingarlistar, undirverktakaverð og verk í vinnslu hjá undirverktökum."
---

# Bifröst undirverktakar

Bifröst undirverktakar gerir framleiðsluskipuleggjendum og innkaupafólki kleift að stýra undirverktakaforriti Microsoft í Business Central úr aðstoðarmanni eða samþættingu. Reiknaðu undirverktakavinnublaðið, skoðaðu línur þess, breyttu samþykktum línum í innkaupapantanir undirverktaka, útbúðu afhendingarlista fyrir undirverktakann, beittu undirverktakaverðum aftur og leiðréttu eða opnaðu aftur verk í vinnslu (WIP) hjá undirverktökum. Hvert skref keyrir í gegnum undirverktakavirkni Business Central sjálfs, svo niðurstaðan er sú sama og á stöðluðu síðunum.

Viðbótarforrit ofan á [Bifröst Foundation](/foundation/). Nýr í Bifröst? Byrjaðu á [Hvernig Bifröst virkar](/documentation/how-it-works/).

[Notkunarleiðbeiningarnar](./usage/plan-and-order.md) fara í gegnum sömu vinnu á stöðluðu síðunum: [áætla, panta og útbúa afhendingarlista](./usage/plan-and-order.md), og svo [kostnað og verk í vinnslu](./usage/costs-and-wip.md).

## Hvað þú getur gert {#what-you-can-do}

- **Setja upp undirverktöku.** Vistaðu sniðmát og hóp undirverktakavinnublaðs á framleiðsluuppsetningu og, ef þú vilt, sjálfgildi fyrirtækisins fyrir innkaupapantanir undirverktaka: hvort þær fá upplýsingalínu framleiðslupöntunar, hvaðan innkaupsverð íhluta kemur, flutningstíma íhluta og sjálfgefna staðsetningu íhluta. Í Business Central 29 eða nýrri lýkur þetta einnig aðstoðaðri uppsetningu undirverktaka frá Microsoft. Endurtekið kall með sömu gildum breytir engu.
- **Reikna undirverktakavinnublaðið.** Fylltu einn hóp vinnublaðsins með fyrirhuguðum línum úr aðgerðum útgefinna framleiðslupantana á vinnustöðvum undirverktaka. Hópurinn er tæmdur fyrst.
- **Skoða vinnublaðslínu.** Lestu eina línu vinnublaðsins ásamt vöru hennar, vinnustöð og aðgerð framleiðslupöntunarinnar að baki henni í einu svari. Engu er breytt.
- **Búa til innkaupapantanir undirverktaka.** Framkvæmdu samþykktar línur eins hóps á vinnublaðinu. Business Central býr til innkaupapantanirnar og fjarlægir þær línur; línur sem ekki eru samþykktar verða eftir á vinnublaðinu.
- **Útbúa afhendingarlistann.** Fáðu staðlaðan afhendingarlista undirverktaka fyrir eina innkaupapöntun undirverktaka sem PDF-skrá. Ekkert er sett í skjalasafn, skráð eða talið sem prentað.
- **Beita undirverktakaverðum.** Beittu verðlista undirverktaka aftur á undirverktakaaðgerðir skipulagðrar, fastskipulagðrar eða útgefinnar framleiðslupöntunar án þess að endurnýja alla pöntunina. Þú tilgreinir hve margar aðgerðir þú býst við að breytist; ef fjöldinn stemmir ekki breytist ekkert. Aðgerð án nothæfs verðs heldur fyrri kostnaði.
- **Leiðrétta verk í vinnslu.** Settu nýtt WIP-magn fyrir útgefna framleiðslupöntun eða eina aðgerð hennar. Ein leiðréttingarfærsla er búin til fyrir mismuninn; ef magnið er þegar rétt er ekkert skrifað.
- **Opna aftur verk í vinnslu.** Færðu lokna framleiðslupöntun aftur í útgefna stöðu með stöðubreytingu Business Central sjálfs, sem opnar aftur WIP-færslur undirverktaka á henni. Engar fjárhagsfærslur eru bókaðar.

:::tip[Dæmi um fyrirmæli]
„Sýndu línuna í undirverktakavinnublaðinu fyrir GUIDE-474-PROD, með vöru, vinnustöð og aðgerð. Breyttu engu.“
:::

## Áður en þú byrjar {#before-you-start}

1. Fylgdu [Settu upp](/setup/) til að undirbúa Foundation og tengja aðstoðarmann þinn eða samþættingu.
2. Settu upp undirverktakaforrit Microsoft og Bifröst undirverktaka í Business Central 28.5 eða nýrri, með Bifröst Foundation 28.0.26.0 eða nýrri. Undirverktakaforritið kom fyrst í Business Central 28.5, svo ekki er hægt að setja forritið upp í eldri útgáfum.
3. Biddu kerfisstjóra um heimildirnar sem þú þarft:
   - `BIFROST SC Read ori` les vinnublaðslínur og útbýr afhendingarlista. Hún getur engu breytt.
   - `BIFROST SC Full ori` bætir við uppsetningu undirverktöku, útreikningi og framkvæmd vinnublaðsins, verðbeitingu og leiðréttingu og enduropnun verka í vinnslu.
   - `BIFROST Read ori` og `BIFROST Full ori` í Foundation innihalda þessar samstæður.
   - Hvorug samstæðan veitir aðgang að framleiðslu- og innkaupagögnum Business Central. Þú þarft einnig eigin heimildir í Business Central fyrir þá vinnu, til dæmis undirverktakaheimildasamstæður Microsoft og staðlaðar framleiðslu- og innkaupaheimildir.
4. Settu upp undirverktöku einu sinni fyrir hvert fyrirtæki, svo sniðmát og hópur vinnublaðsins séu þekkt.
5. Prófaðu ferlið fyrst með prófunargögnum og farðu yfir niðurstöðurnar í Business Central.

## Farðu yfir áður en þú breytir gögnum {#review-before-you-change-data}

- **Útreikningur vinnublaðsins skiptir út línum þess.** Hópurinn er tæmdur áður en nýju tillögurnar bætast við. Framkvæmdu eða skráðu fyrst línurnar sem þú þarft.
- **Framkvæmd býr til innkaupapantanir.** Samþykktu aðeins línurnar sem þú vilt panta. Ef engin lína í hópnum er samþykkt er kallinu hafnað og engu breytt.
- **Verð breyta framleiðslukostnaði.** Verðbeiting uppfærir kostnað á aðgerðum framleiðslupöntunarinnar. Allar aðgerðir eru uppfærðar í einni færslu: ef ein mistekst breytist engin. Lokuðum framleiðslupöntunum er hafnað.
- **WIP-leiðréttingar eru skráðar færslur.** Leiðrétting bætir við færslu; hún breytir ekki fyrri færslum. Beiðni sem passar við fleiri en eina WIP-magntölu er hafnað; þrengdu hana að einni aðgerð, staðsetningu eða magni í flutningi.
- **Enduropnun er stöðubreyting Business Central sjálfs.** Athuganir þess við enduropnun lokinnar framleiðslupöntunar gilda, og endurtekið kall mistekst án breytinga.
- **Heimildir vantar.** Kalli er hafnað og ekkert skrifað þegar þig vantar heimildina sem það þarf í Business Central. Þegar vinnublaðslína er lesin og þú getur ekki lesið vöruna, vinnustöðina eða aðgerðina er aðeins þeim hluta sleppt, með viðvörun.

Forritið bætir engum síðum við. Farðu yfir niðurstöðurnar á stöðluðu síðunum, til dæmis **Undirverktakavinnublaði**, **Innkaupapöntunum**, **Útgefnum framleiðslupöntunum**, leið framleiðslupöntunarinnar og WIP-færslum undirverktaka frá Microsoft.

Næst: lestu [notkunarleiðbeiningarnar](./usage/plan-and-order.md), fylgdu [notkunardæmunum](./user-scenarios.md), eða lestu [útgáfuskýringarnar](/subcontracting/release-notes/).
