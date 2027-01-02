---
title: "Reikna, bóka og bakfæra laun"
sidebar_position: 5
description: "Undirbúðu launamánuð, bókaðu samþykkta launaseðla, láttu aðstoðarmanninn útbúa færslubókina og bakfærðu hvorn hlut fyrir sig."
---

# Reikna, bóka og bakfæra laun

Fyrir launafulltrúa og bókara: Bifröst reiknar launaseðla, vistar línur þeirra og byggir mánaðarskilin úr þeim.
Útreikningur, bókun launaseðils og færslubók bókhaldsins eru aðskildar ákvarðanir. Byrjaðu á forskoðun, yfirfarðu fjárhæðirnar og vistaðu
þá launaseðla sem þú hefur samþykkt. Bókun launaseðils læsir honum og breytir engu í bókhaldinu. Aðstoðarmaðurinn útbýr
síðan færslubókina úr þessum launaseðlum. Þú ferð yfir færslubókina og bókar hana. Bakfærsla launaseðils bakfærir ekki færslubókina.

Dæmin nota tilbúinn starfsmann **GUIDE-476-EMP** og skjal **GUIDE-476-SEP**.
Stofnaðu eigin prófunargögn og skiptu sýnireikningum, sjóðsnúmerum og fjárhæðum út fyrir samþykktar forsendur.
Forsendur tímabilsins þurfa þegar að vera tiltækar.

## Áður en þú byrjar {#before-you-start}

Veldu starfsmenn eftir **Nr. starfsmanns** eða nafni. Kennitalan er lesin úr **Kennitala** á
starfsmannaspjaldinu; ekki þarf að setja hana í fyrirmælin. Starfsmenn verða að vera virkir,
án persónuverndarlokunar og með bókunarflokk starfsmanns.

Launatímabilið verður að vera **Opið**. Sæktu skattþrep, mánaðarlegan persónuafslátt og hlutföll
tryggingagjalds áður en reiknað er. Bifröst notar forsendurnar á tímabilinu og fyllir ekki í hlutföll
sem vantar. Sjá [Staðgreiðsluskilagrein](/iceland/payroll-withholding-return/).

