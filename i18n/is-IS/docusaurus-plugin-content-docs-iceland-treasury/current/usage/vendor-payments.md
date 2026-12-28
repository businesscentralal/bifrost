---
id: vendor-payments
title: "Greiðslur til lánardrottna frá greiðslubók til bókaðrar niðurstöðu bankans"
sidebar_label: "Greiðslur til lánardrottna með keðju"
description: "Innlendar og erlendar greiðslur til lánardrottna eins og keðja eða fulltrúi keyrir þær: forskoða greiðslubókina, senda hana í bankann, bíða eftir niðurstöðu bankans og bóka aðeins það sem bankinn staðfesti."
---

# Greiðslur til lánardrottna frá greiðslubók til bókaðrar niðurstöðu bankans

Þessar leiðbeiningar sýna hvernig keðja eða fulltrúi sendir greiðslubók í bankann og bókar niðurstöðu
bankans, og hvað hvert skref þarf. Þær ná til innlendra og erlendra greiðslna. Þetta er yfirlit yfir
verkflæðið. Um það hvernig einn greiðslubunki er skráður og honum fylgt eftir, sjá
[Greiðslur og kröfur](/iceland-treasury/payments-and-claims/#a-payment-batch-start-to-finish).

Bifröst Ísland Fjárstýring sendir greiðslurnar og fylgist með þeim. Hún samþykkir aldrei bunka í
bankanum og bókar greiðslurnar ekki sjálf. Manneskja samþykkir bunkann í netbankanum,
og keðjan eða fulltrúinn bókar færslubókina.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation og Bifröst Ísland Fjárstýringu | Fjárstýring talar við bankann; Foundation skrifar færslubókina, athugar hana og bókar |
| Bifröst Orchestrator | Til að keyra skrefin sem eina keðju og tímasetja hana. Fulltrúi getur líka keyrt skrefin eitt í einu án hans |
| Banka sem er [settur upp í Fjárstýringu](/iceland-treasury/#set-it-up) | Innlendar greiðslur: Arion banki, Íslandsbanki, Kvika banki, Landsbankinn eða sparisjóður. Erlendar greiðslur: Arion banki, Íslandsbanki eða Landsbankinn |
| Greiðslubók með greiðslunum, útbúna eins og þú gerir í dag | Til dæmis með tillögum Business Central um greiðslur til lánardrottna. Hver lína þarf bankareikning lánardrottins |
| [**Stillingar fjárstýringar**](/help/iceland-treasury/treasury-configuration/), opnaðar úr **Bifröst Ísland Fjárstýring - uppsetning** | Greiðsluskilgreiningarnar (veldu **Stofna sjálfgefnar skilgreiningar**), **Hámark innlendra greiðslna í sendingu**, **Hámark erlendra greiðslna í sendingu**, **Sjálfgefinn gjaldgreiðandi** og **Sjálfgefinn greiðslutilgangur** |
| Reikning fyrir bankakostnað og reikning fyrir afslætti | Bókaða niðurstaðan notar þá. Ef reikning vantar sem þörf er á er beiðninni hafnað og reikningurinn nefndur |
| Heimildasamstæðuna `BIFROST TPay ori` fyrir innlendar og `BIFROST TFrgPay ori` fyrir erlendar greiðslur, og heimild til að bóka í fjárhag í gegnum Bifröst | Sjá [Heimildir](/iceland-treasury/#permissions) og [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Útbúa greiðslubókina"] --> B["2. Forskoða greiðslurnar"]
  B --> C["3. Senda í bankann"]
  C --> D["4. Manneskja samþykkir í netbanka"]
  D --> E["5. Bíða þar til bankinn hefur lokið"]
  E --> F["6. Endurgera færslubókina eftir niðurstöðu bankans"]
  F --> G["7. Athuga, forskoða bókunina og bóka"]
  B -. "línur sem ekki er hægt að senda" .-> P["Manneskja ákveður"]
  E -. "greiðslur sem bankinn afgreiddi ekki" .-> N["Nýr greiðslubunki"]
  F -. "upphæðir sem stemma ekki" .-> P
```

## Skrefin

1. **Útbúðu greiðslubókina.** Stofnaðu greiðslulínurnar eins og þú gerir í dag. Ferlið tekur þær línur
   einnar færslubókarkeyrslu sem eru ekki þegar á virkum greiðslubunka.

2. **Forskoðaðu greiðslurnar.** Forskoðunin sýnir hvað yrði sent og breytir engu: greiðslurnar,
   samtöluna og línurnar sem er sleppt, með ástæðu, til dæmis að bankareikning lánardrottins vanti.
   Regla ákveður fyrir hverja línu hvort hún er innlend eða erlend: lína er erlend þegar gjaldmiðill
   hennar er ekki ISK eða bankareikningur viðtakandans er utan Íslands. Sama greiðslubók má innihalda
   hvort tveggja. Þær eru forskoðaðar og sendar hvor í sínu lagi.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu greiðslurnar í greiðslubókarkeyrslunni BANK. Sýndu innlendar og erlendar hvorar í sínu lagi og hvaða línur er ekki hægt að senda.“

   :::

3. **Sendu í bankann.** Forskoðuðu greiðslurnar eru skráðar í bankanum. Fjárstýring skiptir stórri
   sendingu eftir hámarkinu fyrir sendingu í **Stillingar fjárstýringar**, eða eftir hámarki bankans
   fyrir einn bunka þegar það er lægra, og hverjum bankabunka er fylgt eftir sérstaklega.
   Þegar bankinn tekur við greiðslu er færslubókarlínan tengd við greiðsluna sem fylgst er með, og línan
   er merkt útflutt svo enginn flytji hana út aftur.

   :::tip[Dæmi um fyrirmæli]

   „Sendu innlendu greiðslurnar úr forskoðuninni í bankann og segðu mér hvaða bankabunkar voru stofnaðir.“

   :::

4. **Manneskja samþykkir í netbanka.** Hjá Arion banka, Íslandsbanka og Landsbankanum bíður bunkinn í
   netbankanum eftir einhverjum sem má samþykkja greiðslur. Bifröst hvorki samþykkir né undirritar
   bunka.

5. **Bíddu þar til bankinn hefur lokið.** Ekkert er bókað á meðan bunki er enn í vinnslu. Ekki er í boði
   að bóka fyrr. Þegar niðurstaðan er lesin hefur hver greiðsla verið greidd, henni
   verið hafnað eða hún ekki verið afgreidd.

   :::tip[Dæmi um fyrirmæli]

   „Hefur bankinn lokið við greiðslubunkana sem við sendum í morgun? Hvaða greiðslur voru ekki greiddar?“

   :::

6. **Endurgerðu færslubókina eftir niðurstöðu bankans.** Þegar öllum bunkum sem voru sendir úr
   greiðslubókinni er lokið skilar Fjárstýring nýjum færslubókarlínum fyrir greiðslurnar sem bankinn
   staðfesti:

   - upphæðir, dagsetningar og kostnaður koma úr niðurstöðu bankans, og bókunardagsetningin er
     úttektardagurinn;
   - lánardrottinn, það sem greiðslan er jöfnuð við og víddirnar koma úr upprunalegu
     færslubókarlínunni, í gegnum tenginguna úr skrefi 3;
   - bankakostnaður og afslættir fara á reikningana sem þú valdir fyrir þá. Kostnaður sem viðtakandinn
     greiðir er aldrei bókaður sem þinn kostnaður;
   - bankalínurnar fylgja úttektunum: ein bankalína fyrir hverja greiðslu, eða ein fyrir allan
     bankabunkann þegar bankinn tók hann út í einni upphæð.

   Keðjan skiptir færslubókarlínunum út fyrir þessar í einu skrefi. Ef greiðslubókin inniheldur línur
   sem voru aldrei sendar stöðvast keyrslan og telur þær upp, því þeim yrði eytt ef línunum væri skipt
   út.

7. **Athugaðu, forskoðaðu bókunina og bókaðu.** Keðjan athugar færslubókina, forskoðar bókunina og
   bókar. Athugun sem bregst stöðvar keyrsluna áður en nokkuð er bókað. Bókunin merkir hverja greiðslu
   og kostnað hennar sem bókuð, í sömu gagnagrunnsaðgerð. Ef bókun er bakfærð síðar eru greiðslurnar
   merktar bakfærðar.

   :::tip[Dæmi um fyrirmæli]

   „Endurgerðu greiðslubókina eftir niðurstöðu bankans og forskoðaðu bókunina. Ekki bóka.“

   :::

Greiðslur sem bankinn afgreiddi ekki eru ekki bókaðar. Reikningar þeirra geta farið í nýjan
greiðslubunka.

## Erlendar greiðslur

Erlend greiðsla fer í gegnum sömu skref, með þessum mun:

- **Það sem hún þarf.** IBAN viðtakandans, eða reikningsnúmer og banka (SWIFT/BIC), nafn, heimilisfang
  og land viðtakandans, gjaldmiðilinn, hver greiðir kostnaðinn og kóða greiðslutilgangs. Upplýsingar um hver greiðir
  kostnaðinn koma af bankareikningi lánardrottins eða línunni, og annars úr **Sjálfgefinn
  gjaldgreiðandi**. Kóði greiðslutilgangs kemur frá lánardrottninum eða línunni, og annars úr
  **Sjálfgefinn greiðslutilgangur**. Lína þar sem áskilið gildi vantar er talin upp og er ekki send;
  hinar línurnar fara.
- **Hvaða bankar.** Arion banki, Íslandsbanki og Landsbankinn. Kvika banki og sparisjóðirnir bjóða ekki
  erlendar greiðslur í gegnum Bifröst; erlend lína sem færi um þá er talin upp með þeirri ástæðu, og
  innlendu línurnar í sömu greiðslubók fara samt.
- **Úttektir.** Hver erlend greiðsla er tekin út sérstaklega, með sínum kostnaði.
- **Gjaldmiðill.** Greidd upphæð, gengi og upphæð í ISK eru bókuð eins og bankinn gefur þau upp.
  Kostnaður í erlendum gjaldmiðli sem bankinn gefur ekki upp í ISK er ekki bókaður og fer til manneskju.

## Það sem fer til manneskju

- færslubókarlína sem ekki er hægt að senda, með gildinu sem vantar;
- greiðsla sem bankinn hafnaði eða afgreiddi ekki;
- bankabunki þar sem samtalan er önnur en samtalan sem bankinn gefur upp;
- kostnaður í erlendum gjaldmiðli án upphæðar í ISK;
- greiðsla þar sem reikningurinn finnst hvorki út frá færslubókarlínunni né greiðslufærslunni.

## Hvar þú sérð það

- [Greiðslubunkar í banka](/help/iceland-treasury/bank-payment-batches/) og [Greiðslur í banka](/help/iceland-treasury/bank-payments/): hver bunki og greiðsla, með stöðu hennar í bankanum og hvort hún er bókuð.
- [Yfirlitsmælaborð Fjárstýringar](/iceland-treasury/usage/overview-dashboard/): hvað er tilbúið til sendingar, bíður bankans, er tilbúið til bókunar og þarfnast athygli.

## Næstu skref

- [Innfærsla bankayfirlits í bankaafstemmingu](/iceland-treasury/usage/statement-import/) til að afstemma úttektirnar
- [Kröfur frá opnum reikningum til bókaðra greiðslna](/iceland-treasury/usage/claims/)
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
