---
title: "Keðjur í daglegri notkun: dæmi"
sidebar_position: 11
description: "Sex dæmi um það sem hægt er að smíða með keðjum, það einfaldasta fyrst: gengi, daglegur tölvupóstur og vikuleg stöðuathugun, innkaupareikningar frá innhólfi til bókunar, útgreiðslur í banka, greiðslur krafna og leigureikningar með vísitölu, ásamt öryggismynstrinu sem þau eiga sameiginlegt."
---

Þetta eru dæmi um það sem hægt er að smíða með keðjum. Þau eru tekin úr keðjum sem eru í notkun hjá
fyrirtæki sem notar Bifröst og þeim er lýst hér í stórum dráttum. Þau fylgja ekki forritunum: hvert
þeirra er bundið reikningum, færslubókum og venjum fyrirtækisins sem smíðaði það, svo notaðu þau sem
hugmyndir að þínum eigin. Um smíði keðju, sjá [Búa til og keyra keðjur](./playbooks.md) og
[Það sem keðja þarf til að virka](./what-a-playbook-needs.md).

Byrjaðu á fyrstu tveimur. Þau eru lítil og það síðara breytir engu í bókhaldinu.

| Dæmi | Breytir gögnum | Notar mállíkan |
|---|---|---|
| [1. Gengi](#exchange-rates) | Já, gengi gjaldmiðla | Nei |
| [2. Daglegur tölvupóstur og vikuleg stöðuathugun](#daily-email-and-weekly-health-check) | Nei | Já, til að skrifa samantektina |
| [3. Innkaupareikningar, frá innhólfi til bókunar](#purchase-invoices) | Já, það bókar | Já, til að lesa skjöl og ákveða að bóka eða bíða |
| [4. Útgreiðslur í banka](#outgoing-bank-payments) | Já, það bókar | Já, til að velja greiðsluna |
| [5. Greiðslur krafna frá viðskiptamönnum](#claim-payments) | Já, það bókar | Já, til að velja greiðsluna |
| [6. Leigureikningar með vísitölu](#rent-invoices) | Já, aðeins óbókaða reikninga | Já, til að yfirfara tillöguna |

## Mynstrið sem þau eiga sameiginlegt {#the-pattern-they-share}

Dæmin sem bóka fylgja sama mynstri og það er þetta sem gerir þau örugg. Ein undantekning er á því: í
dæminu um innkaupareikninga flettir líkanið sjálft upp færslum, aðeins með lestri, og ein keyrsla fer
yfir alla opna reikninga.

```mermaid
flowchart LR
  R["Lesa"] --> M["Líkanið velur"] --> C["Föst skref athuga"] --> P["Forskoða"] --> B["Bóka"] --> A["Lesa aftur"]
  M -. "í vafa" .-> H["Bíður eftir manneskju"]
  C -. "athugun bregst" .-> H
  P -. "ekki eins og búist var við" .-> H
```

1. **Lesa fyrst, ákveða svo.** Föst skref lesa gögnin. Mállíkanið fær þau sem samhengi.
2. **Líkanið velur; það leggur aldrei til tölur.** Það svarar á föstu formi: bóka, bíða eða ekkert að
   gera, ásamt færslunni sem það valdi og ástæðu. Þegar það er í vafa er svarið að bíða.
3. **Föst skref athuga svarið.** Næstu skref lesa færslurnar aftur: nákvæmlega ein opin færsla, ekkert
   bókað áður fyrir sömu bankafærslu og tóm færslubókarkeyrsla. Ef ein athugun bregst er ekkert stofnað.
4. **Athuga, forskoða, bóka.** Bókunarskrefið tekur fjölda færslna úr forskoðuninni og stöðvast þegar
   hann stemmir ekki.
5. **Lesa aftur.** Síðasta skrefið staðfestir að færslan sé til staðar og reikningnum lokað.
6. **Ein færsla í hverri keyrslu, margar keyrslur.** Keðja sem bókar eina greiðslu og keyrir nokkrum
   sinnum á kvöldi skilur aldrei eftir hálfan bunka þegar eitthvað bregst.
7. **Þögn þegar allt er í lagi.** Skilaboð eru aðeins send þegar eitthvað þarfnast manneskju.

Notaðu skref af gerðinni **Umbreyting** fyrir útreikninga, ekki mállíkan. Láttu líkanið meta, ekki reikna.
Útreikningar í skrefi af gerðinni **Umbreyting** þurfa Bifröst Orchestrator 28.0.9 eða nýrri.

Keðjurnar sem keyra alla virka daga athuga fyrst íslenska dagatalið og ljúka hljóðlega á almennum
frídegi.

## 1. Gengi {#exchange-rates}

**Hvað hún gerir.** Sækir gengi dagsins frá Seðlabanka Íslands í gengi gjaldmiðla í Business Central. Tvö
skref og ekkert mállíkan.

**Hvenær hún keyrir.** Síðdegis á virkum dögum.

**Hvað manneskja gerir áfram.** Ekkert, á meðan hún keyrir.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator og Bifröst Ísland.

:::tip[Dæmi um fyrirmæli]

„Búðu til keðju sem sækir gengi dagsins frá Seðlabanka Íslands á virkum dögum kl. 17:00 og sleppir almennum frídögum. Sannreyndu hana og sýndu mér skrefin áður en þú tímasetur hana.“

:::

## 2. Daglegur tölvupóstur og vikuleg stöðuathugun {#daily-email-and-weekly-health-check}

**Hvað hún gerir.** Daglega keðjan safnar keðjukeyrslum dagsins, skrefum sem brugðust, ákvörðunum um að
bíða, óbókuðum innkaupareikningum og skjölum á innleið með villum. Mállíkan skrifar einn tölvupóst: stutt
yfirlit og síðan tölusettan lista yfir það sem manneskja þarf að gera, hvert atriði með tengli á
færsluna í Business Central. Tenglarnir koma úr föstu skrefi, aldrei frá líkaninu. Ef líkanið svarar
ekki er reynt við annað líkan frá öðrum veitanda, og ef það bregst líka eru gögnin send óunnin.

Vikulega keðjan telur opna reikninga, óunnin skjöl, bankafærslur, opnar VSK-færslur, færslubókarlínur og
viðskiptamenn í vanskilum með lesskrefum. Mállíkan svarar hvort bókhaldið sé uppfært eða á eftir, með
stuttri samantekt.

**Hvenær hún keyrir.** Tölvupósturinn seint á hverju kvöldi, stöðuathugunin á mánudagsmorgnum.

**Hvað manneskja gerir áfram.** Les tölvupóstinn og gerir það sem er á listanum.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani og
tölvupóstreikning í Business Central.

:::tip[Dæmi um fyrirmæli]

„Búðu til keðju sem les keðjuskref dagsins sem brugðust, óbókaða innkaupareikninga og skjöl á innleið með villum og sendir mér í tölvupósti stuttan lista yfir það sem ég þarf að gera, með tengli á hverja færslu. Hún má ekki breyta neinum gögnum.“

:::

Um skýrslu með tölum, til þín eða til viðskiptamanna, sjá
[Skýrslur í tölvupósti með keðju](./reports-by-email.md).

## 3. Innkaupareikningar, frá innhólfi til bókunar {#purchase-invoices}

**Hvað hún gerir.** Ein lítil keðja fyrir hvert stig. Hvert stig tekur það sem er tilbúið, svo skjal sem
er seint á ferð eða með villu bíður næsta dags án þess að stöðva hin.

```mermaid
flowchart LR
  F["Sækja skjöl"] --> L["Lesa PDF-skjöl og myndir"] --> V["Finna eða stofna lánardrottin"] --> I["Stofna innkaupareikninga"] --> E["Reyna einu sinni aftur, senda rest í tölvupósti"] --> D["Forskoða, ákveða, bóka"]
```

1. Sækja skjöl úr rafrænu pósthólfi bankans og rafræna reikninga af reikninganetinu.
2. Lesa PDF-skjöl og myndir með mállíkani og búa til rafræna reikningsskrá úr þeim.
3. Finna lánardrottininn eftir kennitölu og stofna hann þegar hann vantar.
4. Stofna innkaupareikninga úr skjölunum á innleið.
5. Reyna einu sinni aftur við skjölin sem brugðust og senda í tölvupósti lista yfir þau sem þarfnast
   manneskju.
6. Forskoða hvern opinn reikning, láta líkan ákveða að bóka eða bíða, og bóka.

**Hvað líkanið má ákveða.** Aðeins að bóka eða bíða. Því er sagt að bíða þegar lánardrottinn er lokaður,
þegar reikningsnúmer lánardrottins vantar eða er þegar notað, þegar línur vantar, þegar upphæðin er
langt yfir því sem venjulegt er hjá lánardrottninum án skýrrar ástæðu, þegar dagsetningin er meira en
ársgömul eða þegar það er í vafa. Þegar forskoðunin hafnar reikningi, til dæmis vegna þess að
bókunargrunnur er lokaður, er reikningurinn ekki bókaður og bíður eftir manneskju.

**Þetta dæmi bókar.** Það bókar innkaupareikning eftir forskoðun og athugun, án þess að manneskja líti á
hvern og einn. Þú ákveður hvort keðja má bóka. Leiðbeiningarnar
[Flytja inn skjöl (XML, PDF og PNG)](./import-documents.md) enda á óbókuðu skjali og þar er best að
byrja. Það gera líka leiðbeiningarnar
[Taka á móti rafrænum skjölum með keðju](/iceland-docex/usage/receive-with-playbook/), fyrir rafræna
reikninga frá neti.

**Hvenær hún keyrir.** Á virkum dögum, eitt stig á eftir öðru frá morgni og fram á síðdegi.

**Hvað manneskja gerir áfram.** Leiðréttir skjölin á listanum í tölvupóstinum og reikningana sem biðu,
og leiðréttir uppsetningu sem forskoðunin hafnaði.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani,
Bifröst Ísland, Bifröst Ísland DocEx fyrir rafræna reikninga af netinu og til að búa til rafrænar reikningsskrár úr
PDF-skjölum og myndum, og Bifröst Ísland Fjárstýringu með
bankatengingu fyrir pósthólf bankans.

:::tip[Dæmi um fyrirmæli]

„Búðu til keðju sem forskoðar bókun hvers opins innkaupareiknings og listar þá sem forskoðunin hafnar, ásamt ástæðunni. Ekki bóka neitt.“

:::

## 4. Útgreiðslur í banka {#outgoing-bank-payments}

**Hvað hún gerir.** Parar greiðslur sem hafa farið af bankareikningnum við opna reikninga lánardrottna og
bókar þær eina í einu.

1. Lesa færslur bankans, bankareikningsfærslurnar, færslubókarlínurnar og opna reikninga lánardrottna.
2. Líkanið velur elstu greiðsluna sem hefur ekki verið bókuð og á nákvæmlega einn opinn reikning hjá sama
   lánardrottni með sömu upphæð. Innborganir, millifærslur milli eigin reikninga og kortauppgjör eru
   aldrei valin.
3. Föst skref staðfesta: einn opinn reikningur, ekkert bókað og engin færslubókarlína fyrir sömu
   bankafærslu, og tóm keyrsla.
4. Stofna greiðslulínuna, setja tilvísun bankans í **Númer utanaðk. skjals** og jafna hana við
   reikninginn.
5. Athuga, forskoða, bóka. Lesa aftur og staðfesta að reikningnum sé lokað og að bankafærslan beri tilvísun bankans.

Tilvísun bankans í **Númer utanaðk. skjals** er það sem kemur í veg fyrir tvíbókun, í þessari keðju og
öllum síðari.

**Hvenær hún keyrir.** Á nokkurra mínútna fresti í um klukkustund á kvöldin á virkum dögum. Flestar
keyrslur finna ekkert að gera.

**Hvað manneskja gerir áfram.** Afgreiðir greiðslurnar sem biðu: þær sem eiga ekki nákvæmlega einn
reikning á móti.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani,
Bifröst Ísland og Bifröst Ísland Fjárstýringu með bankatengingu.

:::tip[Dæmi um fyrirmæli]

„Lestu útgreiðslur vikunnar á bankareikningnum GUIDE-BANK og opna reikninga lánardrottna. Listaðu greiðslurnar sem eiga nákvæmlega einn opinn reikning hjá sama lánardrottni með sömu upphæð, og þær sem eiga það ekki. Ekki stofna eða bóka neitt.“

:::

## 5. Greiðslur krafna frá viðskiptamönnum {#claim-payments}

**Hvað hún gerir.** Tvær keðjur. Sú fyrri sækir greiddar kröfur úr bankanum. Sú síðari bókar eina
greiðslu í hvert sinn sem hún keyrir: viðskiptamann, banka og sérstakar línur fyrir tilkynningargjald,
dráttarvexti og fjármagnstekjuskatt þegar bankinn tilkynnir þau.

Línurnar fyrir vexti og skatt eru venjuleg skilyrði, ekki ákvörðun líkans: lína er aðeins stofnuð þegar
upphæðin er hærri en núll. Fyrir bókun staðfestir skref að til sé opinn reikningur viðskiptamanns með
nákvæmlega þá eftirstöðvaupphæð sem greiðslan nær yfir.

**Hvenær hún keyrir.** Kröfurnar eru sóttar einu sinni á kvöldin og bókunarkeðjan keyrir nokkrum sinnum
á eftir.

**Hvað manneskja gerir áfram.** Afgreiðir greiðslur sem eiga ekki opinn reikning á móti.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani,
Bifröst Ísland og Bifröst Ísland Fjárstýringu með bankatengingu.

:::tip[Dæmi um fyrirmæli]

„Listaðu kröfurnar sem bankinn tilkynnir greiddar í þessari viku og eru ekki bókaðar, og sýndu fyrir hverja þeirra opna reikning viðskiptamannsins sem hún myndi loka, ásamt eftirstöðvum. Ekki bóka neitt.“

:::

## 6. Leigureikningar með vísitölu {#rent-invoices}

**Hvað hún gerir.** Uppfærir samningsverð eftir vísitölu neysluverðs og undirbýr leigureikninga
mánaðarins fyrir manneskju til að samþykkja.

```mermaid
flowchart LR
  X["Sækja vísitöluna"] --> U["Uppfæra samningsverð"] --> G["Einn samningur í einu: stofna óbókaðan reikning"] --> M["Senda listann í tölvupósti"]
  U -. "skref brást eða línur eru eftir" .-> S["Senda tölvupóst og stöðva"]
```

1. **Vísitalan.** Sækja nýjustu vísitölu neysluverðs, reikna breytinguna, stofna tillögu að
   verðuppfærslu fyrir samningana, láta líkan yfirfara línurnar og framkvæma hana.
2. **Reikningar, klukkustund síðar.** Byrja aðeins þegar vísitölukeðjan hefur lokið í þessum mánuði án
   þess að skref hafi brugðist og engar tillögulínur eru eftir. Annars senda tölvupóst og stöðva.
3. **Einn samningur í einu.** Aðalkeðjan keyrir minni keðju fyrir hvern samning: er lína komin á gjalddaga,
   bíður reikningur þegar, forskoða, stofna óbókaðan reikning.
4. **Manneskja ákveður.** Tölvupóstur telur upp nýju reikningana við hlið reikninga síðasta mánaðar. Þessar
   keðjur bóka ekkert og senda ekkert.

Bókun og sending reikninganna er sérstök keðja sem manneskja ræsir. Hafðu bókun og sendingu í aðskildum
skrefum, svo að ný tilraun sendi án þess að bóka aftur.

Prósentubreytingin verður að koma úr föstu skrefi, aldrei frá líkaninu.

**Hvenær hún keyrir.** Einu sinni í mánuði, á föstum degi.

**Hvað manneskja gerir áfram.** Ber listann saman við reikninga síðasta mánaðar og bókar síðan og sendir.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani,
Bifröst Ísland og Bifröst Subscription Billing.

:::tip[Dæmi um fyrirmæli]

„Sæktu nýjustu vísitölu neysluverðs og sýndu mér hvað verðuppfærsla um breytinguna frá síðasta mánuði myndi gera við samningana mína. Stofnaðu aðeins tillöguna og framkvæmdu hana ekki.“

:::

## Næstu skref

- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md)
- [Búa til og keyra keðjur](./playbooks.md)
- [Skýrslur í tölvupósti með keðju: dæmi](./reports-by-email.md)
- [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/)
- [Flytja inn skjöl (XML, PDF og PNG)](./import-documents.md)