Gefðu aðstoðarmanninum forsendur þessa útreiknings: laun og hlunnindi, dagsetningar, starfshlutfall,
starf, hlutdeild í persónuafslætti og yfirfærðan afslátt eða afslátt maka, og lífeyrissjóði og
stéttarfélag ásamt innheimtuaðilum þeirra. Tilgreindu einnig frádráttarmörk og aldursmörk. Gefðu upp
hlutfall í lífeyrissjóð, endurhæfingarsjóð, félagsgjald eða sjóði stéttarfélags þegar það er annað en
sjálfgefið hlutfall innheimtuaðilans eða þegar hann birtir ekkert; sjá
[Hvenær má sleppa hlutfalli](#default-percentages). Alltaf þarf að gefa upp eigið séreignarhlutfall
starfsmannsins. Forsendurnar fylgja beiðninni; engar launauppsetningartöflur gefa hlutföll starfsmanns
eða bókunarval. Sjálfgefið hlutfall kemur frá innheimtuaðilanum.
Hægt er að endurnýta vistaðar forsendur þegar óbókuðum launaseðli er breytt.

Lífeyrissjóðir og stéttarfélög verða að vera í [Skilagrein-listunum](/iceland/usage/skilagrein/).
Yfirfarðu númer sjóða og innheimtuaðila og skráningarupplýsingar þeirra. Sjóði án kennitölu er hafnað.
Sjá [Launaheimildir](/iceland/usage/payroll-access/) um nauðsynleg hlutverk.

## Geyma launaupplýsingar hvers starfsmanns {#employee-payroll-details}

Upplýsingar sem haldast eins milli mánaða, svo sem laun, starfshlutfall, lífeyrissjóður og hlutföll,
séreign, stéttarfélag og félagsgjöld, hlutfall persónuafsláttar og útborgunarreikningur, má geyma á
starfsmanninum í stöðluðum **trúnaðarupplýsingum** Business Central. Hver upplýsing hefur sinn
trúnaðarkóða. Ekki þarf að geyma hlutfall sem fylgir sjálfgefnu hlutfalli innheimtuaðilans; geymdu umsamið
hlutfall sem er annað. [Hvað á að geyma á starfsmanninum](/iceland/usage/payroll-details/#keep-recurring-details)
telur upp hitt.

### Stofna launakóðana {#create-the-payroll-codes}

![Skrefið Laun í uppsetningarleiðsögn Bifröst Ísland](/img/guides/is-is/iceland-payroll-wizard-payroll.png)

1. Veldu **Uppsetningarleiðsögn Íslands** á **Uppsetning Bifröst Ísland**. Veldu **Áfram** í **Uppsetning
   tenginga Bifröst Ísland** þar til þú kemur að skrefinu **Laun**. Sjá [Uppsetning Bifröst Ísland](/iceland/usage/iceland-setup/) um fyrri skrefin.
2. Kveiktu á **Virkja laun?**. Skrefið sýnir tillögur að kóðum með lýsingu, sniði gildis og dæmi.
   Hreinsaðu **Taka með** fyrir kóða sem þú vilt ekki og breyttu tillögu að lýsingu ef þarf.
   **Þegar til** merkir kóða sem fyrirtækið á þegar; fyrirliggjandi kóðum og lýsingum þeirra er haldið.
3. Veldu **Áfram** og **Ljúka**. Bifröst stofnar valda kóða sem vantar og kveikir á launavernd. Ef
   slökkt er á **Virkja laun?** síðar slokknar launaverndin; kóðum og gildum er ekki eytt.

Þú getur líka stofnað kóðana í gegnum aðstoðarmanninn:

1. Biddu aðstoðarmanninn að setja upp trúnaðarkóða launa. Hann sýnir fyrst hve marga kóða vantar og
   telur þá upp, án þess að stofna neitt.

   :::tip[Dæmi um fyrirmæli]
   „Settu upp trúnaðarkóða launa. Sýndu mér fyrst hverjir vantar.“
   :::

2. Staðfestu fjöldann. Aðstoðarmaðurinn stofnar aðeins kóðana sem vantar. Ef annar notandi hefur
   stofnað kóða í millitíðinni er ekkert stofnað og aðstoðarmaðurinn sýnir listann aftur. Þessi leið
   kveikir ekki á launavernd; notaðu skrefið í uppsetningarleiðsögninni til þess.

Nýir kóðar fá lýsingu á tungumáli notandans sem stofnar þá. Til að stofna kóða þarf heimildasamstæðuna
**BIF PAYROLL CALC ori**.

### Launakóðarnir {#the-payroll-codes}

| Kóði | Lýsing | Gildi |
|---|---|---|
| PAY-LAUN | Laun, yfirvinna, hlunnindi og álag | listi, eins og dæmið í leiðsögninni |
| PAY-FRADR | Fastur frádráttur og kröfur | listi, eins og dæmið í leiðsögninni |
| PAY-AVINN | Áunnar uppbætur og losun þeirra | listi, eins og dæmið í leiðsögninni |
| PAY-HLUTF | Starfshlutfall | tala 0–100, til dæmis `100` |
| PAY-ISAT | Atvinnugreinanúmer | 5 tölustafir innan gæsalappa, til dæmis `"62010"` |
| PAY-ISTARF | Starfsnúmer | 4 tölustafir innan gæsalappa, til dæmis `"2512"` |
| PAY-FRA | Upphaf ráðningar | dagsetning innan gæsalappa, til dæmis `"2026-01-01"` |
| PAY-TIL | Lok ráðningar | dagsetning innan gæsalappa |
| PAY-SJOD | Sjómannadagar | heiltala 0–31 |
| PAY-TRYGG | Flokkur tryggingagjalds | `"General"` eða `"Seamen"` |
| PAY-REIKN | Reiknað endurgjald | `true` eða `false` |
| PAY-FJAR | Fjársýsluskattur | `true` eða `false` |
| PAY-ROUND | Námundun | `"krona"` |
| PAY-BANKI | Útborgunarreikningur | kóði bankareiknings innan gæsalappa, til dæmis `"BANK-1"` |
| PAY-AFSL | Hlutfall, flutningur og makafrádráttur persónuafsláttar | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-LIFMK | Mörk frádráttar lífeyrisiðgjalda | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-ALDUR | Aldursmörk lífeyris | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-LIFE | Lífeyrissjóður, séreign og starfsendurhæfing | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-FELAG | Stéttarfélag, félagsgjöld og sjóðir atvinnurekanda | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-ORLOF | Orlofsprósenta, aðferð og bankareikningur | samsett gildi, eins og dæmið í leiðsögninni |
| PAY-SKJAL | Númer launaskjals | texti innan gæsalappa |
| PAY-BOKDT | Bókunardagur launa | dagsetning innan gæsalappa |
| PAY-GRDDT | Greiðsludagur launa | dagsetning innan gæsalappa |
| PAY-TIDNI | Launatíðni | `"monthly"`, `"weekly"` eða `"biweekly"` |
| PAY-FJARV | Fjarvistir með launameðferð | listi, eins og dæmið í leiðsögninni |
| ORL-YEAR | Fyrsti mánuður orlofsárs | mánuður 1–12 |
| ORL-METHOD | Aðferð ávinnslu | `"days"` eða `"pay"` |
| ORL-DAYS | Orlofsdagar á ári | dagar, 24–30 |
| ORL-DAYH | Klukkustundir á orlofsdag | klukkustundir |
| ORL-PCT | Starfshlutfall orlofs | yfir 0, að hámarki 100 |
| ORL-FRAC | Hlutfall orlofstímabils | yfir 0, að hámarki 1 |
| ORL-RATE | Taxti orlofstíma | krónur á klukkustund |
| ORL-SAL | Mánaðarleg dagvinnulaun | krónur |
| ORL-DIV | Deilitala dagvinnu | klukkustundir, til dæmis `167.94` |
| ORL-ERMOD | Aðferð launatengdra gjalda | `"payslip"`, `"percent"` eða `"none"` |
| ORL-ERPCT | Hlutfall launatengdra gjalda | prósenta, 0 eða meira |
| ORL-REV | Endurmat orlofsskuldbindingar | mánaðarlega eða við árslok |
| ORL-END | Mánuður endurmats | mánuður 1–12 |
| ORL-TAKEN | Teknir orlofstímar | klukkustundir, 0 eða meira |
| ORL-NEG | Heimila neikvæða orlofsstöðu | `true` eða `false` |
| ORL-OPEN | Upphafsstaða orlofstíma | klukkustundir, 0 eða meira |
| ORL-POST | Bóka upphafsskuldbindingu | `true` eða `false` |
| ORL-CARRY | Yfirfærðir orlofstímar | klukkustundir, 0 eða meira |
| ORL-LAPSE | Niðurfelldir orlofstímar | klukkustundir, 0 eða meira |
| ORL-TERM | Gera upp orlof við starfslok | `true` eða `false` |

Fyrir lista eða samsett gildi skaltu afrita dæmið sem kóðinn sýnir í skrefinu **Laun** í
leiðsögninni og breyta tölunum.

### Skrá gildi starfsmanns {#enter-employee-values}

1. Opnaðu starfsmannaspjaldið og veldu **Trúnaðarupplýsingar**.
2. Bættu við línu fyrir hvern kóða sem þú notar og skráðu gildið í **Lýsing**. Gildi sem er lengra en
   ein lína heldur áfram í næstu línu með sama kóða; línurnar eru lesnar í röð og skeyttar saman.

![Trúnaðarupplýsingar með tilbúnum launum og starfshlutfalli](/img/iceland/payroll-guide/is-is/confidential-information.png)

### Nota upplýsingarnar í útreikningi {#use-employee-values}

1. Biddu aðstoðarmanninn um að lesa **Trúnaðarupplýsingar** fyrir valið **Nr. starfsmanns** áður en
   reiknað er. Lestur krefst **BIF PAYROLL VIEW ori** eða **BIF PAYROLL CALC ori**, auk staðlaðra
   lesheimilda Business Central. Aðstoðarmaðurinn sameinar brot úr **Lýsing** í hækkandi
   **Línunr.** röð fyrir hvern kóða og notar síðan fyrirliggjandi kóðaskilgreiningar til að tengja
   hvern kóða við viðeigandi reikniforsendu. Sjá [Launakóðarnir](#the-payroll-codes) og dæmin í
   uppsetningarleiðsögninni.

   :::tip[Dæmi um fyrirmæli]
   „Lestu trúnaðarupplýsingar launa fyrir starfsmann GUIDE-476-EMP og notaðu skilgreiningar launakóðanna til að tengja gildin við reikniforsendur. Ef lestri er hafnað skaltu biðja mig um gildin. Staðfestu dagsetningar og skjalnúmer við mig áður en þú forskoðar september 2026. Reiknaðu aðeins ef þú hefur launaútreikningsheimild; ekki vista launaseðil.“
   :::

2. Hvort aðstoðarmaðurinn getur lesið trúnaðarupplýsingar launa fyrir starfsmann fer bæði eftir
   uppsettri Bifröst Foundation-útgáfu og launaheimildum notandans. Í sumum uppsetningum er lestri
   hafnað fyrir alla notendur, líka notendur með VIEW eða CALC. Ef lestri er hafnað skaltu gefa gildin
   þegar aðstoðarmaðurinn biður um þau. Ekki reyna aftur með þvingaðri beiðni.
3. Yfirfarðu gildin og staðfestu dagsetningar og skjalnúmer tímabilsins. Gefðu þær forsendur sem
   vantar samkvæmt [Áður en þú byrjar](#before-you-start). Aðstoðarmaðurinn sendir lesin eða uppgefin
   gildi í útreikninginn; útreikningurinn sækir ekki sjálfur trúnaðarlínurnar.
4. Biddu um [forskoðun](#preview-a-payslip). Útreikningur krefst **BIF PAYROLL CALC ori**. Lestur
   með VIEW veitir ekki útreikningsheimild: tilraun til útreiknings með VIEW eitt og sér er hafnað
   og enginn launaseðill er stofnaður.

### Hvenær má sleppa hlutfalli {#default-percentages}

Innheimtuaðili getur birt sjálfgefin hlutföll fyrir sjóði sína í nýju útgáfunni hjá sér. Þegar hann gerir
það má sleppa þessum hlutföllum í beiðninni:

- hlut starfsmanns og hlut launagreiðanda í skyldulífeyrissjóð;
- hlut launagreiðanda í séreign;
- framlagi í endurhæfingarsjóð;
- félagsgjaldi stéttarfélags;
- framlagi launagreiðanda í sjóði stéttarfélags.

Alltaf þarf að gefa upp sjóðinn eða stéttarfélagið og innheimtuaðilann. Eigið séreignarhlutfall
starfsmannsins, stofnar og skattgildi koma aldrei úr sjálfgefnu gildi.

| Hvað er í beiðninni | Hvað útreikningurinn gerir |
|---|---|
| Hlutfall, líka 0 | Notar hlutfallið sem er gefið upp. Ef það er annað en sjálfgefið hlutfall innheimtuaðilans kemur það fram í svarinu til upplýsingar. |
| Fjárhæð fyrir séreignarframlag launagreiðanda eða sjóð stéttarfélags | Notar fjárhæðina í stað hlutfalls. Ekkert sjálfgefið hlutfall er notað. |
| Hvorugt, og innheimtuaðilinn birtir sjálfgefið hlutfall | Notar sjálfgefið hlutfall innheimtuaðilans. |
| Hvorugt, og ekkert sjálfgefið hlutfall er til | Hafnar útreikningnum, segir hvaða hlutfall vantar og hvers vegna, til dæmis að ekki tókst að lesa frá innheimtuaðilanum eða að hann birtir ekkert fyrir sjóðinn. Ekkert er vistað. |

Endurhæfingarsjóður eða sjóður stéttarfélags án hlutfalls og fjárhæðar telst ekki lengur vera 0.
Gefðu upp 0 ef nota á 0.

Hlutfall sem er geymt í **Trúnaðarupplýsingum** er aðeins notað þegar aðstoðarmaðurinn sendir það. Það telst
þá gefið upp í beiðninni.

Sjálfgefin hlutföll hafa aðeins verið prófuð gegn hermi innheimtuaðila, ekki gegn raunverulegum
innheimtuaðila.

### Hver má sjá og breyta upplýsingunum {#who-can-see-payroll-details}

Þegar laun eru virk þarf **BIF PAYROLL VIEW ori** eða **BIF PAYROLL CALC ori** til að lesa
trúnaðarupplýsingar starfsmanns, og **BIF PAYROLL CALC ori** til að breyta þeim eða launakóðunum,
líka við þvingaða breytingu.
Notendur þurfa einnig staðlaðar heimildir Business Central fyrir trúnaðarupplýsingar; stöðluðu
heimildasamstæðunni **Confidential - Edit** er ekki hægt að úthluta í Business Central á netinu. Notanda
án launaheimildasamstæðnanna er synjað þegar hann opnar **Trúnaðarupplýsingar** og honum sagt hvaða
heimildasamstæðu hann á að biðja um. Töflusýn bilanagreiningar, aðrar viðbætur og útflutningur
stillingapakka geta farið fram hjá þessari lesvernd. Sjá [Launaheimildir](/iceland/usage/payroll-access/).

Um orlofsrétt, tíma og skuldbindingu, sjá
[Reikna orlofstíma og orlofsskuldbindingu](/iceland/usage/vacation-accrual/).

## Forskoða launaseðil {#preview-a-payslip}

1. Biddu aðstoðarmanninn um forskoðun án vistunar og tilgreindu starfsmann, mánuð og reikniforsendur.

   :::tip[Dæmi um fyrirmæli]
   „Forskoðaðu september 2026 fyrir starfsmann GUIDE-476-EMP, skjal GUIDE-476-SEP, bókunardag 30. september og greiðsludag 1. október. Atvinnugrein 62010, starf 2512 og útborgunarreikningur GUIDE-BANK. Mánaðarlaun 700.000 kr.; fullt starf; 100% persónuafsláttur án yfirfærðs afsláttar eða afsláttar maka. Lífeyrissjóður 9101 hjá innheimtuaðila 9100: starfsmaður 4%, launagreiðandi 11,5%; séreignarsjóður 9301 hjá innheimtuaðila 9300: starfsmaður 4%, launagreiðandi 2%. Stéttarfélag 9201 hjá innheimtuaðila 9100: félagsgjöld 0,7%. Frádráttarmörk lífeyris 4% samtrygging og 4% séreign; aldursmörk 16–70. Notaðu skattþrep og afslátt tímabilsins. Engin orlofsuppsöfnun. Ekki vista.“
   :::

2. Yfirfarðu stuttu samantektina. Fyrir hvern starfsmann sem útreikningurinn breytir sýnir
   aðstoðarmaðurinn samtölur tekna, frádráttar og launakostnaðar launagreiðanda, útborgun,
   staðgreiðslu og hvað breyttist. Forskoðun skilar útreikningi án þess að vista seðla eða bóka færslur.
3. Biddu aðstoðarmanninn um allar línur forskoðunarinnar þegar þú þarft að yfirfara heildarlaun,
   skattstofn, lífeyri, félagsgjöld, persónuafslátt og launatengd gjöld línu fyrir línu.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu sömu forskoðun september 2026 fyrir GUIDE-476-EMP aftur með öllum línum launaseðilsins. Ekki vista.“
   :::

Fjárhæðir eru námundaðar í heilar krónur. Skattur er námundaður í hverju þrepi áður en fjárhæðir eru
lagðar saman. Tryggingagjaldsstofn inniheldur mótframlag launagreiðanda í samtryggingu og séreign.
Skattskyld hlunnindi hækka viðeigandi stofna en verða ekki að útborguðum launum: skráðu þau einu sinni
með fjárhæð sem er ekki neikvæð.

## Fjársýsluskattur {#financial-activities-tax}

Taktu fjársýsluskatt með í launaútreikningi fyrir starfsmenn fjármálafyrirtækis sem er
fjársýsluskattsskylt. Hlutfallið kemur frá Skattinum með forsendunum sem eru vistaðar á
launatímabilinu; þú sendir ekki sérstakt hlutfall með útreikningnum. Ef hlutfall vantar á tímabilið
er útreikningnum hafnað. Ljúktu við [forsendur tímabilsins](#before-you-start) áður en reynt er aftur.

1. Biddu aðstoðarmanninn að taka fjársýsluskatt með fyrir starfsmanninn og nota yfirfarnar launaforsendur.

   :::tip[Dæmi um fyrirmæli]
   „Reiknaðu septemberlaun fyrir E0003 með fjársýsluskatti. Notaðu yfirfarnar forsendur og sýndu gjald launagreiðanda. Ekki bóka.“
   :::

2. Yfirfarðu launatengdu línuna **Fjársýsluskattur** á
   [vistaða launaseðlinum](#review-saved-payslips); samantekt útreikningsins sýnir hana aðeins innan
   samtölu launakostnaðar. Stofninn er laun og hlunnindi sem eru skráð
   í Laun; gjaldið er sá stofn margfaldaður með hlutfalli tímabilsins, námundað í heilar krónur.
   Stofninn birtist einnig sem upplýsingalína. Gjaldið hækkar launakostnað launagreiðanda og
   lækkar ekki útborgun starfsmanns eða fer í annan útreikningsstofn.
3. Til að skoða vistaða fjárhæð skaltu biðja aðstoðarmanninn um launakostnað starfsmannsins fyrir mánuðinn.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu launakostnað E0003 fyrir september, þar á meðal fjársýsluskatt, og sýndu gjaldið aðskilið frá tryggingagjaldi.“
   :::

[Launakostnaður](/iceland/usage/payroll-cost/) sýnir fjársýsluskatt sérstaklega.
[Launaseðillinn](/iceland/usage/payslips/) sýnir gjaldið þegar gjöld launagreiðanda eru sýnd.
Bókun launaseðilsins velur engan reikning. Þegar aðstoðarmaðurinn [útbýr færslubókina](#make-the-journal) skaltu gefa fjársýsluskatti eigin kostnaðarreikning og viðtakanda. Við mælum
með lánardrottni svo hægt sé að greiða skuldina síðar úr Fjárstýringu; fjárhagsreikningur er áfram valkostur.

Mánaðarlegt [staðgreiðsluskil](/iceland/payroll-withholding-return/) inniheldur reiknaða fjárhæð.
Árlegt [Launaframtal](/iceland/usage/payroll-year-end/#export-launaframtal) inniheldur viðeigandi **stofnreiti**, ekki
sérstakan reit fyrir þetta reiknaða gjald.

## Reikna mánuðinn {#calculate-the-month}

1. Biddu aðstoðarmanninn að vista yfirfarinn útreikning fyrir valinn starfsmann eða starfsmannahóp.

   :::tip[Dæmi um fyrirmæli]
   „Vistaðu yfirfarinn útreikning september 2026 fyrir GUIDE-476-EMP sem GUIDE-476-SEP með sömu forsendum. Ekki bóka.“
   :::

2. Yfirfarðu stuttu samantektina. Aðeins starfsmenn sem seðlar breyttust hjá birtast, hver með
   samtölur tekna, frádráttar og launakostnaðar launagreiðanda, útborgun, staðgreiðslu og hvað
   breyttist: línur sem bættust við, breyttust eða voru fjarlægðar og útborgun fyrir og eftir.
   Vistun endurreiknar einnig staðgreiðslu og skil til innheimtuaðila úr línunum; hún sendir ekkert
   og bókar ekkert.
3. Til að sjá allar vistaðar línur skaltu [skoða vistaða launaseðla](#review-saved-payslips) eða opna
   **Launaseðilslínur**, afmarkaðar eftir ári, mánuði og starfsmanni.

Hver starfsmaður kemur einu sinni fyrir í hverri reiknibeiðni. Hægt er að reikna mánuð fyrir marga
starfsmenn; yfirfarðu fjöldann sem skilað er og seðla sem var sleppt. Endurreikningur sama skjals og
bókunardagsetningar skiptir út línunum í stað þess að bæta þeim við aftur.

Seinni launaseðill sama starfsmanns í sama mánuði notar uppsafnaðan skattstofn, dregur frá þegar
reiknaða staðgreiðslu og notar einn mánaðarlegan persónuafslátt. Haltu hlutdeild, yfirfærðum afslætti og
afslætti maka óbreyttum. Ef fyrri seðli er breytt þarf einnig að endurreikna þann seinni.

## Skoða vistaða launaseðla {#review-saved-payslips}

Samantekt útreiknings sýnir ekki línur launaseðilsins. Til að yfirfara hverja línu skaltu biðja um
vistuðu launaseðlana. Þú getur lesið þá eftir mánuði, starfsmanni, númeri launaseðils eða stöðu
(óbókaðir, bókaðir eða bakfærðir). Lesturinn breytir engu.

1. Biddu aðstoðarmanninn að sýna vistaða launaseðla starfsmannsins fyrir mánuðinn með öllum línum.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu vistaða launaseðla GUIDE-476-EMP fyrir september 2026 með öllum línum og samtölum tekna, frádráttar, launakostnaðar, staðgreiðslu og útborgunar.“
   :::

2. Biddu aðstoðarmanninn um einn launaseðil eftir númeri þegar þú veist það.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu vistaðan launaseðil GUIDE-476-SEP með öllum línum.“
   :::

3. Biddu aðstoðarmanninn um óbókaða launaseðla mánaðarins áður en þú bókar þá.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu alla óbókaða vistaða launaseðla fyrir september 2026 með útborgun og staðgreiðslu.“
   :::

Hver lína sýnir lýsingu og fjárhæð, stofn og hlutfall þar sem við á og þann lífeyrissjóð,
stéttarfélag eða innheimtuaðila sem hún tilheyrir. Kennitala kröfuhafa er falin. Svarið inniheldur
aðeins þá starfsmenn sem þú hefur heimild til að sjá; ef starfsmenn mánaðarins eru margir les
aðstoðarmaðurinn seðlana í skömmtum.

Svarið sýnir líka hvaðan hvert hlutfall í lífeyrissjóð, endurhæfingarsjóð og til stéttarfélags kom: úr
beiðninni eða sjálfgefið frá innheimtuaðilanum, og þá daginn sem það var lesið. **Launaseðilslínur** sýna það sama í
**Uppruni hlutfalls** og dálkunum við hliðina; sjá [Launaseðilslínur](/help/iceland/paye-employee-entries/).
Prentaður launaseðill og PDF-skjal sýna ekki upprunann.

Til að prenta eða senda launaseðil skaltu nota
[Launaseðla](/iceland/usage/payslips/).

## Safna áunninni samningsbundinni uppbót {#accrue-an-agreed-bonus}

Ákveddu launaárið og notaðu þær forsendur útreiknings sem þú hefur þegar yfirfarið.

1. Ákveddu uppbótina, starfsmanninn, ársfjárhæðina og fjölda ávinnsluskipta áður en laun eru reiknuð.
2. Biddu aðstoðarmanninn að taka ávinnslu mánaðarins með í útreikningi starfsmannsins. Notaðu sama
   uppbótarkóða allt árið, til dæmis **DESEMBERUPPBOT** fyrir desemberuppbót eða
   **ORLOFSUPPBOT** fyrir orlofsuppbót.

   :::tip[Dæmi um fyrirmæli]
   „Safnaðu desemberuppbót upp á 106.000 kr. yfir tólf mánuði fyrir E0003. Taktu ávinnslu janúar með í launaútreikningnum og sýndu áunna fjárhæð og stöðu. Ekki bóka.“
   :::

Þetta er valfrjálst. Notaðu ávinnslu þegar þú vilt dreifa kostnaði við samningsbundna uppbót á þá
mánuði sem hún ávinnst. Fjárhæð og tímabil koma úr samningnum; Bifröst velur þau ekki.
Ávinnsla er utan útborgunar og allra stofna skatts, lífeyris, félagsgjalda og orlofs. Hún er ekki greiðsla uppbótar.

Mánaðarleg fjárhæð er námunduð í heilar krónur. Síðasta ávinnslan tekur afganginn svo samtalan
verði samþykkt ársfjárhæð, án þess að safna umfram hana. Fyrir 106.000 kr. yfir tólf
ávinnsluskipti eru fyrstu ellefu 8.833 kr. og það síðasta 8.837 kr.

### Greiða uppbót og leysa upp áunna stöðu {#pay-and-release-a-bonus}

1. Biddu aðstoðarmanninn að taka uppbótina með sem venjuleg laun í greiðslumánuðinum, í þá stofna skatts,
   lífeyris, félagsgjalda og annarra gjalda sem samningurinn kveður á um, og leysa upp áunna stöðu
   sama uppbótarkóða.

   :::tip[Dæmi um fyrirmæli]
   „Greiddu desemberuppbót E0003 upp á 106.000 kr. og leystu upp áunna stöðu hennar. Notaðu sama uppbótarkóða og venjulega launastofna. Sýndu greiðslu, upplausn, mismun og eftirstöðvar áður en bókað er.“
   :::

2. Farðu yfir greidda fjárhæð, uppleysta stöðu, mismun þeirra og eftirstöðvar áður en þú bókar.

Upplausnin notar stöðuna sem hefur áunnist fyrir starfsmanninn og uppbótarkóðann á árinu. Bakfærðir
launaseðlar eru undanskildir og upplausn lækkar stöðuna ekki niður fyrir núll. Mismunur á greiddri
fjárhæð og upplausn er leyfður og sýndur; kannaðu hann í stað þess að gera ráð fyrir að fjárhæðirnar stemmi.
Endurreiknaðu síðari launaseðla ef eldri útreikningur breytist.

Ávinnslan helst á launaseðlinum. Þegar aðstoðarmaðurinn [útbýr færslubókina](#make-the-journal) skaltu gefa hverjum uppbótarkóða skuldareikning. Ávinnsla og
upplausn verða launakostnaður á móti þeirri skuld. Yfirfærsla myndar enga færslubókarlínu. Hvort upphafsstaða fer í færslubókina er ákvörðun bókarans. Bakfærsla launaseðils bakfærir ekki þá færslubók.
Sjá [áunna uppbótarstöðu í Launakostnaði](/iceland/usage/payroll-cost/#accrued-bonus-balances).

## Breyta óbókuðum launaseðli {#change-an-unposted-payslip}

1. Biddu aðstoðarmanninn að bæta uppbótarlínu við óbókaða launaseðilinn. Yfirfarðu endurreiknaðar samtölur.

   :::tip[Dæmi um fyrirmæli]
   „Bættu 10.000 kr. launauppbót við óbókaðan GUIDE-476-SEP hjá GUIDE-476-EMP, með sömu meðferð skatts, lífeyris, félagsgjalda og tryggingagjalds og mánaðarlaunin. Endurreiknaðu samtölur.“
   :::

2. Biddu aðstoðarmanninn að breyta uppbótarlínunni. Yfirfarðu endurreiknaðar samtölur.

   :::tip[Dæmi um fyrirmæli]
   „Breyttu uppbótinni á GUIDE-476-SEP hjá GUIDE-476-EMP í 15.000 kr.; haltu öðrum forsendum og endurreiknaðu.“
   :::

3. Biddu aðstoðarmanninn að fjarlægja uppbótarlínuna. Yfirfarðu endurreiknaðar samtölur.

   :::tip[Dæmi um fyrirmæli]
   „Fjarlægðu uppbótina af GUIDE-476-SEP hjá GUIDE-476-EMP og endurreiknaðu.“
   :::

4. Biddu aðstoðarmanninn að endurreikna gjaldgenga óbókaða launaseðla úr vistuðum forsendum.

   :::tip[Dæmi um fyrirmæli]
   „Endurreiknaðu alla óbókaða launaseðla starfsmanns GUIDE-476-EMP fyrir september 2026 úr vistuðum forsendum. Sýndu fjölda unninna seðla og seðla sem var sleppt.“
   :::

Línur halda auðkenni sínu við breytingar. Breyting á einum reit heldur öðrum óbreyttum. Viðbót á línu
sem er þegar til er hafnað nema sérstaklega sé beðið um að uppfæra hana. Við fulla endurnýjun þurfa
allar forsendur að fylgja aftur; hlutfall sem þá er sleppt er lesið úr núgildandi sjálfgefnu hlutfalli innheimtuaðilans. Skjalanúmer og bókunardagsetning haldast föst við breytingu á seðli.
Að minnsta kosti ein tekju- eða hlunnindalína verður að vera eftir; eyðing alls útreiknings er sérstakt val.
Ekki er hægt að breyta bókuðum eða bakfærðum seðli. Lokuð staðgreiðslu- eða innheimtutímabil hindra einnig breytingar.

### Hvað verður um hlutföllin {#percentages-when-recalculated}

Óbókaður launaseðill heldur hlutföllum sínum og uppruna þeirra þegar hann er endurreiknaður eða annarri
línu er breytt. Ef sjálfgefið hlutfall innheimtuaðila hefur breyst síðan kemur það fram í svarinu og seðillinn
heldur eldra hlutfallinu.

| Breyting | Hlutfall sem er notað |
|---|---|
| Þú gefur upp nýtt hlutfall | Það sem þú gefur upp. |
| Þú skiptir öllum launaseðlinum út | Hlutfallið sem er gefið upp, annars núgildandi sjálfgefið hlutfall innheimtuaðilans. |
| Þú skiptir um sjóð, stéttarfélag eða innheimtuaðila | Sjálfgefið hlutfall frá þeim eldri helst ekki. Sjálfgefið hlutfall þess nýja er lesið; ef það er ekki til er útreikningnum hafnað þar til þú gefur upp hlutfall. Hlutfall sem þú gafst upp áður helst þar til þú gefur upp nýtt. |
| Þú breytir gildi í **Trúnaðarupplýsingum** | Engin áhrif fyrr en aðstoðarmaðurinn sendir nýja gildið. |
| Þú reiknar nýjan mánuð | Hlutfallið sem er gefið upp, annars núgildandi sjálfgefið hlutfall innheimtuaðilans. |

Launaseðlar sem voru vistaðir fyrir þessa útgáfu halda tölum sínum við endurreikning, líka framlag í
endurhæfingarsjóð eða sjóð stéttarfélags sem taldist 0.

**Dæmi með tilbúnum tölum:** launaseðill fyrir september var vistaður með 4% sjálfgefnu hlutfalli innheimtuaðila.
Innheimtuaðilinn breytir síðan hlutfallinu í 4,5%. Endurreikningur september notar áfram 4% og svarið segir að
sjálfgefna hlutfallið sé nú 4,5%. Launaseðill fyrir október notar 4,5% ef ekkert hlutfall er gefið upp.

## Eyða útreikningi {#delete-a-calculation}

1. Biddu aðstoðarmanninn að eyða tilgreindum óbókuðum útreikningi eftir að þú hefur staðfest númerið.

   :::tip[Dæmi um fyrirmæli]
   „Eyddu óbókuðum útreikningi GUIDE-476-SEP hjá GUIDE-476-EMP fyrir september 2026 og endurreiknaðu samtölur.“
   :::

Þetta fjarlægir vistaðan útreikning og endurreiknar viðkomandi samtölur. Það bakfærir ekki bókun.
Notaðu bakfærsluferlið hér fyrir neðan fyrir bókaðan launaseðil.

## Bóka launaseðla {#post-payslips}

Bókun læsir launaseðlunum sem þú hefur samþykkt. Hún breytir engu í bókhaldinu: engin færslubók, engar fjárhagsfærslur og engar færslur lánardrottna eða starfsmanna. Laun halda engu færslubókarnúmeri og athuga ekki hvort færslubók sé til. Reikningar og viðtakendur eru valdir í næsta kafla, þegar aðstoðarmaðurinn útbýr færslubókina.

Staðgreiðslu- og innheimtutímabil verða að vera opin. Bókaðan launaseðil er ekki lengur hægt að breyta eða eyða með útreikningi. Endurtekin beiðni bókar sama seðil ekki aftur.

1. Biddu aðstoðarmanninn að bóka yfirfarna launaseðla og láta bókhaldið ósnert.

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu yfirfarinn launaseðil GUIDE-476-SEP hjá GUIDE-476-EMP fyrir september 2026. Læstu aðeins launaseðlinum. Ekki stofna eða bóka færslubók og ekki greiða.“
   :::

2. Yfirfarðu línur launaseðilsins. Þær eru bókaðar og bókhaldið er óbreytt.

   ![Bókaðar launaseðilslínur, afmarkaðar við bókuð og óbakfærð laun](/img/iceland/payroll-guide/is-is/posted-payslip-lines.png)

## Útbúa færslubók úr launaseðlunum {#make-the-journal}

Þegar launaseðlarnir eru bókaðir les aðstoðarmaðurinn þá og útbýr eina jafnaða færslubók. Þú ferð yfir hana og bókar hana með venjulegri bókun færslubókar í Business Central. Laun bóka ekki færslubókina og geyma hana ekki.

Bókarinn ákveður:

- kostnaðarreikninga fyrir laun, tryggingagjald, mótframlag lífeyris, aðra sjóði launagreiðanda, mótbókun hlunninda og fjársýsluskatt
- viðtakendur fyrir staðgreiðslu, tryggingagjald, lífeyri, stéttarfélög, kröfuhafa og annan frádrátt
- skuldareikninga fyrir ávinnslu uppbóta og orlof
- hvort upphafsstaða orlofs eða ávinnslu fer í færslubókina; yfirfærsla myndar enga línu
- færslubókina og keyrsluna

Fyrir staðgreiðslu, tryggingagjald, lífeyri, stéttarfélög og aðrar fjárhæðir sem greiddar eru síðar mælum við með **lánardrottni** sem viðtakanda. Aðeins opna stöðu lánardrottins er síðar hægt að greiða í greiðslubunka í Bifröst Ísland Fjárstýringu. Fjárhagsreikningur virkar líka, en þá birtist fjárhæðin ekki sem opin skuld.

Áður en línum er bætt við fer aðstoðarmaðurinn yfir tvo staði. Hann leitar að skjalanúmeri launaseðilsins í bókuðum fjárhagsfærslum. Hann leitar líka í valinni færslubók og keyrslu að dröglínum með sama skjalanúmeri. Ef annar hvor staðurinn er þegar með samsvörun stöðvar aðstoðarmaðurinn og sýnir þær færslur svo þú getir stemmt þær af. Hann bætir ekki við, skiptir ekki út og endurnúmerar ekki. Þetta er yfirferð aðstoðarmannsins. Hún er ekki sérstaða sem launakerfið framfylgir.

1. Biddu aðstoðarmanninn að útbúa færslubókina úr bókaða launaseðlinum og stöðva ef skjalanúmerið er þegar til.

   :::tip[Dæmi um fyrirmæli]
   „Út frá bókuðum launaseðli GUIDE-476-SEP skaltu útbúa færslubók í sniði LAUN, keyrslu SEPT. Áður en þú bætir við línum skaltu leita að skjali GUIDE-476-SEP í bókuðum fjárhagsfærslum og í dröglínum keyrslu SEPT í LAUN. Ef annar hvor staðurinn er þegar með skjalið skaltu stöðva og sýna þær færslur. Ekki bæta við, breyta eða endurnúmera. Að öðrum kosti skaltu nota fjárhagsreikning 8710 fyrir laun, 8720 fyrir tryggingagjald, 8730 fyrir mótframlag lífeyris, 8750 fyrir aðra sjóði launagreiðanda og 8780 fyrir mótbókun hlunninda. Notaðu lánardrottin GUIDE-RSK fyrir staðgreiðslu og tryggingagjald, GUIDE-9100 fyrir innheimtuaðila 9100 og GUIDE-9300 fyrir innheimtuaðila 9300. Notaðu skjalanúmer launaseðilsins og bókunardagsetningu hans. Sýndu færslubókina og staðfestu að debet jafnist á við kredit. Ekki bóka hana.“
   :::

2. Biddu aðstoðarmanninn að sýna færslubókina áður en þú bókar hana.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu óbókaðar færslubókarlínur fyrir skjal GUIDE-476-SEP í færslubók LAUN, keyrslu SEPT, með reikningum, fjárhæðum og hvort debet jafnist á við kredit.“
   :::

   ![Óbókuð færslubók, jöfnuð, áður en hún er bókuð](/img/iceland/payroll-guide/is-is/unposted-journal.png)

   Sýnidæmið notar skuldareikninga í fjárhag fyrir frádrátt og launatengd gjöld og starfsmannareikning
   fyrir útborguð laun. **Staða alls** í færslubókinni er núll. Reikningar og bunki eru aðrir en í
   dæminu um fyrirmæli; veldu eigin yfirfarna reikninga og viðtakendur.

3. Biddu aðstoðarmanninn að bóka yfirfarna færslubók. Þetta er venjuleg bókun færslubókar. Hún breytir ekki launaseðlinum.

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu yfirfarna færslubók LAUN, keyrslu SEPT, fyrir skjal GUIDE-476-SEP. Ekki breyta launaseðlinum.“
   :::

Annar frádráttur þarf eigin viðtakanda. Krafa þriðja aðila getur notað lánardrottin með sömu kennitölu og kröfuhafinn. Kröfu- og greiðandatilvísanir eiga heima á færslu lánardrottinsins. Greiddu skuldina með venjulegu ferli fyrir **Greiðslur til lánardrottna**. Gerð færslubókarinnar greiðir ekki lánardrottni og kallar ekki á innheimtuaðila.

Starfsmaður getur einnig tekið við frádrætti. Nefndu þann starfsmann sem viðtakanda og, þegar fyrirframgreiðsla er jöfnuð, skjalið sem á að jafna við. Færslubókin stofnar starfsmannafærslu fyrir viðtakandann. Hún gerir fjárhæðina ekki sjálfkrafa að greiðslu til lánardrottins. Yfirfarðu færslur beggja starfsmanna. Launaseðillinn sjálfur lækkar aðeins útborgun. Hann jafnar ekki fyrirframgreiðsluna.

## Greiða útborguð laun {#pay-the-net-salaries}

Opin staða starfsmanns fyrir útborgun kemur úr bókaðri færslubók, ekki úr bókun launaseðilsins. Eftir að færslubókin er bókuð skaltu biðja aðstoðarmanninn að undirbúa launagreiðsluna í gegnum **Fjárstýringu**. Sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/) og [Greiðslubunkar í banka](/help/iceland-treasury/bank-payment-batches/).

## Leiðrétta launaseðil og færslubók {#reverse-a-posted-payslip}

Leiðrétting launa og leiðrétting bókhalds eru tvö skref. Hvorugt athugar hitt. Bakfærðu launaseðilinn í launum. Farðu með færslubókina sérstaklega, eftir því í hvaða af þessum þremur stöðum hún er.

Ef engin færslubók var útbúin er engin bakfærsla í bókhaldi.

Ef færslubók var útbúin en er ekki enn bókuð skaltu finna hana og yfirfara. Leiðréttu eða fjarlægðu úreltar dröglínur hennar í venjulegu Business Central áður en ný færslubók er útbúin. Aldrei bóka úrelt drög bara til að bakfæra þau.

Ef færslubókin er bókuð skaltu bakfæra hana sérstaklega með hefðbundinni bakfærsluaðgerð Business Central.

Áður en launaseðill er bakfærður skaltu opna aftur staðgreiðslu- eða innheimtutímabil sem hefur verið skilað. Seðillinn verður að vera bókaður og ekki þegar bakfærður. Bakfærslan lítur ekki á fjárhaginn, svo færslubók sem vantar, er enn í drögum, er bókuð eða þegar bakfærð hindrar hana aldrei.

1. Biddu aðstoðarmanninn að bakfæra aðeins launaseðilinn.

   :::tip[Dæmi um fyrirmæli]
   „Bakfærðu bókaðan launaseðil GUIDE-476-SEP hjá GUIDE-476-EMP fyrir september 2026 sem GUIDE-476-SEPR, dagsettan 30. september 2026. Bakfærðu aðeins launaseðilinn. Ekki bakfæra eða breyta færslubók. Sýndu niðurstöðuna.“
   :::

2. Yfirfarðu tengdan neikvæðan seðil og endurreiknaðar samtölur skila. Neikvæði seðillinn jafnar upprunalegar launafjárhæðir. Dagsetningin sem þú gefur gildir fyrir neikvæða seðilinn. Hún bakfærir ekki bókhaldsfærslur.

3. Biddu aðstoðarmanninn að fara með færslubókina eftir stöðunni sem hún er í.

   :::tip[Dæmi um fyrirmæli]
   „Færslubók GUIDE-476-SEP í LAUN, keyrslu SEPT, er enn óbókuð og launaseðillinn hefur verið bakfærður. Sýndu dröglínurnar. Ekki bóka þær. Ég leiðrétti eða fjarlægi úreltu línurnar áður en ný færslubók er útbúin.“
   :::

   :::tip[Dæmi um fyrirmæli]
   „Bakfærðu bókaðar fjárhagsfærslur skjals GUIDE-476-SEP með hefðbundinni bakfærsluaðgerð Business Central. Ekki breyta launaseðlinum.“
   :::

Misheppnuð bakfærsla launaseðils gengur til baka í launagögnunum. Að opna skil staðbundið aftur afturkallar ekki skil sem hafa verið send yfirvaldi. Eftir bakfærslu skaltu reikna leiðréttan launaseðil ef þörf er á, bóka þann seðil og útbúa síðan nýja færslubók.

Eyðingardæmið er valkostur við bókun launaseðils. Vistaðu yfirfarinn útreikning aftur áður en bókunardæminu er fylgt. Næst: [staðgreiðsluskil](/iceland/payroll-withholding-return/), [Skilagrein](/iceland/usage/skilagrein/), [árslok launa](/iceland/usage/payroll-year-end/) og [prentun launaseðla](/iceland/usage/payslips/).
