---
title: "Flytja inn skjöl (XML, PDF og PNG) með keðju"
sidebar_position: 8
description: "Breyttu mótteknu rafrænu XML-skjali, PDF-skjali eða mynd í skjal í Business Central með keðju: lesa skrána, stofna skjalið, hengja skrána við og bera saman við frumritið."
---

Notaðu þessar leiðbeiningar til að breyta móttekinni skrá í skjal í Business Central með keðju, til
dæmis í innkaupareikning úr rafrænum XML-reikningi, PDF-skjali eða mynd. Þetta er yfirlit yfir
verkflæðið og hvað hvert skref þarf. Almenna mynstrið er í
[Flytja inn skrá með keðju](./file-import.md).

Keðjan stofnar skjöl; hún samþykkir þau ekki, gefur þau ekki út og bókar þau ekki. Manneskja fer yfir
skjalið fyrst.

Um móttöku rafrænna reikninga frá neti sem skjöl á innleið án þess að smíða keðju, sjá
[Skjöl á innleið frá upphafi til enda](/iceland-docex/incoming-documents/).

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Attachments | Attachments les skrána og geymir hana með skjalinu; Orchestrator varpar gildunum og keyrir keðjuna |
| Gagnaskiptaskilgreiningu og vörpun töfluafritunar fyrir hverja skjalategund | Skilgreiningin les XML-skrána; vörpunin stofnar hausinn og línurnar |
| Fyrir PDF og myndir: Bifröst Language Models og mállíkan sem getur lesið skrár | Líkanið les gildin úr skránni. Sjá [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/) |
| Lánardrottna, viðskiptamenn og vörur sem hægt er að para skrána við | Óþekktur aðili eða vara stöðvar innflutninginn. Aldrei er giskað |
| Heimild til að stofna skjölin í gegnum Bifröst, til að flytja inn um gagnaskipti og til að keyra keðjur | Sjá [Það sem keðja þarf til að virka](./what-a-playbook-needs.md#permissions) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Taka við skránni"] --> B{"XML?"}
  B -- "já" --> C["2a. Lesa hana með gagnaskiptaskilgreiningunni"]
  B -- "PDF eða mynd" --> D["2b. Mállíkan les gildin"]
  C --> E["3. Stofna skjalið"]
  D --> E
  E --> F["4. Hengja frumskrána við"]
  F --> G["5. Bera saman við frumritið"]
  G --> H["Manneskja fer yfir og bókar"]
  E -. "óþekktur lánardrottinn eða vara" .-> P["Manneskja ákveður"]
```

## Skrefin

1. **Taktu við skránni.** Skránni er hlaðið upp, hún liggur í geymslumöppu eða kemur frá neti.
2. **Lestu skrána.**
   - **XML:** gagnaskiptaskilgreiningin les hausinn og línurnar.
   - **PDF og PNG:** skref sendir skrána til mállíkans og biður um sömu gildi á föstu sniði. Síðan er
     sama vörpun notuð og fyrir XML. Skráin fer út úr Business Central til líkansins sem þú hefur sett
     upp, svo notaðu líkan sem fyrirtækið samþykkir fyrir þessi skjöl.
3. **Stofnaðu skjalið.** Vörpunin stofnar hausinn og línur hans saman, eða ekkert. Skjalanúmer koma úr
   númeraröðinni.

   :::tip[Dæmi um fyrirmæli]

   „Flyttu reikningsskrána invoice-1042.xml inn sem innkaupareikning. Ekki bóka hann.“

   :::

4. **Hengdu frumskrána við** nýja skjalið, svo sá sem fer yfir sjái hvað var sent.
5. **Berðu saman við frumritið.** Berðu lánardrottin eða viðskiptamann, skjalanúmer, dagsetningar,
   gjaldmiðil, línur, VSK og samtölur saman við skrána. Fyrir PDF og myndir fer manneskja alltaf yfir
   gildin: líkan getur mislesið skjal.

   :::tip[Dæmi um fyrirmæli]

   „Berðu innkaupareikninginn sem þú stofnaðir saman við viðhengdu skrána: lánardrottin, dagsetningar, línur, VSK og samtölu. Teldu upp allan mun.“

   :::

## Það sem hefur verið staðfest í prófunum

| Skjal | Niðurstaða |
|---|---|
| Innkaupareikningar og kreditreikningar úr XML, í Peppol BIS Billing 3.0 og tveimur eldri íslenskum stöðlum | Stofnaðir, með aðilum, númerum, dagsetningum, gjaldmiðli, línum, VSK og samtölum eins og í skránni, og skráin hengd við |
| Innkaupareikningur og kreditreikningur úr PDF, og reikningur úr PNG | Stofnaðir með mállíkani, með sömu gildum, og skráin hengd við |
| Pöntun | Sölupöntun er stofnuð úr pöntunarskránni |
| Afhendingarseðill | Áætlaður móttökudagur innkaupapöntunarlínunnar er uppfærður. Ekkert er móttekið eða bókað |
| Reikningssvar | Staða senda reikningsins er uppfærð |
| Greiðslutilkynning | Óbókuð lína er stofnuð í inngreiðslubók |
| Pöntunarsvar | Ekki hægt enn |
| Vörulisti | Aðeins fyrir vörur sem eru þegar þekktar; óþekktri vöru er hafnað |

Prófanirnar notuðu litlar skrár með þekktum aðilum og vörum. Smíðaðu og prófaðu eigin skilgreiningar og
varpanir með þínum eigin skjölum áður en þú treystir á þær.

## Næstu skref

- [Flytja inn skrá með keðju](./file-import.md)
- [Taka á móti rafrænum skjölum með keðju](/iceland-docex/usage/receive-with-playbook/), þegar skjölin koma frá neti fyrir rafræna reikninga
- [Afstemma yfirlit lánardrottins](./reconcile-vendor-statement.md)
- [Keðjur í daglegri notkun: dæmi](./playbooks-in-daily-use.md), með dæmi sem heldur áfram frá óbókuðum reikningi til bókunar
- [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/)
