---
id: bifrost-setup
title: "Uppsetning Bifröst"
---

Síðan **Uppsetning Bifröst** er miðlæg uppsetningarsíða Bifröst. Hér velur þú útfærsluna að baki hverjum viðskiptaþætti, stillir sjálfgefið tungumál og mánaðarlegan skilaboðakvóta, sérð um leyndarmál og leyfi og hefur [uppsetningarham](#setup-mode).

Staða, tengiupplýsingar og vöktun eru á síðunni [**Bifröst**](/help/foundation/bifrost/). Þegar þú opnar Uppsetningu Bifröst í fyrsta sinn sýnir Business Central tilkynningu með þeim texta, einu sinni fyrir þig. **Opna Bifröst** opnar síðuna Bifröst. **Ekki sýna aftur** slekkur á tilkynningunni og það gerir það líka að opna síðuna Bifröst. Kveiktu aftur á tilkynningunni í **Mínum tilkynningum** ef þú vilt sjá hana einu sinni enn. Þegar tilkynningin um HTTP-biðlarabeiðnir er einnig sýnd kemur hún fyrst og þessi bíður þar til þú opnar Uppsetningu Bifröst næst.

::what-you-need{app="foundation"}

## Tilkynningar {#notifications}

Allar uppsetningartilkynningar Bifröst-fjölskyldunnar birtast hér og aldrei á síðu annars forrits. Eftir aðstæðum sérðu:

| Tilkynning | Aðgerð |
| --- | --- |
| _HTTP-biðlarabeiðnir eru ekki virkar fyrir: &lt;forrit&gt;_ | **Hefja uppsetningarleiðsögn** opnar [uppsetningarleiðsögnina](/help/foundation/bifrost-setup-wizard/) á HTTP-skrefinu. |
| _Staða, tengiupplýsingar og vöktun eru nú á síðunni Bifröst._ | **Opna Bifröst** opnar síðuna Bifröst. **Ekki sýna aftur** slekkur á tilkynningunni fyrir þig. |
| _Notendaleyfissamningur Bifröst hefur ekki verið samþykktur fyrir þetta fyrirtæki_ | **Hefja uppsetningarleiðsögn**. Þar til samningurinn hefur verið samþykktur er öllum köllum fyrirtækisins hafnað. |
| _Skilaboðakvóti Bifröst er að klárast_ | Birtist þegar færri en 200 skilaboð eru eftir í potti prufuleyfis. |
| _Villuleitarstilling beiðna er VIRK_ | Áminning um að slökkva á **Villuleitarstilling beiðna** að villuleit lokinni. |

Engin tilkynning er um vantandi auðkenni: auðkenni sem hefur ekki verið skráð gerir óvirkar þær skilaboðategundir sem þurfa á því að halda. Skráðu auðkenni á **Uppsetning › Leyndarmál**; uppsetningarleiðsögnin biður ekki um þau.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Tegund hámarksskuldar viðskiptamanns** | Útfærslan sem notuð er þegar Bifröst les lánamark viðskiptavinar. Sjálfgefna útfærslan notar staðlaðan lánamarksútreikning Business Central. |
| **Vikmörk hámarksskuldar %** | Prósenta (0–100) sem bætist ofan á lánamark viðskiptavinar. Með 10 % og lánamarki upp á 10.000 SGM getur viðskiptavinurinn notað allt að 11.000 SGM áður en hann er merktur. |
| **Tegund yfirlits viðskiptamanns** | Útfærslan sem notuð er þegar Bifröst býr til yfirlit viðskiptavinar sem PDF-skrá. |
| **Tegund verðútreiknings vöru** | Útfærslan sem notuð er þegar Bifröst reiknar söluverð vöru. Sjálfgefna útfærslan les virkar línur söluverðlista, þar á meðal verðlista fyrir tiltekinn viðskiptavin og alla viðskiptavini, með VSK. |
| **Sjálfgefinn tungumálakóði** | Tungumálið sem notað er fyrir skilaboð sem senda ekki `lcid`. Ef reiturinn er auður er tungumál fyrirtækisupplýsinga notað og síðan enska (1033). |
| **Breytingaskrárvernd** | Hvaða reitum Bifröst má breyta, byggt á því hvort breytingaskráin nær yfir þá. **Lokað** (sjálfgefið) - aðeins reitir sem breytingaskráin skráir, reitir með [undanþágu](/help/foundation/changelog-guard-exceptions/) og reitir sem notandi hefur **Framhjá**-línu fyrir í [reitaaðgangi](/help/foundation/bifrost-field-accesses/). **Með þvingunarheimild** - eins og Lokað, og kallari með heimildasamstæðuna `BIFROST Force ori` getur þvingað breytinguna. **Opið** - engin athugun. Í öllum stillingum má þvinguð breyting notanda með `BIFROST Force ori` breyta [grunnstillingarreitum fyrirtækisins](/documentation/end-customers/data-access/#company-configuration-fields) (bókunardagsetningum, reikningstímabilum, númeraröðum, VSK-númeri og kennitölu fyrirtækisins) meðan fyrirtæki er sett upp. |
| **Tegund heitis fyrirtækis í útflutningi** | Hvaða heiti fyrirtækis CSV-útflutningur færslna eða eyddra færslna skrifar í dálkinn `$Company`: **Heiti fyrirtækis** (sjálfgefið, stöðugt) eða **Birtingarheiti fyrirtækis** (notar Heiti fyrirtækis ef birtingarheitið er autt). |
| **Sjálfgefin sviðsmynd tölvupósts** | Sviðsmynd tölvupósts sem ræður hvaða sendingarreikningur er valinn þegar beiðni tilgreinir engan. |
| **Villuleitarstilling beiðna** | Vistar óhulið innihald beiðna og svara í heild sinni í [Annál beiðna](/help/foundation/bifrost-request-log/). Notaðu aðeins við villuleit. Krefst heimildasamstæðunnar `BIFROST ReqLgAdm ori`. |
| **Virða næmi gagna** | Undir *Sýna meira*. Hvort reitirnir sem eru flokkaðir á [Næmi reita Bifröst](/help/foundation/bifrost-field-accesses/#field-sensitivities) eru faldir fyrir öllum notendum: **Slökkt** (sjálfgefið) felur ekkert, **Viðkvæmt** felur viðkvæmu reitina, **Viðkvæmt + Persónulegt** felur hvora tveggja. **Engin**-lína í reitaaðgangi opnar falinn reit fyrir einn notanda. |
| **Krefjast staðfestingar fyrir óafturkræf skilaboð** | Undir *Sýna meira*. Kveikt (sjálfgefið): beiðni sem ekki er hægt að afturkalla verður að tilgreina hve mörgum færslum hún á von á að breyta. Tilgreindur fjöldi er alltaf athugaður og ef hann stemmir ekki er ekkert keyrt. Kerfisstjóri getur slökkt á kröfunni fyrir fyrirtækið. |
| **Mánaðarlegur skilaboðakvóti fyrirtækis** | Hámarksfjöldi gjaldskyldra skilaboða sem fyrirtækið má nota í almanaksmánuði, á hvorri leyfistegundinni sem er. `0` þýðir engin takmörk. Gildir ekki í sandkassa. Þegar kvótanum er náð er köllum hafnað til næsta mánaðar. Í áskrift telur hann ekki forritsskráningarskilaboð. Talið út frá Bifröst-skilaboðum mánaðarins, svo geymdu Bifröst-skilaboð í minnst 31 dag í varðveislustefnunni. Sjá [Hvernig mánaðarlegu kvótarnir eru taldir](/licensing/license-types/#how-monthly-quotas-are-counted). Aðeins notendur með BIFROST Full ori eða SUPER geta breytt Mánaðarlegum skilaboðakvóta fyrirtækis á uppsetningarspjaldi Bifröst. Leyfisstjóri án þessara uppsetningarheimilda getur skoðað kvótann en ekki breytt honum, heldur ekki í breytingaham. Tilraun til að þvinga vistun er hafnað og vistaður kvóti helst óbreyttur. |
| **Upphafskvóti skilaboða notanda** | Undir *Sýna meira*. Mánaðarlegi skilaboðakvótinn sem hver ný notandauppsetning Bifröst fær. `0` þýðir engin takmörk. Breyting á gildinu breytir ekki núverandi notendum. |

Flipinn **Umhverfi** (aðeins í skýinu) sýnir **Heiti umhverfis**, **Kenni fyrirtækis**, **Entra leigjandakenni**, **Vefslóð verkefna-API** og **Vefslóð biðraðar-API** þessa fyrirtækis ásamt **Tengingartexta**, texta sem þú getur límt inn í gervigreindaraðstoðarmann til að tengja hann við þetta umhverfi.

Undir **Tiltækar skilaboðategundir** er bent á aðgerðina **Skilaboðagerðir**, sem opnar [Bifröst-skilaboðagerðir](/help/foundation/bifrost-message-types/). Þar sérðu hvað er virkt fyrir þig og hvers vegna. [Leyfisspjaldið](/help/foundation/license-fact-box/) birtist leyfisstjórum.

## Leyfisupplýsingar eftir uppsetningu {#licensing-display-by-installation}

DEV-viðbót í SaaS-sandkassa í Business Central, og staðbundin uppsetning, sýna stöðu leyfis,
staðfestingu og frest, notendur Bifröst og síðustu villu leyfisathugunar í
[upplýsingareitnum Leyfi](/help/foundation/license-fact-box/). Tætigildi leigjandakennis og
notkunartölur eru faldar og aðgerðirnar **Tengingastaða** og **Leyfisnotkun** undir Leyfi eru faldar.
**Samstilla** er áfram tiltæk og uppfærir leyfið.

Foundation sem er sett upp úr AppSource í Business Central í skýinu sýnir áfram tætigildi leigjandakennis,
mánaðarlega notkun og samstillingarstöðu, **Tengingastöðu** og **Leyfisnotkun**. Leyfisstöðureitirnir
eru faldir. **Tegund leyfis** og notendaleyfissamningurinn birtast í báðum tilvikum. DEV-viðbót sem er
birt í raunumhverfi í skýinu notar þessa AppSource-birtingu.

## Aðgerðir {#actions}

| Flokkur | Aðgerð | Lýsing |
| --- | --- | --- |
| Skilaboð | **Skilaboðagerðir** | Opnar [Bifröst-skilaboðagerðir](/help/foundation/bifrost-message-types/), með upplýsingaspjöldunum Tiltækileiki og Hópar. |
| | **Bifröst skilaboð** | Skilaboðin í biðröðinni. |
| | **Annáll beiðna** | Útleiðar HTTP-beiðnir þínar - sjá [Annáll beiðna Bifröst](/help/foundation/bifrost-request-log/). |
| | **Uppruni seta** | Samþykktur uppruni seta og uppruni sem bíður, fyrir alla notendur. Aðeins samþykktarstjóri getur opnað listann. Sjá [Uppruni seta](/help/foundation/session-source-approval/#session-sources). |
| | **Eyðingaskrá** / **Uppsetning eyðingaskráningar** | Endurskoðunarskrá yfir eyddar færslur og uppsetning hennar. |
| Uppsetning | **Uppsetning notenda** | Uppsetning fyrir hvern notanda: tengdar færslur, hópur, kerfisleiðbeiningar, mánaðarlegur skilaboðakvóti - sjá [Uppsetning notenda](/help/foundation/bifrost-user-setup-list/). |
| | **Kallarar** | Opnar listann **Bifrastarkallarar** fyrir þetta fyrirtæki: hvaða gervigreindarforrit (kallarar) mega fá samþykkt uppruna setu hér. Listinn birtist ekki í Leit; opnaðu hann með þessari aðgerð. Sjá [Bifrastarkallarar](/help/foundation/session-source-approval/#bifrost-callers). |
| | **Hópar** | Sameiginlegur reitaaðgangur, kerfisleiðbeiningar og óvirkar skilaboðategundir fyrir notendur og forrit. Krefst heimildar til að breyta hópum. |
| | **Reitaaðgangur** | Opnar [yfirlit reitaaðgangs](/help/foundation/bifrost-field-accesses/): les- og skriflínur allra notenda og forrita. |
| | **Næmi reita** | Flokkun fyrirtækisins á reitum sem viðkvæmum eða persónulegum - sjá [Næmi reita Bifröst](/help/foundation/bifrost-field-accesses/#field-sensitivities). |
| | **Undanþágur breytingaskrárverndar**, **Uppsetning breytingaskrár**, **Varðveislureglur** | Undanþágur frá breytingaskrárvernd, hvaða reiti breytingaskráin nær yfir og sjálfvirk hreinsun. Geymdu Bifröst-skilaboð í minnst 31 dag ef þú notar mánaðarlegu kvótana. |
| | **Virkja ráðlagðar varðveislureglur** | Býr til og virkjar ráðlagðar varðveislureglur annálstaflna Bifröst í einu skrefi, eftir að þú staðfestir. Virkri reglu sem fyrir er er ekki breytt; óvirk regla sem hefur tímabil eða línur er virkjuð og tímabil hennar helst óbreytt. Krefst heimildasamstæðunnar Retention Pol. Admin eða SUPER. Tímabilin eru talin upp undir [Varðveislureglur](/help/foundation/bifrost-setup-wizard/#retention-policies). |
| | **Fjarlægja skráningar varðveislureglna** | Keyrðu hana í hverju fyrirtæki áður en þú fjarlægir Bifröst. Hún eyðir varðveislureglum annálstaflna Bifröst; engum Bifröst-gögnum er eytt. Krefst heimildasamstæðunnar Retention Pol. Admin eða SUPER. |
| | **Leyndarmál** | Leyndarmálin sem öll uppsett Bifröst-forrit þurfa - sjá [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/). |
| Leyfi | **Uppsetningarleiðsögn** | Opnar [uppsetningarleiðsögnina](/help/foundation/bifrost-setup-wizard/). |
| | **Samstilla** | Tilkynnir óskráða notkun til leyfisþjónustunnar og uppfærir stöðu leyfisins. Daglega bakgrunnsverkið tilkynnir aðeins notkun. |
| | **Afturkalla samþykki notendaleyfissamnings** | Dregur samþykki leyfissamningsins til baka fyrir þetta fyrirtæki; köllum er hafnað þar til leiðsögnin hefur verið keyrð aftur. |
| | **Tengingastaða** | Birtist fyrir uppsetningu úr AppSource í Business Central í skýinu, þar á meðal DEV-viðbót í raunumhverfi í skýinu. Falin fyrir staðbundna uppsetningu og fyrir DEV-viðbót í SaaS-sandkassa. Sýnir umhverfið, hvort hægt sé að lesa tengingarleyndarmálin og hver þeirra eru til staðar. |
| | **Leyfisnotkun** | Birtist og er falin í sömu tilvikum og **Tengingastaða**. Notkunarfærslur leigjandans - sjá [Notkunarfærslur Bifröst](/help/foundation/license-usage/). |
| Aðgerðir | **Hefja uppsetningarham…** | Opnar leiðsögnina **Uppsetningarhamur** - sjá [Uppsetningarhamur](#setup-mode). Aðeins fyrir kerfisstjóra Bifröst. |
| Tengingar | **Anthropic Claude**, **Microsoft Copilot**, **OpenAI ChatGPT** | Opna Bifröst-tenginguna í verslun hvers aðstoðarmanns. |
| Minni | **Minni**, **Notandaminni** | Minnisfærslur fyrir fyrirtækið og fyrir notandann. |
| | **Þýðingar Bifröst**, **Samþætting Bifröst** | Þýðingar og samþættingarskráin. |
| Forrit | **Finna forrit** | Opnar listann Bifröst-forrit í Business Central, sem sýnir öll forrit sem byggja á Bifröst, hver þeirra eru uppsett, hvort nýrri útgáfa sé á AppSource og tengla á AppSource, skjölun og útgáfuupplýsingar; sjá [Bifröst-forrit](/help/foundation/bifrost-apps/). Sum uppsett Bifröst-forrit bæta eigin uppsetningaraðgerð við þennan flokk. Hvert forrit með uppsetningarsíðu bætir aðgerð við undir **Uppsetning** á [síðunni **Bifröst**](/help/foundation/bifrost/). |

## Uppsetningarhamur {#setup-mode}

Uppsetningarhamur er tímabundinn gluggi fyrir þetta fyrirtæki. Seta sem er samþykkt á tímabilinu má breyta
uppsetningartöflunum sem leiðsögnin telur upp. Allur listinn, það sem er áfram lokað og hvernig setan er
samþykkt er í [uppsetningarham](/foundation/setup-mode/). Glugginn samþykkir ekki setu af sjálfu sér og eldra
samþykki veitir ekki uppsetningarskrif.

Uppsetningarhamur slakar aldrei á öðru. Heimildasamstæður, bókunarathuganir, samþykki uppruna setu,
notendaleyfissamningurinn, leyfis- og kvótaathuganir, lesthömlur, næmi gagna og þínar eigin línur í
reitaaðgangi gilda áfram. Uppsetning Bifröst, notandauppsetning Bifröst, leyndarmál, notendur og heimildir
eru áfram varin. Meðan uppsetningarhamur er virkur þarf hver kallari samþykktan uppruna setu, og öll skrif
eru skráð. Innkomnir vefkrókar eru [undantekning](/foundation/session-approval/#setup-mode): þeir þurfa ekki samþykki vegna
uppsetningarhams.

Aðeins kerfisstjóri Bifröst (`BIFROST Full ori` eða SUPER) getur hafið eða lokið uppsetningarham. Veldu
**Hefja uppsetningarham…**. Leiðsögnin hefur tvö skref og engan sérstakan staðfestingarglugga:

| Skref | Það sem þú gerir |
| --- | --- |
| **1. Uppsetningaraðgangur** | Lestu hvað glugginn opnar og hvaða öryggisathuganir gilda áfram. Veldu **Áfram**. |
| **2. Fyrirtæki og tímalengd** | Stilltu **Tímalengd**: sjálfgefið 2 klukkustundir, meira en núll og mest 8 klukkustundir. Veldu **Ljúka** til að hefja gluggann fyrir þetta fyrirtæki. Leiðsögnin biður ekki um uppruna setu. |

**Ljúka** lokar leiðsögninni. Samþykktu hverja setu á [Samþykkja uppruna setu](/help/foundation/session-source-approval/) meðan glugginn er virkur. Opnaðu leiðsögnina aftur til að sjá **Virkur til** og **Tími eftir**. **Ljúka uppsetningarham** (á skrefi 2) lýkur glugganum strax. Annars lýkur honum af sjálfu sér á þeim tíma. Að hefja eða ljúka honum breytir ekki vistaðri samþykkisreglu notanda.

## Kallarar {#callers}

**Kallarar** opnar listann **Bifrastarkallarar** fyrir núverandi fyrirtæki. Aðeins samþykkt uppruna setu notar listann. Eftir uppsetningu eða uppfærslu eru þessi þekktu forrit bætt við einu sinni sem leyfð. Færslur sem eru þegar til staðar eru látnar í friði, svo kallari sem þú hefur slökkt á helst slökktur:

| Kóði | Lýsing |
| --- | --- |
| CLAUDE | Claude (claude.ai vefur, tölvuforrit og farsími) |
| CHATGPT | ChatGPT |
| M365COPILOT | Microsoft 365 Copilot / Teams |
| COPILOTSTUDIO | Copilot Studio (Power Platform tengill) |
| GROK | Grok |
| MISTRAL | Mistral |
| LOCAL | Staðbundinn biðlari (Claude Code, VS Code, Cursor, MCP Inspector) |

Óþekktur kallari er bættur sjálfkrafa við sem ekki leyfður, og lýsingin sett sem kóðinn.

**Leyft** ræður hvort kallarinn megi fá samþykkt setu í þessu fyrirtæki. Ef slökkt er á þessu fara allir upprunar setu sem samþykktir voru undir kallaranum í þessu fyrirtæki aftur í bið. Ef kveikt er aftur á **Leyft** eru þeir ekki samþykktir sjálfkrafa; hver notandi þarf að samþykkja aftur.

Notendur með `BIFROST SrcApAdm ori`, `BIFROST SrcApCfg ori` eða `BIFROST Full ori` geta breytt listanum og leyft kallara um leið og seta er samþykkt. Notendur með aðeins `BIFROST SrcApOwn ori` eða `BIFROST Read ori` geta séð kallarann en ekki breytt **Leyft** eða leyft kallara á samþykktarsíðunni.

Listinn stjórnar því hvaða forrit ná til Business Central í gegnum MCP. Hann er ekki öryggismörk gagnvart biðlara sem kallar beint á Cloud Events; sá biðlari þarf áfram heimilað Entra-auðkenni, samþykkt Bifröst-forrit og samþykki uppruna setu fyrir hvern notanda.

Kallarakóði í beiðni um samþykkt setu er valkvæður í bili. Beiðni án kallarakóða, eða með auðum kóða, er tekin gild. Kóði sem beiðnin sendir er samt athugaður: kallari sem fyrirtækið þekkir ekki er bættur við sem ekki leyfður, og ekki er hægt að samþykkja setu fyrir kallara sem er ekki leyfður fyrr en sá kallari er leyfður. Beiðni án kóða athugar ekki uppruna sem hefur engan skráðan kallara. Þegar uppruninn er þegar með skráðan kallara er sá kallari athugaður og honum haldið, og skráðum kallara sem er ekki leyfður er hafnað á sama hátt og beiðni sem nefnir hann.

## Ábendingar {#tips}

-   Uppsetningarfærslan er búin til sjálfkrafa þegar þú opnar síðuna í fyrsta skipti.
-   Breyting á **Sjálfgefinn tungumálakóði** tekur strax gildi fyrir öll síðari skilaboð.
-   Leyfisaðgerðirnar birtast aðeins notendum með leyfisstjórnunarheimild.

## Upphafsskilaboð

Afritaðu þessi skilaboð og sendu þau til þeirra sem aðstoða við uppsetninguna. Þau innihalda engin gildi eða leyndarmál viðskiptavinarins.

```text
Við viljum fyrst setja Bifröst Foundation upp í Business Central-sandkassa.
Kerfisstjóri Business Central með SUPER: settu Foundation upp og ljúktu uppsetningarleiðsögninni fyrir fyrirtækið. Úthlutaðu kerfisstjóra Bifröst heimildasamstæðunni BIFROST Full ori og hverjum notanda sem kallar í Bifröst heimildasamstæðunni BIFROST API ori. Hver notandi þarf líka sínar venjulegu heimildir fyrir gögnin sem hann vinnur með.
Entra-kerfisstjóri: farðu yfir heimildirnar sem óskað er eftir með Opna heimildasíðu og samþykktu þær fyrir stofnunina okkar.
Kerfisstjóri Business Central: láttu hvern notanda fá slóð MCP-þjónsins, Tengingartextann fyrir rétt fyrirtæki og tengil á uppsetningarleiðbeiningar notenda.
Hver notandi með BIFROST API ori: tengdu aðstoðarmanninn þinn og skráðu þig inn sem þú sjálf(ur). Spurðu „Hver er ég í Business Central?“ og athugaðu notanda, umhverfi og fyrirtæki áður en þú heldur áfram.
Viðskiptavinurinn skráir hvert nauðsynlegt leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál með tölvupósti eða í spjalli.
Ef uppsetningargildi vantar eða er óljóst skaltu spyrja ráðgjafann þinn.
```

`SUPER` nær yfir öll skref kerfisstjórans. Án þess þarf hann `D365 EXTENSION MGT` til að setja forritið upp, `SECURITY` til að úthluta heimildum, og fyrir uppsetningarleiðsögnina `BIFROST Full ori` og skrifheimild á töfluna NAV App Setting. Sjá [Uppsetningu](/setup/) og [Heimildasamstæður og hlið](/documentation/end-customers/permissions/).

Viðskiptavinurinn skráir hvert nauðsynlegt leyndarmál á síðunni í Business Central með **Leyndarmál** og **Skrá...**. Aldrei senda leyndarmál með tölvupósti eða í spjalli. Ekki bæta lykilorðum, lyklum eða access token við slóðina eða Tengingartextann. Sjá [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/).

## Prófaðu þetta

Tengdu aðstoðarmanninn og veldu rétt fyrirtæki í sandkassa fyrst. Þessar þrjár spurningar biðja um upplýsingar án þess að breyta gögnum. Svörin ráðast af heimildum þínum og gögnum fyrirtækisins.

1. „Hver er ég í Business Central?“ Athugaðu að svarið nefni þinn notanda og rétt fyrirtæki.
2. „Hvaða viðskiptamenn eiga hæstu gjaldfallnu stöðuna?“ Farðu yfir tölurnar fyrir fyrirtækið þitt.
3. „Hvaða sölupantanir eru komnar fram yfir afhendingardag? Flokkaðu þær eftir viðskiptamanni, með útistandandi upphæð.“ Farðu yfir flokkaða svarið.
