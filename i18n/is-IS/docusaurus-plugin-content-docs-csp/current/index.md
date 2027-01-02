---
id: index
title: "Bifröst CSP"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Stoðþjónusta og CSP-vinna í Business Central úr aðstoðarmanni eða samþættingu: lestu notendur, heimildir og umhverfið beint og undirbúðu breytingar sem einstaklingur fer yfir og framkvæmir í Business Central."
---

# Bifröst CSP

Bifröst CSP er fyrir starfsfólk stoðþjónustu, CSP-samstarfsaðila Microsoft (Cloud Solution Provider) og kerfisstjóra hjá viðskiptavininum. Aðstoðarmaður eða samþætting getur lesið notendur, heimildir og stöðu Business Central umhverfis og undirbúið breytingar á notendum og heimildum. Undirbúin breyting gerir ekkert fyrr en einstaklingur opnar hana í Business Central, fer yfir hana og velur **Framkvæma**.

Viðbótarforrit ofan á [Bifröst Foundation](/foundation/). Nýr í Bifröst? Byrjaðu á [Hvernig Bifröst virkar](/documentation/how-it-works/).

## Hvernig aðgangur virkar {#how-access-works}

Forritið fylgir fjórum reglum:

1. **Aðeins stoðþjónustu- og CSP-notendur geta notað það.** Aðrir sjá ekki aðgerðir þess og beinu kalli er hafnað.
2. **Lestur er beinn.** Lestur skilar gögnum strax og breytir engu.
3. **Hver breyting er sett í bið.** Aðstoðarmaðurinn eða samþættingin undirbýr breytingarbeiðni og fær tengil. Engu öðru er breytt.
4. **Einstaklingur framkvæmir breytinguna í Business Central.** Breytingin er framkvæmd í hans eigin lotu, með hans eigin heimildum. Business Central hafnar því sem hann má ekki gera.

### Hver getur notað forritið {#who-can-use-the-app}

Notandi er stoðþjónustu- eða CSP-notandi þegar hann hefur eitt af þessu:

- heimildasamstæðuna `BIFROST CSP ori`, sem les, undirbýr og framkvæmir breytingarbeiðnir;
- heimildasamstæðuna `BIFROST CSPFull ori`, sem inniheldur `BIFROST CSP ori` og lesheimildasamstæðuna;
- heimildasamstæðuna `SUPER` fyrir öll fyrirtæki (fyrirtækjareiturinn auður). `SUPER` sem er bundið við eitt fyrirtæki, og `SUPER (DATA)`, telja ekki.

`BIFROST CSPRead ori` opnar listann **CSP breytingarbeiðnir** til lestrar. Ein og sér gerir hún notanda ekki að stoðþjónustu- eða CSP-notanda.

