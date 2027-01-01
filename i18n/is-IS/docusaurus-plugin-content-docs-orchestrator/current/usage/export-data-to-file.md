---
title: "Flytja gögn út í skrá með keðju"
sidebar_position: 10
description: "Skrifaðu færslur úr Business Central í XML-, CSV- eða JSON-skrá með gagnaskiptaskilgreiningu og keðju, og notaðu skrána í næsta skrefi."
---

Notaðu þessar leiðbeiningar til að skrifa færslur úr Business Central í skrá með uppsetningu einni
saman: gagnaskiptaskilgreining segir hvernig skráin lítur út, og keðja keyrir útflutninginn og sendir
skrána áfram. Þetta er yfirlit yfir verkflæðið og hvað hvert skref þarf.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Attachments | Attachments skrifar skrána um gagnaskiptaskilgreininguna; Orchestrator keyrir keðjuna |
| Gagnaskiptaskilgreiningu af gerðinni almennur útflutningur | Hún nefnir töfluna, dálkana og skráargerðina. Sjá [Skilgreiningar og færslur gagnaskipta](/attachments/usage/data-exchange/) |
| Geymslutengingu, þegar geyma á skrána | Sjá [Tengja skráageymslu](/attachments/usage/storage-setup/) |
| Heimild til að lesa hverja töflu sem skráin tekur gögn úr, til að flytja út um gagnaskipti og til að keyra keðjur | Útflutningi sem myndi lesa töflu sem þú mátt ekki lesa er hafnað |

## Verkflæðið

```mermaid
flowchart LR
  A["1. Velja færslurnar"] --> B["2. Flytja út með skilgreiningunni"]
  B --> C{"Hvert?"}
  C --> D["Tímabundin geymsla, fyrir næsta skref"]
  C --> E["Geymslumappa, til varðveislu"]
  D --> F["3. Næsta skref notar skrána"]
```

## Skrefin

1. **Veldu færslurnar.** Keyrslan fær skilgreininguna og afmörkun á töfluna sem hún flytur út. Þegar
   skráin hefur haus úr annarri töflu skaltu gefa afmörkun fyrir þá töflu líka. Haus sem ætti við fleiri
   en eina færslu er hafnað áður en nokkuð er skrifað, svo skrá fær aldrei rangan haus.
2. **Flyttu út.** Veldu hvert skráin fer:
   - **Tímabundin geymsla:** svarið skilar auðkenni og næsta skref tekur við því. Notaðu þetta þegar
     skráin er aðeins notuð innan keðjunnar. Flestar aðgerðir fjarlægja skrána þegar þær hafa notað hana.
   - **Geymslumappa:** skráin er geymd þar. Notaðu nýtt skráarheiti í hverri keyrslu.

   :::tip[Dæmi um fyrirmæli]

   „Flyttu viðskiptamenn með stöðu út í XML-skrá með skilgreiningunni GUIDE-CUST og settu hana í geymslumöppuna exports.“

   :::

3. **Notaðu skrána.** Næsta skref sendir hana, umbreytir henni eða hengir hana við færslu.

## Það sem skráin getur innihaldið

- **Eina línu fyrir hverja færslu**, með reitum úr færslunni og reiknuðum reitum, til dæmis stöðu eða
  eftirstöðvum.
- **Tengd gildi**, flett upp í annarri töflu.
- **Haus eða fót** úr annarri töflu, til dæmis fyrirtækjaupplýsingar fyrir ofan línurnar.
- **Flokkaðar línur**, til dæmis eina línu fyrir hvern viðskiptamann með summu eftirstöðvanna.

| Skráargerð | Hvernig hún er skrifuð |
|---|---|
| XML | Einindi fylgja slóðum dálkanna í skilgreiningunni |
| CSV | Hver reitur er innan gæsalappa og gæsalappir innan gildis eru tvöfaldaðar. Skráin fylgir skráarkóðun, dálkskiljum og línuskiljum skilgreiningarinnar |
| JSON | Slóð dálks gefur heiti eigindisins og hreiðrunina. Tölur og já/nei-gildi eru JSON-gildi, dagsetningar eru texti og skráin er í UTF-8 |

Nokkrir hausar með eigin línum í einni skrá, til dæmis nokkrir reikningar hver með sínum línum, eru
ekki studdir í einum útflutningi. Flyttu út eitt skjal í einu.

Hver skráargerð þarf viðeigandi skrifkóðaeiningu á skilgreiningunni. Þegar hana vantar er útflutningnum
hafnað og svarið nefnir þá sem á að velja. Skilgreining sem virkar aðeins af síðunni í Business Central,
af því að hún spyr notandann spurningar, getur ekki keyrt í keðju.

## Næstu skref

- [Skilgreiningar og færslur gagnaskipta](/attachments/usage/data-exchange/)
- [Vinna með skrár í aðstoðarmanni eða verkferli](/attachments/usage/files-in-routines/)
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md)
