---
title: "Umbreyta gögnum í keðju"
sidebar_position: 14
description: "Undirbúðu gögn á milli skrefa í keðju með umbreytingarskrefi: reiknaðu, leggðu saman lista, flettu upp gildum, vinndu með dagsetningar og texta, lestu svar mállíkans, lestu, skrifaðu og umbreyttu XML, sníddu tölur og dagsetningar og fylltu í gildi sem vantar. Með dæmum."
---

Þessar leiðbeiningar eru fyrir þann sem býr til keðju, eða biður aðstoðarmann að búa hana til, og þarf
að breyta gögnum á milli tveggja skrefa: reikna upphæð, finna númer í texta eða setja dagsetningu upp
fyrir bréf. Að þeim loknum getur þú sett upp skref af gerðinni **Umbreyting**, lesið niðurstöðu þess í
síðara skrefi og veist hvað stöðvar keyrslu.

Öll dæmin nota tilbúin gögn. Þau eru fyrirmyndir að þínum eigin keðjum og fylgja ekki með forritinu.
Allar aðgerðirnar eru taldar upp í hjálpinni:
[Aðgerðir í vörpunum](/help/orchestrator/playbook-card/#operations).

## Til hvers umbreytingarskref er {#what-it-is-for}

```mermaid
flowchart LR
  R["Lesa: skref sækir færslur, skrá eða svar"] --> T["Umbreyta: undirbúa gildin"] --> C["Athuga: er niðurstaðan eins og búist var við?"] --> A["Framkvæma: stofna, bóka eða senda"]
  C -. "nei" .-> S["Stöðva, eða fara aðra leið"]
```

Skref af gerðinni **Umbreyting** tekur gildi sem keyrslan hefur þegar og býr til ný gildi úr þeim. Það
kallar ekki á neina aðgerð. Það les ekkert úr Business Central og skrifar ekkert í það: hafðu skref sem
les á undan því og skref sem framkvæmir á eftir því.

Notaðu það fyrir reikning, dagsetningar og texta sem fylgir fastri reglu. Mállíkan getur metið og
skrifað, en það á ekki að reikna. Sjá
[Keðjur í daglegri notkun: dæmi](./playbooks-in-daily-use.md#the-pattern-they-share).

## Setja upp umbreytingarskref {#set-up-a-transform-step}

1. Opnaðu keðjuna á spjaldinu **Bifröst keðja**.
2. Bættu við skrefi í **Skref** og veldu **Umbreyting** í **Gerð skrefs**. **Skilaboðagerð** er áfram
   auð. Settu númer næsta skrefs í **Næsta skref (árangur)**; 0 lýkur keðjunni.
3. Gefðu skrefinu inntak. Veldu skrefið, veldu **Breyta** í upplýsingareitnum **Sniðmát beiðni** og
   skrifaðu gildin sem skrefið vinnur með. Gildi sem byrjar á `@` er lesið úr keyrslunni: til dæmis
   gefur `{"amount":"@10.amount"}` skrefinu upphæðina sem skref 10 geymdi.
4. Bættu við einni línu í **Reitaumbreytingar** fyrir hvert gildi sem þú vilt fá í niðurstöðuna:
   - **Markslóð** er heiti nýja gildisins.
   - **Upprunaslóð** er hvaðan gildið er lesið: heiti í inntaki skrefsins, eða **@-slóð** á gildi sem
     keyrslan hefur safnað.
   - **Aðgerð** er það sem er gert við gildið, og **Viðfang 1** til **Viðfang 3** fara eftir
     aðgerðinni.
5. Til að byggja á fyrri línu í sama skrefi skaltu lesa `@_row.` og síðan markslóð hennar. Hver lína
   gerir eina aðgerð og línurnar keyra í röð.
6. Veldu **Sannreyna** á spjaldinu. Aðgerðin athugar línurnar án þess að keyra neitt.

Til að umbreyta hverri færslu í lista skaltu fylla út **Upprunaskref ítrunar** og **Slóð fylkis til
ítrunar** á skrefinu. **Slóð fylkis til ítrunar** er slóðin á listann í svari þess skrefs, ekki heitið
sem það geymir; fyrir niðurstöðu umbreytingarskrefs sem endurtekur sig yfir lista er hún `result`.
Skrefið keyrir þá línurnar sínar einu sinni fyrir hverja færslu, og hver færsla er inntakið. Kveiktu á
**Stöðva við villu hlutar** nema færsla sem mistekst megi vanta í niðurstöðuna.

### Nota niðurstöðuna í síðara skrefi {#use-the-result}

- **Skref sem keyrir einu sinni.** Síðara skref les `@`, númer skrefsins, punkt og heitið, til dæmis
  `@20.total`. Til þess þarf skrefið að geyma gildið. Hvað skref geymir er stillt í
  **Niðurstöðuskráningarslóðir** á skrefinu: fylltu reitinn út eða biddu aðstoðarmanninn að geyma
  gildin sem þú þarft. **Sannreyna** segir frá síðara skrefi sem les gildi sem skrefið geymir ekki.

  :::tip[Dæmi um fyrirmæli]

  „Láttu skref 20 í keðjunni GUIDE-CLAIM geyma gildin total og count fyrir síðari skref, sannreyndu svo keðjuna og segðu mér hvað kemur fram.“

  :::

- **Skref sem keyrir fyrir hverja færslu í lista.** Öllum niðurstöðunum er skilað sem einum lista, og
  síðara skref les hann sem `@`, númer skrefsins og `.result`, til dæmis `@20.result`.
- **Skilyrði á skrefinu sjálfu** les heitið beint. Stilltu **Tegund skrefs** á **Athugun** og bættu við
  skilyrði af gerðinni **Árangur**, til dæmis `percent` **Stærra en** `10`. Þegar svarið er nei heldur
  keyrslan áfram í **Næsta skref (misbrestur)**; 0 lýkur keyrslunni. Í skrefi sem endurtekur sig yfir
  lista er skilyrðið metið fyrir hverja færslu. Þegar slökkt er á **Stöðva við villu hlutar** vantar
  færslu sem svarar nei í niðurstöðuna. Þegar kveikt er á því stöðvast skrefið við fyrsta nei, skilar
  engri niðurstöðu og keyrslan heldur áfram í **Næsta skref (misbrestur)**.

## Dæmi {#examples}

Hvert dæmi sýnir inntakið, línurnar í **Reitaumbreytingar** og niðurstöðuna.

### Upphæðir: prósenta og námundun {#amounts}

Inntak: `amount` er 1999.5 og `discount` er 250.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Viðfang 2 | Niðurstaða |
|---|---|---|---|---|---|
| `net` | `amount` | **Draga frá** | `discount` | | 1749.5 |
| `vat` | `@_row.net` | **Margfalda** | `0.24` | | 419.88 |
| `rounded` | `@_row.vat` | **Námunda** | `1` | | 420 |
| `scaled` | `discount` | **Margfalda** | `100` | | 25000 |
| `percent` | `@_row.scaled` | **Deila** | `amount` | `0.01` | 12.5 |

- Skrifaðu tölur með punkti fyrir aukastafi: `0.24`, ekki `0,24`.
- Fyrir prósentu skaltu margfalda fyrst með 100 og deila síðast. **Deila** þarf alltaf nákvæmni í
  **Viðfang 2** og námundar einu sinni, svo prósentan heldur aukastöfunum.
- Í **Draga frá**, **Margfalda** og **Deila** getur **Viðfang 1** verið tala, heiti í inntakinu eða
  **@-slóð**. Í **Námunda** er það alltaf tala.

### Listi: leggja saman, telja og sameina {#lists}

Inntak: `lines` er listi með þremur reikningslínum þar sem `amount` er 100, 250.5 og 49.5, og `extra` er
listi með einni línu.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Niðurstaða |
|---|---|---|---|---|
| `total` | `lines` | **Summa** | `amount` | 400 |
| `count` | `lines` | **Telja** | | 3 |
| `all` | `lines` | **Sameina lista** | `extra` | Einn listi með fjórum línum |

Tómur listi gefur 0 í **Summa** og **Telja**. Listi sem vantar stöðvar skrefið. Til að leggja saman
niðurstöður skrefs sem keyrði fyrir hverja færslu í lista skaltu gefa þessu skrefi inntakið
`{"lines":"@20.result"}`.

### Fletta upp gildum úr annarri töflu einu sinni {#look-up}

Lína þarf oft gildi úr annarri töflu, til dæmis heiti einingarinnar. Það er hægt að lesa töfluna einu
sinni fyrir hverja línu, en það er seinlegt. Lestu hana einu sinni fyrir þær allar, í þremur skrefum:

| Skref | Hvað það gerir | Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Viðfang 2 | Viðfang 3 |
|---|---|---|---|---|---|---|---|
| 20, **Umbreyting** | Safnar einingarkóðum línanna í eina afmörkun og geymir hana sem `codes` | `codes` | `@10.lines` | **Afmörkunartexti** | `unit` | | |
| 30, **Skilaboð** | Les einingarnar með afmörkuninni `@20.codes` og geymir þær sem `units` | | | | | | |
| 40, **Umbreyting**, fyrir hverja línu | Finnur einingu línunnar | `found` | `unit` | **Fletta upp** | `@30.units` | `code` | `name` |
| 40 | Notar varagildi þegar einingin er ekki í listanum | `name` | `@_row.found` | **Sjálfgefið gildi** | `Unknown` | | |

Í þessu dæmi hefur skref 10 lesið línurnar og geymir þær sem `lines`. Hver lína hefur eigindið `unit`,
og hver færsla í `units` hefur `code` og `name`. Færslur sem eru lesnar úr töflu í Business Central hafa
lengri eigindaslóðir: skoðaðu svar lestrarskrefsins í atburðaskrá skrefa eða spurðu aðstoðarmanninn.

- **Fletta upp** ber saman nákvæman texta og gerir greinarmun á há- og lágstöfum.
- Án línunnar með **Sjálfgefið gildi** stöðvar eining sem er ekki í listanum röðina. Sú lína verður að
  lesa nákvæmlega markslóð línunnar með **Fletta upp** og skrifa í aðra markslóð.
- **Afmörkunartexti** hafnar tómum lista, því tóm afmörkun myndi velja allar færslur.

Reglurnar og mörkin eru í hjálpinni:
[Sækja gildi úr annarri töflu](/help/orchestrator/playbook-card/#look-up-values-from-another-table).

### Dagsetningar: síðasti mánuður og dagar á milli {#dates}

Inntak: `due` er `2026-12-01`. Keyrslan er 28. desember 2026.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Niðurstaða |
|---|---|---|---|---|
| `first` | `@_sys.today` | **Reikna dagsetningu** | `-CM-1M` | `2026-11-01` |
| `last` | `@_sys.today` | **Reikna dagsetningu** | `-CM-1D` | `2026-11-30` |
| `late` | `due` | **Dagar á milli** | `@_sys.today` | 27 |

- Dagsetningar eru skrifaðar sem ár, mánuður og dagur: `2026-12-01`. **Reikna dagsetningu** og **Dagar á
  milli** hafna dagsetningu með tíma.
- Dagsetningarregla notar hástafi, sama hvert tungumál notandans er: D, WD, W, M, Q, Y og C.
- **Dagar á milli** telur almanaksdaga frá upprunadagsetningunni til seinni dagsetningarinnar. Aðgerðin
  sleppir hvorki helgum né frídögum.

### Texti: snyrta, klippa og skipta út {#text}

Notaðu einföldu aðgerðirnar fyrst. Inntak: `ref` er `INV-2026-0042`, og `note` er `Paid in full` með
bili á undan og á eftir.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Viðfang 2 | Niðurstaða |
|---|---|---|---|---|---|
| `clean` | `note` | **Snyrta** | | | `Paid in full` |
| `year` | `ref` | **Hlutstrengur** | `5` | `4` | `2026` |
| `slashed` | `ref` | **Skipta út texta** | `-` | `/` | `INV/2026/0042` |

Hver niðurstaða er texti, líka þegar hún lítur út eins og tala.

### Texti: finna íslenskt bílnúmer {#registration-number}

Notaðu mynstur þegar textinn sem þú leitar að hefur ákveðið form en engan fastan stað. Venjulegt
íslenskt bílnúmer er tveir bókstafir og þrír tölustafir, til dæmis AB123, eða þrír bókstafir og tveir
tölustafir, til dæmis ABC12. Sjá
[skráningarreglur ökutækja á Ísland.is](https://island.is/handbaekur/skraningareglur-oekutaekja/skraningarmerki-og-ploetugeymsla).
Einkamerki er frjáls texti og finnst ekki með mynstri.

Inntak: `text` er `Tjón á bifreið AB-123 við Hafnargötu`.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Viðfang 2 | Niðurstaða |
|---|---|---|---|---|---|
| `found` | `text` | **Sækja með reglulegri segð** | `\b[A-Z]{2}[ -]?[A-Z0-9][ -]?[0-9]{2}\b` | | `AB-123` |
| `plate` | `@_row.found` | **Sjálfgefið gildi** | `NONE` | | `AB-123` |
| `number` | `@_row.plate` | **Skipta út með reglulegri segð** | `[ -]` | | `AB123` |

Þegar ekkert bílnúmer er í textanum eru `plate` og `number` bæði `NONE`. Stilltu **Tegund skrefs** á
**Athugun** og bættu við skilyrði af gerðinni **Árangur**, `number` **Ekki jafnt** `NONE`. Settu í
**Næsta skref (misbrestur)** númer skrefsins sem tekur við texta án númers; 0 lýkur keyrslunni.

- Án línunnar með **Sjálfgefið gildi** stöðvast keyrslan þegar ekkert númer er í textanum. Sú lína
  verður að lesa nákvæmlega markslóð línunnar með **Sækja með reglulegri segð** og skrifa í aðra
  markslóð.
- Aðeins fyrsta samsvörunin kemur til baka. **Sækja allt með reglulegri segð** skilar öllum
  samsvörunum sem lista; sjá [Mynstur](/help/orchestrator/playbook-card/#patterns).
- Bókstafirnir þurfa að vera hástafir: `ab123` finnst ekki.
- Annar texti getur haft sama form, til dæmis `VW 201`. Flettu númerinu upp í gögnunum þínum áður en þú
  notar það. Ef slíkur texti kemur á undan finnst bílnúmerið á eftir honum ekki.
- Ekki breyta textanum í hástafi fyrst. Þá myndu venjuleg orð með tölu á eftir samsvara mynstrinu.

Meira um mynstur er í hjálpinni: [Mynstur](/help/orchestrator/playbook-card/#patterns).

### Svar mállíkans sem gögn {#model-answer}

Mállíkan svarar með texta. Þegar þú biður það um JSON breytir **Þátta JSON** textanum í gildi sem síðara
skref getur lesið hvert fyrir sig. Inntak: `reply` er textinn `{"category":"travel","amount":12500}`.

| Markslóð | Upprunaslóð | Aðgerð | Niðurstaða |
|---|---|---|---|
| `answer` | `reply` | **Þátta JSON** | Hlutur með `category` og `amount` |

Síðara skref les `@40.answer.category` þegar skref 40 geymir `answer`. Kóðagirðing utan um textann er
fjarlægð. Texti sem er hvorki JSON-hlutur né listi stöðvar skrefið, svo segðu líkaninu að svara aðeins
með JSON. Athugaðu gildin áður en síðara skref framkvæmir eitthvað eftir þeim.

### XML inn og út {#xml}

Keyrslan var ræst með beiðni þar sem `body` geymir þetta XML:
`<order><no>1001</no><line qty="2"><item>0012</item></line></order>`.

| Skref | Stilling | Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 |
|---|---|---|---|---|---|
| 10 | | `doc` | `@_initial.body` | **Þátta XML** | `order.line` |
| 20 | Fyrir hverja færslu í `doc.order.line` úr skrefi 10 | `item` | `item` | **Afrita** | |
| 20 | | `qty` | `_attr.qty` | **Afrita** | |
| 30 | Inntakið `{"rows":{"Row":"@20.result"}}` | `xml` | `rows` | **Rita XML** | `Reply` |

Skref 30 gefur `<Reply><Row><item>0012</item><qty>2</qty></Row></Reply>` í `xml`.

- **Viðfang 1** í **Þátta XML** nefnir slóðirnar sem eru alltaf listar. Sömu skref virka þá fyrir pöntun
  með einni línu og pöntun með þremur.
- Hvert gildi er lesið sem texti: `0012` er áfram `0012`.
- Eigindi XML-einingar eru í `_attr`.

Sjá [Lesa og skrifa XML](/help/orchestrator/playbook-card/#read-and-write-xml) í hjálpinni.

### XML í textaskrá eða annað snið {#xslt}

**Umbreyta XML** umbreytir XML með XSLT 1.0 skjali. Notaðu aðgerðina þegar viðtakandinn þarf textaskrá, HTML eða
XML með annarri uppsetningu. Niðurstaðan er alltaf texti.

Í þessu dæmi verður pöntun að textaskrá með tveimur línum. Keyrslan var ræst með beiðni þar sem `xml` geymir
pöntunina:

```xml
<Order><Line item="A-1" qty="2"/><Line item="B-2" qty="5"/></Order>
```

1. Bættu einni línu við í **Reitaumbreytingar**:

   | Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 |
   |---|---|---|---|
   | `file` | `@_initial.xml` | **Umbreyta XML** | |

2. Veldu línuna og síðan **Breyta XSLT-skjali**. Límdu XSLT-skjalið inn og veldu **Í lagi**. Til að lesa það úr
   skrá velur þú **Flytja inn XSLT-skjal** í staðinn. **Flytja út XSLT-skjal** vistar það sem skrá.

   ```xml
   <xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
     <xsl:output method="text"/>
     <xsl:template match="/Order">
       <xsl:for-each select="Line"><xsl:value-of select="concat(@item,';',@qty,'&#13;&#10;')"/></xsl:for-each>
     </xsl:template>
   </xsl:stylesheet>
   ```

3. Veldu **Sannreyna** á spjaldinu. Þá er XSLT-skjalið líka athugað.

![Reitaumbreytingar með einni línu fyrir Umbreyta XML og aðgerðunum fyrir XSLT-skjalið](/img/guides/is-is/orchestrator-transform-xml-fields.png)

![Breyta XSLT-skjali með fyrstu línum XSLT-skjalsins úr dæminu](/img/guides/is-is/orchestrator-transform-xml-stylesheet.png)

Niðurstaðan í `file` er tvær línur:

```text
A-1;2
B-2;5
```

XSLT-skjalið getur komið af þremur stöðum:

- **Af línunni sjálfri**, eins og í dæminu. Þá er **Viðfang 1** autt.
- **Úr skrá í tímabundinni geymslu.** Fyrra skref setur skrána þangað og geymir auðkenni hennar, og **Viðfang 1**
  er **@-slóð** á auðkennið. Aðeins notandinn sem setti skrána þangað getur lesið hana og henni er eytt síðar.
  Tímasett keðja ætti því að setja skrána þangað í sömu keyrslu eða lesa XSLT-skjalið úr töflu.
- **Úr gildi frá fyrra skrefi**, til dæmis reit í töflu eða minnisatriði í fyrirtækisminni. **Viðfang 1** er
  **@-slóð** á gildið.

Í hjálpinni sem fylgir uppsettu forriti eru aðgerðirnar sem sækja XSLT-skjal nefndar. Biddu aðstoðarmanninn þinn að
fletta þeim upp.

:::warning

XSLT-skjal sem ræsir sjálft sig endalaust myndi stöðva Business Central-þjónustuna fyrir alla. Forritið hafnar því
XSLT-skjali nema það sjái að keyrslan endi, og það hafnar líka hlutum af XSLT og of stórum skjölum. XSLT-skjal
sem er samþykkt getur samt notað mikinn tíma og mikið minni, og enginn getur sannað að öllum skjölum sem stöðva
þjónustuna sé hafnað. Notaðu aðeins XSLT-skjöl frá fólki sem þú treystir og prófaðu þau fyrst í
sandkassa.

:::

Í hjálpinni er sagt frá því sem er hafnað og mörkunum:
[Umbreyta XML með XSLT-skjali](/help/orchestrator/playbook-card/#convert-xml-with-a-stylesheet).

### Tölur og dagsetningar fyrir bréf eða tölvupóst {#format}

| Upprunagildi | Aðgerð | Viðfang 1 | Viðfang 2 | Niðurstaða |
|---|---|---|---|---|
| 1234567.5 | **Sníða tölu** | `#,##0.00` | `is-IS` | `1.234.567,50` |
| 1234567.5 | **Sníða tölu** | `#,##0.00` | | `1,234,567.50` |
| `2026-02-28` | **Sníða dagsetningu** | `dd.MM.yyyy` | | `28.02.2026` |
| `2026-02-28` | **Sníða dagsetningu** | `MMMM` | `is-IS` | `febrúar` |

**Viðfang 1** er .NET-snið og **Viðfang 2** er .NET-menningarheiti sem þú getur valið úr
uppflettingunni. Textinn er eins fyrir alla notendur, sama hvert tungumál þeirra og svæði er. Sníddu
gildi síðast: niðurstaðan er texti, svo ekki reikna með henni.

### Sjálfgefið gildi þegar gildi vantar {#default}

Inntak: `price` er 500 og `qty` vantar.

| Markslóð | Upprunaslóð | Aðgerð | Viðfang 1 | Niðurstaða |
|---|---|---|---|---|
| `quantity` | `qty` | **Sjálfgefið gildi** | `1` | 1 |
| `total` | `@_row.quantity` | **Margfalda** | `price` | 500 |

**Sjálfgefið gildi** notar varagildið þegar upprunann vantar, hann er null eða tómur texti. Núll er
látið standa. Hafðu línuna á undan línunni sem reiknar og lestu niðurstöðu hennar með `@_row.`.

Ef gildið kemur úr fyrra skrefi og getur vantað skaltu skrifa **@-slóð** þess í **Upprunaslóð**
línunnar með **Sjálfgefið gildi**, til dæmis `@10.qty`. Gildi sem vantar og er lesið í **Sniðmát
beiðni** stöðvar skrefið áður en línurnar keyra.

## Hvað stöðvar keyrslu {#what-stops-a-run}

Lína sem getur ekki gefið niðurstöðu stöðvar skrefið. Flest villuboð nefna skrefið, markslóðina og
röðina. Atburðaskrá skrefa sýnir hvaða skref og færsla mistókst.

| Hvað gerist | Hvað á að gera |
|---|---|
| Gildi vantar | Hafðu línu með **Sjálfgefið gildi** á undan |
| Gildi er ekki tala þar sem tölu þarf | Leiðréttu það í fyrra skrefinu eða hreinsaðu textann fyrst. Skrifaðu aukastafi með punkti |
| Deilt er með núlli | Athugaðu deilinn í fyrra skrefi af tegundinni **Athugun** |
| **Sækja með reglulegri segð** eða **Fletta upp** finnur ekkert | Bættu við síðari línu með **Sjálfgefið gildi** sem les markslóð hennar |
| Textinn sem **Þátta JSON** eða **Þátta XML** fær er ekki gildur | Skoðaðu í atburðaskrá skrefa hvað fyrra skrefið skilaði |
| **Umbreyta XML** hafnar XSLT-skjalinu eða XML-textanum | Lestu ástæðuna í villuboðunum og leiðréttu XSLT-skjalið eða XML-textann. Sjá [Umbreyta XML með XSLT-skjali](/help/orchestrator/playbook-card/#convert-xml-with-a-stylesheet) |
| **Afmörkunartexti** fær tóman lista | Slepptu bæði skrefinu með **Afmörkunartexti** og lestrarskrefinu þegar engar línur eru: settu skilyrði af gerðinni **Upphaf** á hvort um sig, til dæmis `10.lines` **Er til** |
| **Reikna dagsetningu** eða **Dagar á milli** fær dagsetningu með tíma, eða texta sem er ekki dagsetning | Sendu dagsetninguna sem ár, mánuð og dag |
| Mynstur tekur lengri tíma en eina sekúndu | Einfaldaðu mynstrið |
| **Sækja allt með reglulegri segð** finnur fleiri en 10.000 gildi | Notaðu mynstur sem passar við minna |

Skref sem keyrir fyrir hverja færslu í lista stöðvast við fyrstu færsluna sem mistekst þegar kveikt er á
**Stöðva við villu hlutar**. Þegar slökkt er á því heldur keyrslan áfram og færslurnar sem mistókust
vantar í niðurstöðuna, svo að síðari summa nær aðeins yfir færslurnar sem tókust. Keyrslan endar samt
sem misheppnuð, og færslurnar sem mistókust eru í atburðaskrá skrefa.

**Sannreyna** finnur þetta fyrir keyrslu: skref án lína, markslóð sem er auð eða skarast við aðra,
uppruna sem er ekki í inntaki skrefs sem keyrir einu sinni, tilvísun í fyrri línu sem er ekki til, viðfang sem vantar eða
er ógilt, snið eða menningarheiti sem ekki er hægt að nota, XSLT-skjal sem vantar á línuna eða er hafnað, og síðara skref sem les gildi sem skrefið
geymir ekki. Í skrefi sem endurtekur sig yfir lista getur Sannreyna yfirleitt ekki athugað heitin í
færslunum. Sannreyna getur ekki vitað hvað gögnin munu innihalda og finnur því hvorki gildi sem vantar
né texta án samsvörunar.

## Með aðstoðarmanni {#with-an-assistant}

Aðstoðarmaður sem er tengdur Bifröst getur búið skrefið til fyrir þig. Segðu hvað fer inn og hvað á að
koma út, og biddu hann að sannreyna áður en nokkuð keyrir.

:::tip[Dæmi um fyrirmæli]

„Bættu umbreytingarskrefi við keðjuna GUIDE-CLAIM á eftir skrefi 10 sem finnur íslenskt bílnúmer í lýsingu tjónsins. Þegar ekkert númer finnst á keðjan að fara misbrestsleiðina. Sannreyndu keðjuna og sýndu mér línurnar áður en nokkuð keyrir.“

:::

:::tip[Dæmi um fyrirmæli]

„Keyrðu keðjuna GUIDE-CLAIM fyrir tjónið GUIDE-0001 og sýndu mér hvað umbreytingarskrefið fékk og hverju það skilaði.“

:::

## Næstu skref {#next-steps}

- [Aðgerðir í vörpunum](/help/orchestrator/playbook-card/#operations): allar aðgerðir og viðföng þeirra
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md)
- [Búa til og keyra keðjur](./playbooks.md)
- [Skýrslur í tölvupósti með keðju: dæmi](./reports-by-email.md)
