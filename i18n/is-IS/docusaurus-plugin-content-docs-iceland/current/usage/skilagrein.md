---
title: "Skilagrein: lífeyrir, séreign og stéttarfélög"
sidebar_position: 10
description: "Yfirfarðu skil lífeyris, séreignar og félagsgjalda úr reiknuðum launum."
---

# Skilagrein: lífeyrir, séreign og stéttarfélög

Skilagrein er íslenski staðallinn fyrir greiðslu iðgjalda til lífeyrissjóða, stéttarfélaga og annarra
sjóða í gegnum innheimtuaðila. Bifröst Ísland geymir grunngögnin fyrir hann í Business Central.

## Sjóðir, félög og innheimtuaðilar {#funds-unions-and-collectors}

Opnaðu **Uppsetning Bifröst Ísland** og notaðu aðgerðirnar **Lífeyrissjóðir**, **Stéttarfélög**,
**Lífeyrisaukar**, **Endurhæfingarsjóðir** og **Innheimtuaðilar**. Á hverri síðu er **Endurnýja** sem sækir
núverandi lista frá opinberum listum miðlægrar þjónustu Skilagreinar (api.skilagrein.is). Gömlu
XML-skrárnar eru ekki lengur lesnar og engin varaleið er í þær. Á **Innheimtuaðilar skilagreinar** geymir **Skrá lykilorð
vefþjónustu** lykilorð innheimtuaðila og **Eyða lykilorði vefþjónustu** fjarlægir það; síðan sýnir aðeins
hvort lykilorð sé geymt.

![Listi lífeyrissjóða í skilagrein](/img/guides/is-is/iceland-skilagrein-pension-funds.png)

![Listi stéttarfélaga í skilagrein](/img/guides/is-is/iceland-skilagrein-unions.png)

![Listi innheimtuaðila í skilagrein](/img/guides/is-is/iceland-skilagrein-collectors.png)

Á síðunni um innheimtuaðila eru þrír dálkar fyrir nýju útgáfu Skilagreinar:

- **Tekur við nýrri útgáfu** sýnir hvort innheimtuaðilinn hafi opnað fyrir nýju útgáfuna.
- **Uppflettislóð** er slóð innheimtuaðilans fyrir nýju útgáfuna. Tóm slóð þýðir að innheimtuaðilinn
  tekur enn eingöngu við skilagreinum sem XML.
- **Rennur út** er dagsetningin sem miðlæga þjónustan gefur upp fyrir færslu innheimtuaðilans, ef hún
  gefur upp dagsetningu.

Ef ekki tekst að lesa miðlægu listana eða þeir eru ógildir (til dæmis tómir, ófullkomnir eða með tvítekið
númer) stöðvast uppflettingin með skýrum skilaboðum og næsta skrefi. Bifröst sýnir aldrei stuttan eða
tóman lista í staðinn. Reyndu **Endurnýja** aftur síðar; ef það mistekst áfram skaltu hafa samband við þjónustuver.

## Færslutegundir nýju útgáfunnar {#entry-types-of-the-new-version}

Biddu aðstoðarmanninn þinn um að telja upp færslutegundir nýju útgáfu Skilagreinar. Fyrir hverja tegund
færðu kóða, lýsingu og hver greiðir (starfsmaður eða launagreiðandi), ásamt gamla eins stafs kóðanum
þar sem hann er til. Tegundirnar K2, M2 og T2 eiga engan gamlan kóða. Skilagreinar sem sendar eru sem XML
nota áfram gömlu kóðana.

:::tip[Dæmi um fyrirmæli]
“Teldu upp færslutegundir nýju útgáfu Skilagreinar og sýndu hverjar eiga gamlan eins stafs kóða.”
:::

## Undirbúa og senda skil {#prepare-and-send-a-return}

[Reiknaðu laun](/iceland/usage/payroll/) fyrst. Bifröst flokkar reiknaðan lífeyri, félagsgjöld, séreign
og önnur sjóðsiðgjöld eftir innheimtuaðila, sjóði og tegund framlags. Hlutur starfsmanns og launagreiðanda
er aðskilinn. Endurreikningur eða bakfærsla launa endurbyggir samtölurnar; ekki bæta sömu iðgjöldum
handvirkt við aftur.

1. Opnaðu **Launaseðilslínur** og afmarkaðu við ár og mánuð. Yfirfarðu sjóð, innheimtuaðila og
   skiptingu framlaga á reiknuðum línum áður en sent er.
2. Berðu þær saman við frádrætti á launaseðlum og mótframlög, þar með taldar bakfærslur. Yfirfarðu
   innheimtuaðila, sjóð, tímabil og greiðsluupplýsingar. Lokuð innheimtutímabil hindra breytingar á
   útreikningi og bakfærslu.

Sendu yfirfarin skil til innheimtuaðila og notaðu prófunarþjónustu hans fyrst. Sendingarheimild og
þjónustuuppsetning innheimtuaðila eru aðskildar frá launaútreikningi. Samþykktu eða hafnaðu
aukagreiðslum sem innheimtuaðilinn skilar. Gerð færslubókar, bókun hennar og greiðsla til lánardrottins eru aðskilin skref;
sending skilagreinar kemur ekki í stað þeirra. Bókun launaseðils skrifar ekkert í bókhaldið.

## Athuga rafræn skil {#check-electronic-coverage}

Áður en dæmin hér að neðan eru notuð þarf aðstoðarmaðurinn að vita hvaða launaár er til skoðunar.
Septemberdæmin eiga við það ár; skiptu sýninúmerum stéttarfélags og innheimtuaðila út fyrir þín eigin.