`BIFROST CSPRec ori` er fyrir notanda sem tekur upp hvaða heimildir eigið verkefni þarf. Ein og sér gerir hún notanda ekki heldur að stoðþjónustu- eða CSP-notanda. Sjá [Taktu upp hvaða heimildir verkefni þarf](./usage/permission-recording.md#record-what-permissions-a-task-needs).

`BIFROST Read ori` og `BIFROST Full ori` í Foundation innihalda ekki þessar heimildasamstæður. Kerfisstjóri úthlutar þeim beint, til þeirra sem þurfa þær.

### Hvað lestur getur gert {#what-a-read-can-do}

Lestur skilar gögnum og skrifar ekkert. Hann keyrir með heimildum þess sem kallar, svo Business Central ræður hvað hann má sjá. Til dæmis þarf kerfisstjóraheimildir Business Central fyrir notendur til að lesa heimildir annars notanda.

- **Notendur og heimildir:** virkar heimildir notanda í fyrirtæki, fyrir alla hluti eða einn hlut. Fyrir einn hlut sérðu líka hvaðan hver heimild kemur: úr heimildasamstæðu, öryggishópi, innbyggðri heimild eða leyfi notandans.
- **Umhverfi:** útgáfa Business Central og hýsing, uppsettar viðbætur og hvaða viðbætur þær eru háðar, fyrirtæki, eiginleikar og staða gagnauppfærslu, varðveislureglur og áskriftarleiðir með fjölda úthlutaðra notenda.
- **Bilanagreining:** virkar lotur, núverandi gagnagrunnslæsingar og tillögur Business Central um vantandi vísa. Engin lota er stöðvuð, engri læsingu er sleppt og enginn vísir er stofnaður. SQL-fyrirspurnir og gildi læstra gagna eru ekki sýnd.
- **Breytingarbeiðnir:** staða undirbúinnar breytingarbeiðni.
- **Notkunarmörk:** mánaðarlegur skilaboðakvóti fyrirtækis, kvótinn sem nýr Bifröst-notandi fær, og gjaldskyldur fjöldi skilaboða í þessum mánuði. Þegar notandi er nefndur skilar lesturinn líka kvóta og fjölda þess notanda. 0 þýðir ótakmarkað. Sjá [Setja og lesa notkunarmörk](usage/usage-limits.md).

Sum gildi eru ekki aðgengileg forriti í Business Central á netinu, til dæmis töflustærðir. Í svarinu kemur þá fram hvað ekki var hægt að lesa.

### Hvað breytingarbeiðni getur gert {#what-a-change-request-can-do}

Aðstoðarmaður eða samþætting getur undirbúið þessar breytingar:

- **Heimildasamstæður:** bæta heimildasamstæðu við notanda eða fjarlægja hana, fyrir öll fyrirtæki eða eitt fyrirtæki.
- **Staða notanda:** gera notanda virkan eða óvirkan.
- **Stillingar notanda:** fullt nafn, netfang tengiliðar, tungumál, svæði, tímabelti, notandasnið og fyrirtæki.
- **Afrita frá fyrirmyndarnotanda:** gefa notanda þær heimildasamstæður og stillingar sem fyrirmyndarnotandinn hefur og notandann vantar.
- **Magnbreyting:** nokkrar þessara breytinga fyrir einn eða fleiri notendur í einni beiðni.
- **Notkunarmörk:** mánaðarlegur kvóti fyrirtækis, upphafskvóti notanda, eða mánaðarlegur kvóti eins notanda. 0 þýðir ótakmarkað. Neikvæðu gildi er hafnað. Viðskiptavinurinn getur enn breytt sömu reitum á núverandi uppsetningarsíðum.

Aðild að öryggishópum er stýrt í Microsoft Entra ID og er ekki hluti af forritinu.

## Farðu yfir og framkvæmdu breytingu {#review-and-apply-a-change}

1. Aðstoðarmaðurinn eða samþættingin undirbýr breytinguna og gefur þér tengil á síðuna **CSP breytingarstaðfesting**.

   :::tip[Dæmi um fyrirmæli]

   „Undirbúðu beiðni um að veita GUIDE-USER-A hlutverkið GUIDE-SALES í þessu fyrirtæki. Ég yfirfer hana í Business Central.“

   :::

2. Opnaðu tengilinn í Business Central. Þú finnur beiðnina líka í listanum **CSP breytingarbeiðnir** undir **Bíða ákvörðunar**.
3. Lestu breytinguna. Veldu **Sannreyna** til að prófa hana og sjá hvert gildi fyrir og eftir, án þess að nokkru sé breytt.
4. Veldu **Framkvæma** til að gera breytinguna, eða **Hafna** til að hafna henni. Sá sem undirbjó beiðnina getur valið **Afturkalla beiðni** á meðan hún er opin.

Það sem verndar breytinguna:

- **Hún rennur út.** Beiðni má framkvæma í 60 mínútur eftir að hún er undirbúin. Eftir það þarf að undirbúa hana aftur.
- **Hún er notuð einu sinni.** Beiðni sem er framkvæmd, hafnað, afturkölluð eða útrunnin er ekki hægt að framkvæma aftur.
- **Hún verður að vera enn í gildi.** Ef notandinn eða heimildirnar breyttust eftir að beiðnin var undirbúin fær hún stöðuna Mistókst við **Framkvæma**. Undirbúðu hana aftur.
- **Þínar eigin heimildir gilda.** Til að framkvæma þarftu `BIFROST CSP ori`, `BIFROST CSPFull ori` eða `SUPER`, og heimild Business Central sjálfs fyrir breytingunni, til dæmis til að stýra notendum og heimildum.
- **Tveir einstaklingar þegar það skiptir máli.** Beiðni getur krafist þess að annar en sá sem bað um hana framkvæmi hana. Þetta er stillt sjálfkrafa þegar afritun frá fyrirmyndarnotanda myndi veita `SUPER` eða `SECURITY`, og sá sem biður um breytingu á heimildasamstæðu getur krafist þess. Viðbót á `SUPER` eða `SECURITY` sýnir alltaf viðvörun.
- **Varnir.** Síðasti virki notandinn með `SUPER` getur ekki misst `SUPER` eða orðið óvirkur. Ef þú gerir þinn eigin aðgang óvirkan þarf að staðfesta það sérstaklega þegar breytingin er undirbúin.
- **Magnbreytingar.** Skrefi sem er ekki lengur gilt þegar beiðnin er framkvæmd er sleppt og það skráð sem mistókst. Hin skrefin eru framkvæmd og niðurstaðan sýnir hve mörg skref voru framkvæmd.

Hver atburður er skráður í **CSP breytingarskrá**: stofnuð, sannreynd, framkvæmd, hafnað, afturkölluð, útrunnin, mistókst og synjað. Hver lína sýnir hver gerði hvað, hvenær og aðgangsleiðina: hvort einstaklingurinn komst inn með CSP-heimildasamstæðu eða með `SUPER`. Ekki er hægt að breyta eða eyða línum í breytingarskránni úr forritinu.

## Notkunarleiðbeiningar {#usage-guide}

- [Farðu yfir og staðfestu breytingarbeiðni](usage/review-change-requests.md): opnaðu, sannreyndu, framkvæmdu eða hafnaðu undirbúinni breytingu og fylgstu með opnum beiðnum.
- [Stofnaðu notendur með hlutverkasniðmátum](usage/role-templates.md): geymdu heimildasamstæður hlutverks á einum stað og gefðu nýjum notendum hlutverkið.
- [Taktu upp heimildir og veittu hækkaðan aðgang](usage/permission-recording.md): finndu út hvers vegna notandi getur ekki opnað síðu, taktu upp verkefni og veittu tímabundinn aðgang.

## Það sem forritið gerir ekki {#what-the-app-does-not-do}

- Aðstoðarmaður eða samþætting getur ekki framkvæmt breytingu. Það getur aðeins einstaklingur á síðunni í Business Central.
- Það fer ekki út fyrir heimildir þess sem framkvæmir breytinguna.
- Það stýrir ekki umhverfum í stjórnborði Business Central, til dæmis afritun, endurheimt eða endurnefningu umhverfa, tímasetningu uppfærslna eða uppsetningu forrita.
- Það samþykkir ekki eða breytir almennum viðskiptagögnum, bókunum eða yfirlitum.
- Það stöðvar ekki lotur, sleppir ekki læsingum og stofnar ekki vísa.

## Áður en þú byrjar {#before-you-start}

1. Fylgdu [Settu upp](/setup/) til að undirbúa Foundation og tengja aðstoðarmann þinn eða samþættingu.
2. Settu upp Bifröst CSP á Business Central 28.0 eða nýrra með Bifröst Foundation 28.0.26.0 eða nýrra.
3. Úthlutaðu `BIFROST CSP ori` eða `BIFROST CSPFull ori` til stoðþjónustu- og CSP-notenda sem undirbúa og framkvæma breytingar, og `BIFROST CSPRead ori` til þeirra sem fylgjast aðeins með beiðnunum. Notendur með `SUPER` fyrir öll fyrirtæki þurfa ekkert viðbótarsett. Úthlutaðu `BIFROST CSPRec ori` til notanda sem á að taka upp verkefni.
4. Ákveðið hver framkvæmir breytingar hjá viðskiptavininum og gangið úr skugga um að hann hafi heimild Business Central sjálfs til að stýra notendum og heimildum.
5. Prófaðu breytingu á prófunarnotanda fyrst og skoðaðu niðurstöðuna og línurnar í breytingarskránni í Business Central.

Næst: fylgdu [notkunardæmunum](./user-scenarios.md), eða lestu [útgáfuskýringarnar](/csp/release-notes/).
