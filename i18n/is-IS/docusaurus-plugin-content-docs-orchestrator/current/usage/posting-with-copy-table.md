---
title: "Bókun með töfluafritun"
sidebar_position: 5
description: "Afritaðu færslur úr upprunatöflum í markatöflur, eyddu nákvæmlega afrituðu upprunafærslunum og staðfestu einu sinni, úr keðju."
---

Hér lærirðu að flytja færslur úr einni eða fleiri upprunatöflum í eina eða fleiri markatöflur og eyða nákvæmlega afrituðu upprunafærslunum, sem ein færsla (viðskipti) sem keðja stýrir. Þetta er ætlað fyrir sérsmíðaða virkni og töflur annarra framleiðenda. Það breytir og eyðir viðskiptagögnum og ekki er hægt að afturkalla það. Samþykktu töflurnar við eiganda þeirra, keyrðu forskoðun fyrst og vistaðu útflutning á upprunafærslunum.

## Flokkaðu afritunarskrefin í keðju

Keðjan á færsluna. Töfluafritun í þessum ham staðfestir aldrei sjálf.

1. Settu afritunarskref sem eiga saman í einn **Commit After Step** hóp, í þeirri röð sem þau eiga að keyra. Til dæmis fyrst afritun haushluta og síðan afritun lína hans.
2. Hafðu **Commit After Step** slökkt á öllum meðlimum nema þeim síðasta. Síðasti meðlimur hópsins staðfestir einu sinni fyrir allan hópinn.
3. Ef einhver meðlimur mistekst vistast ekkert í hópnum. Engin afrituð færsla situr eftir í markatöflu og engri upprunafærslu er eytt.
4. [Sannprófaðu keðjuna](./playbooks.md#maintain-playbook) áður en hún keyrir í fyrsta sinn. Sannprófun hafnar afritun sem eyðir upprunanum nema hún sé öll-eða-ekkert (atomic), sé í hópi og hafi **Commit After Step** aðeins virkt ef hún er síðasti meðlimur.

## Gefðu keyrslunni gildin

Keðja getur sent nefnd gildi í afritunarkeyrslu, til dæmis bókunarnúmer skjals sem kallandinn gefur upp.

- Hvert gildi hefur heiti og eitt einfalt gildi: texta, tölu, dagsetningu eða já/nei. Hreiðruð gildi eru ekki tekin gild.
- Skrifaðu dagsetningar á ISO-sniði, `yyyy-MM-dd`, til dæmis `2026-12-31`.
- Veldu **Parameter** sem gildisuppsprettu í reitavörpuninni og skráðu heiti færibreytunnar. Gildið er sett eins og önnur vörpuð gildi: það er sannreynt þegar vörpunin sannreynir og umbreytingarregla reitsins gildir.
- Gildi sem vantar, gildi sem engin reitavörpun notar og gildi af rangri gerð er hafnað áður en nokkuð er skrifað. Höfnunin nefnir færibreytuna, aldrei gildi hennar.

:::tip[Dæmi um fyrirmæli]

„Forskoðaðu töfluafritunina GUIDE-POSTING með bókunarnúmerinu GUIDE-P-001 og bókunardagsetningunni 2026-12-31. Breyttu engu.“

:::

## Eyddu upprunafærslum eftir afritun

Kveiktu á **Delete Source After Copy** í töfluafritunarvörpuninni til að fjarlægja afrituðu upprunafærslurnar.

- Það gildir aðeins um töfluuppruna, í öll-eða-ekkert keyrslu. Keyrslu sem er ekki öll-eða-ekkert, biðraðarkeyrslu og Data Exchange uppruna er hafnað.
- Keyrslan eyðir aðeins upprunafærslunum sem hún afritaði, og aðeins eftir að allar afritanir hópsins hafa tekist. Færsla sem bættist við upprunann eftir lestur er ekki eydd.
- Eyðingarvirkjar (triggers) keyra fyrir hverja færslu sem er eytt.
- Ef annar notandi hefur breytt eða fjarlægt afritaða færslu áður en henni er eytt mistekst keyrslan og allt er dregið til baka. Skrefaskráin sýnir aðeins fjölda.
- **Forskoðun** sýnir hve mörgum upprunafærslum yrði eytt. Hún eyðir engu og skrifar ekkert.
- Hámark línufjölda öll-eða-ekkert keyrslu gildir áfram. Vali yfir hámarkinu er hafnað áður en nokkuð er skrifað.

## Lestrareinangrun upprunans

**Source Read Isolation** ræður hvernig upprunafærslur eru læstar meðan þær eru lesnar. Þegar **Delete Source After Copy** er virkt þýðir **Default** sterkasta stillingin, uppfærslulæsingu, svo enginn annar geti breytt afrituðu færslunum áður en keðjan staðfestir. Veikara vali er hafnað þegar vörpun er vistuð og aftur þegar keyrslan hefst. Aðrir notendur sem þurfa þessar færslur bíða þar til staðfest er. Skipuleggðu bókunina á rólegum tíma.

## Heimildir og varðar töflur

- Þú þarft eyðingarheimild á upprunatöflunni, auk heimilda til að lesa hana og skrifa í markatöfluna. Án þeirra er keyrslunni hafnað áður en nokkuð er skrifað.
- Töflur sem Bifröst ver eru aldrei uppruni eða mark. Það á við uppsetningar-, heimilda- og öryggistöflur stjórnandans og töflur sem eru varðar fyrir skrift eða lestri. Keyrslunni er hafnað áður en nokkuð er skrifað.

## Staðfesting í kóða annarra forrita

Hver innsetning, breyting og eyðing í þessum ham keyrir með virkjum og hver vörpuð reitur er sannreyndur í röð vörpunar. Kóði annarra forrita sem áskrifandi að þessum atburðum keyrir eins og venjulega í Business Central. Ef sá kóði staðfestir (Commit) getur Bifröst ekki afturkallað það: færslurnar sem voru skrifaðar á undan staðfestingunni sitja eftir, jafnvel þótt keyrslan mistakist síðar. Spurðu eiganda forritsins hvort það staðfesti og prófaðu með afriti af gögnunum.

## Athugaðu niðurstöðuna

1. Opnaðu keðjukeyrsluna og lestu skrefaskrána. Hver meðlimur sýnir fjölda: afritað, breytt, eytt.
2. Opnaðu markasíðurnar og athugaðu nokkrar færslur, þar á meðal gildin sem þú gafst upp.
3. Athugaðu upprunatöfluna: aðeins afrituðu færslurnar eiga að vera horfnar.