Biddu aðstoðarmanninn að athuga hvaða stéttarfélög og sjóðir mánaðarins geta tekið við rafrænni
skilagrein. Niðurstaðan sýnir innheimtuaðila og greinir á milli óvirkrar vefþjónustu og sjóðs sem
vantar á lista þjónustunnar. Sjóður sem þegar hefur fengið skil með öðrum hætti er áfram sýnilegur,
en er ekki lengur merktur með ólokin skil. Athugunin sendir enga skilagrein. Sjálfgefið sýnir hún aðeins sjóði sem voru notaðir í mánuðinum; biddu um alla sjóði til að sjá allan listann. Sjá [Fjöldi, sjóðir og prófað dæmi í launum](/iceland/usage/payroll-confirmations/#funds-used-in-the-month).

:::tip[Dæmi um fyrirmæli]
„Hvaða stéttarfélög og sjóðir sem eru notuð í september 2026 geta ekki tekið við rafrænni skilagrein?“
:::

## Flytja út skýrslu fyrir sjóð án rafrænna skila {#export-an-uncovered-funds-report}

Segðu aðstoðarmanninum ár, mánuð, innheimtuaðila og stéttarfélag eða sjóð og biddu um **CSV** eða
**PDF**. Gefðu einnig upp heiti sjóðs ef hann vantar á lista þjónustunnar. Skýrslan les geymdar
framlagsfærslur og sýnir starfsmannanúmer og nöfn, starfshlutföll, iðgjaldastofna, hluta starfsmanns
og launagreiðanda, launakóða og samtölur. Fyrirtæki, sjóður og tímabil koma einnig fram.
Kennitölur eru huldar nema notandinn hafi heimild til launabókunar.

:::tip[Dæmi um fyrirmæli]
„Búðu til skilagrein september 2026 fyrir stéttarfélag 9201 hjá innheimtuaðila 9100 sem PDF og CSV. Ekki senda hana.“
:::

Yfirfarðu skýrsluna og afhentu hana eftir þeirri leið sem samið hefur verið um við sjóðinn.
Útflutningur býr til skrá; hann sendir hana ekki og greiðir engum. Rafræn sending til óvirks
innheimtuaðila er stöðvuð með leiðbeiningum um þennan útflutning. Einnig má keyra iðgjaldaskýrsluna í Business Central.

## Skrá skil með öðrum hætti {#record-delivery-by-other-means}

Eftir afhendingu utan þjónustu innheimtuaðila skaltu biðja aðstoðarmanninn að merkja mánuð þessa
sjóðs sem skilað með öðrum hætti. Staðfestu valinn sjóð og mánuð. Útflutningur einn setur ekki þessa
stöðu og skil eins sjóðs merkja ekki aðra sjóði sama innheimtuaðila sem skilaða.

:::tip[Dæmi um fyrirmæli]
„Merktu september 2026skil stéttarfélags 9201 hjá innheimtuaðila 9100 sem skilað með öðrum hætti. Ég hef afhent skýrsluna utan þjónustu innheimtuaðila.“
:::

Þessi staða læsir útreikningi, bókun og bakfærslu fyrir mánuð innheimtuaðilans. Hún uppfyllir einnig
skilaskoðun þessa sjóðs í [árslokaafstemmingu](/iceland/usage/payroll-year-end/#check-the-payroll-year).

## Opna aftur mánuð sem var skilað með öðrum hætti {#reopen-a-manually-reported-month}

Biddu aðstoðarmanninn að opna aftur mánuð valins sjóðs sem var skilað með öðrum hætti áður en laun
eru leiðrétt. Aðrir sjóðir halda eigin stöðu; annar lokaður sjóður getur enn hindrað leiðréttinguna.
Enduropnun í kerfinu afturkallar ekki skýrslu sem þegar var afhent. Semdu um leiðrétt skil við sjóðinn.

:::tip[Dæmi um fyrirmæli]
„Opnaðu aftur september 2026mánuð stéttarfélags 9201 hjá innheimtuaðila 9100 sem var skilað með öðrum hætti svo við getum leiðrétt laun.“
:::

## Greiða iðgjöld {#pay-the-contributions}

Við mælum með **lánardrottni** sem móttakanda staðgreiðslu, lífeyris og félagsgjalda þegar
aðstoðarmaðurinn [útbýr launafærslubókina](/iceland/usage/payroll/#make-the-journal). Opna stöðu hans má greiða með núverandi
[greiðsluferli Fjárstýringar](/iceland-treasury/payments-and-claims/). Einnig má nota fjárhagsreikning,
en þá myndast ekki opin skuld við lánardrottin. Útflutningur og skráning afhendingar eru aðskilin frá greiðslu.

Skoðunarheimild launa veitir aðgang að athugun rafrænna skila og útflutningi. Skilaheimild launa
veitir aðgang að skráningu skila með öðrum hætti og enduropnun. Sjá [Launaheimildir](/iceland/usage/payroll-access/).

## Staðgreiðslufærslur starfsmanna {#paye-employee-entries}

**Launaseðilslínur** sýna línur staðgreiðslunnar fyrir hvern starfsmann og tímabil: hvað er greitt,
skattstofn, frádrætti og upphæðirnar sem mynda skilin.

![Launaseðilslínur eins starfsmanns fyrir september 2026](/img/guides/is-is/iceland-skilagrein-paye-entries.png)

## Launaseðlar {#print-a-payslip}

Sjá [Launaseðlar](/iceland/usage/payslips/) um PDF og prentun.

Næst skaltu fylgja [Staðgreiðsluskilagrein](/iceland/payroll-withholding-return/) til að yfirfara skattaskilin.

Sjá [Launaseðlar](/iceland/usage/payslips/) fyrir þrjú dæmi og fyrirmæli í réttri röð.
