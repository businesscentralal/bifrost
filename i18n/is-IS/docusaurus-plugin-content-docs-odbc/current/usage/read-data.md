---
title: "Lesa gögn úr uppsprettu"
sidebar_position: 2
---

Þessar leiðbeiningar eru fyrir þá sem nota aðstoðarmann eða samþættingu til að lesa ytri gögn. Byrjaðu á uppsprettu sem kerfisstjóri hefur samþykkt og skýrri spurningu um þau gögn sem þú þarft.

## Sækja afmarkað gagnasafn

1. Spurðu hvaða ODBC-uppsprettur séu tiltækar. Veldu uppsprettu eftir kóða og lýsingu; uppspretta á listanum getur enn verið læst eða ófullkomlega uppsett.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða ytri gagnagrunna getur þú lesið fyrir mig og er einhver þeirra læstur?“

   :::

2. Prófaðu valda tengingu ef staða hennar er óljós. Skoðaðu töflur og dálka áður en þú velur hvað á að lesa.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér töflurnar og dálkana í GUIDE-STOCK gagnagrunninum áður en þú lest nokkuð.“

   :::

3. Tilgreindu nauðsynlega dálka og afmörkun og biddu um fáar línur. Notaðu síur með stikum í gegnum aðstoðarmann eða samþættingu í stað þess að setja innslátt notanda beint í fyrirspurn.

   :::tip[Dæmi um fyrirmæli]

   „Lestu id-dálkinn fyrir fyrstu tvær línurnar í töflunni í GUIDE-STOCK gagnagrunninum.“

   :::

4. Athugaðu merkingu dálka, eininga og dagsetninga í uppsprettunni. Gögnin koma úr ytri gagnagrunninum og verða ekki sjálfkrafa að færslum í Business Central.

   :::tip[Dæmi um fyrirmæli]

   „Lestu tvær línur úr birgðatöflunni í GUIDE-STOCK, taktu saman auðkennin og segðu mér hvort þetta sé allur listinn.“

   :::

5. Athugaðu hvort niðurstaðan hafi verið stytt. Hámark lína getur valdið því að aðeins hluti gagnanna skili sér. Þrengdu afmörkun eða sæktu annan afmarkaðan hluta áður en þú dregur ályktun.

## Litlar og stórar niðurstöður {#small-and-large-results}

Lítil niðurstaða kemur beint í svari aðstoðarmannsins. Stærri niðurstaða, eða niðurstaða sem þú biður um að geyma sem skrá, kemur þess í stað sem tilvísun í tímabundna skrá sem er varðveitt í Business Central.

1. Biddu aðstoðarmanninn um þær línur sem þú þarft. Við lítinn lestur birtast línurnar beint í svarinu.

   :::tip[Dæmi um fyrirmæli]

   „Lestu id-dálkinn fyrir fyrstu tvær línurnar í töflunni í GUIDE-STOCK gagnagrunninum.“

   :::

2. Biddu aðstoðarmanninn um að geyma stærri niðurstöðu sem skrá þegar þú vilt senda hana í síðara skref eða fara yfir hana í heild. Svarið sýnir þá tilvísun í skrána en ekki línurnar.

   :::tip[Dæmi um fyrirmæli]

   „Lestu allar línurnar í birgðatöflunni í GUIDE-STOCK og geymdu niðurstöðuna sem skrá. Segðu mér hvort hún hafi verið of stór til að geyma.“

   :::

3. Biddu aðstoðarmanninn um að segja þér hvort niðurstaðan hafi verið stytt. Kerfisstjóri setur mörk fyrir niðurstöðu í svari og hámark lína fyrir hverja uppsprettu. Niðurstaða yfir mörkum svars verður að tilvísun í skrá; niðurstaða umfram hámark lína er skorin af og svarið segir frá því.

   :::tip[Dæmi um fyrirmæli]

   „Lestu nokkrar línur úr birgðatöflunni í GUIDE-STOCK. Gætu fleiri línur passað en þú sýndir mér? Segðu mér hvað ég ætti að gera næst.“

   :::

4. Biddu aðstoðarmanninn um að geyma nákvæma textaskrá þegar þú þarft gögnin sem JSON-, XML- eða CSV-texta fyrir annað kerfi. Þetta á við þegar gagnagrunnurinn sjálfur býr textann til, í einum dálki. Skráin geymir þá nákvæmlega þann texta sem gagnagrunnurinn bjó til, íslenskir stafir meðtaldir, og engu er bætt við eða endurraðað. Annars er niðurstaðan geymd sem línur og dálkar.

   :::tip[Dæmi um fyrirmæli]

   „Láttu GUIDE-STOCK gagnagrunninn sjálfan búa til einn JSON-texta með númeri og lýsingu fyrstu tíu varanna og geymdu þann texta óbreyttan sem JSON-skrá. Segðu mér hvort eitthvað hafi verið skorið af.“

   :::

   Ef niðurstaðan er skorin af er skráin samt geymd nema þú biðjir um annað, og svarið segir að hún hafi verið skorin af. Skráin geymir þá aðeins hluta textans. Ef ófullkomin skrá gagnast þér ekki skaltu biðja um að fá eingöngu heila niðurstöðu: afskorinni niðurstöðu er þá hafnað og ekkert er geymt.

Sumar niðurstöður eru of stórar jafnvel fyrir skrá. Aðstoðarmaðurinn segir þá að ekki sé hægt að skila niðurstöðunni. Þrengdu afmörkun, veldu færri dálka eða skiptu beiðninni í minni lestra. Local SQL Agent skilar að hámarki um 8 MiB í hverju svari, hvort sem niðurstaðan kemur í svarinu eða sem skrá; þetta er hámark miðlarans, ekki fastur línufjöldi. Stærri niðurstöðu er hafnað sem of stórri: biddu um færri línur, færri eða styttri dálka eða lestu í síðum. Fyrir töflulistann skaltu þrengja nafnasíuna.

Þegar þú þarft allar línurnar skaltu biðja aðstoðarmanninn um að lesa niðurstöðuna í síðum eftir lykli og geyma hana sem eina CSV-skrá. Lykillinn er dálkur sem er ólíkur í hverri línu og aldrei tómur; heiltöludálkur er öruggasti kosturinn. Fyrirspurnin verður að raða línunum eftir þessum sama dálki, lægsta gildi fyrst. Ef lykillinn er heiltala athugar Business Central röðina og lestri í rangri röð er hafnað. Ef lykillinn er texti eða GUID er ekki hægt að athuga röðina og röng röðun getur orðið til þess að línur vanti án þess að villa birtist. Þegar lestri er hafnað er engin skrá geymd. Svarið gefur upp fjölda síðna og lína. Skráin má vera að hámarki 25 MB.

:::tip[Dæmi um fyrirmæli]

„Lestu allar línurnar í birgðatöflunni í GUIDE-STOCK í síðum eftir id-dálkinum, raðað eftir id frá lægsta gildi, og geymdu þær sem eina CSV-skrá. Segðu mér hve margar línur þú last og hvort röðin hafi verið athuguð.“

:::

- Síðurnar sýna ekki stöðuna á einu augnabliki. Ef línur breytast meðan á lestri stendur geta samtölur og línur ekki stemmt. Fyrir tölur sem verða að stemma skaltu aðeins biðja um lokuð gögn, til dæmis bókað tímabil.
- Ef lykillinn er texti eða GUID segir svarið að röðin hafi ekki verið athuguð. Þá geta línur vantað þótt lestrinum hafi lokið. Gakktu úr skugga um að fyrirspurnin raði eftir lyklinum, lægsta gildi fyrst, og berðu fjölda lína saman við talningu í uppsprettunni. Notaðu heiltölulykil ef taflan hefur slíkan.
- Langur lestur getur tekið lengri tíma en aðstoðarmaðurinn bíður. Ef ekkert svar berst skaltu líta svo á að lestrinum sé ólokið og biðja aftur, eða skipta honum í minni lykilbil.
- Fyrir heilar töflur, sögu eða meira en 25 MB skaltu nota Origo Data Migration.

Tilvísun í skrána er tímabundin. Aðeins sá sem keyrði lesturinn getur notað hana, í sama fyrirtæki. Hún er uppurin þegar síðara skref nýtir hana, þannig að ekki er hægt að opna hana í annað sinn, og ónotaðri tilvísun er eytt við reglulega hreinsun tímabundinna skráa í Business Central. Biddu aftur um gögnin ef þú þarft þau síðar. Ekki nota tilvísunina sem skjalasafn. Valkvæði Azure-gámurinn fyrir flutning er aðskilinn frá tímabundnum niðurstöðum í Business Central.

Aðstoðarmenn geta skoðað uppsetningu uppsprettu, prófað tengingu, lesið lýsigögn og keyrt lesfyrirspurnir. Breyting á **Eingöngu lestur** veitir aðstoðarmanni ekki skrifaðgang.

## Texti í gömlum NAV- og Business Central-reitum {#text-in-old-nav-and-business-central-fields}

Þegar uppspretta er NAV- eða Business Central-gagnagrunnur eru minnispunktar og annar texti oft geymdur í BLOB-reitum, reitategund sem geymir hrá bæti en ekki læsilegan texta.

1. Biddu aðstoðarmanninn um að lesa þá minnispunkta eða textadálka sem þú þarft. Fyrir NAV- eða Business Central-uppsprettu koma þeir sjálfkrafa sem læsilegur texti, íslenskir stafir meðtaldir.

   :::tip[Dæmi um fyrirmæli]

   „Lestu vörunúmer og minnispunkta fyrstu fimm varanna úr NAV-prufugagnagrunninum. Sýndu minnispunktana sem læsilegan texta.“

   :::

2. Biddu aðstoðarmanninn um hráa gildið í staðinn ef þú vilt sjá geymd gögn án umbreytingar.

   :::tip[Dæmi um fyrirmæli]

   „Lestu minnispunkta fyrstu vörunnar í NAV-prufugagnagrunninum aftur, en sýndu mér hráa geymda gildið í staðinn.“

   :::

3. Segðu aðstoðarmanninum hvaða dálkar geyma texta og á hvaða textasniði þegar sjálfvirk greining á ekki við, til dæmis þegar íslenskir stafir birtast rangt.

   :::tip[Dæmi um fyrirmæli]

   „Lestu minnispunkta fyrstu vörunnar í NAV-prufugagnagrunninum sem Windows-texta og varðveittu íslenska stafi.“

   :::

Fyrir aðra gagnagrunna er ekkert umbreytt, jafnvel þótt þú biðjir um það: BLOB-dálkur kemur eins og hann er geymdur. Aðeins tvíundardálkum er umbreytt; venjulegir textadálkar koma eins og þeir eru í öllum gagnagrunnum.

## Þegar niðurstaða inniheldur of mikinn texta

Þú gætir séð: „Niðurstaða fyrirspurnarinnar inniheldur of mikinn texta til að hægt sé að leita að vistuðum leyndarmálum innan tímamarka.“ Bifröst hafnar allri niðurstöðunni þegar öryggisathugunin nær ekki að ljúka í tæka tíð. Ekkert úr þeirri niðurstöðu er skilað eða vistað. Myndir og önnur tvíundargildi af venjulegri stærð verða ekki fyrir áhrifum.

Minnkaðu umfang fyrirspurnarinnar og reyndu aftur:

- Biddu um færri línur.
- Veldu færri dálka.
- Slepptu dálkum sem innihalda langan texta.
- Skiptu fyrirspurninni í minni hluta eftir lykli eða dagsetningu.

## Úrræðaleit

| Það sem birtist | Hvað á að athuga |
| --- | --- |
| Uppspretta ekki tiltæk | Staðfestu kóða uppsprettunnar og heimildir þínar. Spurðu kerfisstjóra hvort hún sé læst. |
| Sannprófun uppsetningar mistekst | Opnaðu [spjald uppsprettu](/help/odbc/odbc-source/), lagfærðu tilgreint atriði og sannreyndu aftur. |
| Sannprófun tekst en tenging mistekst | Athugaðu Windows-þjónustuna, relay-aðgang, netaðgang, aðgangsupplýsingar og samsvarandi stillingar miðlara. Staðbundin sannprófun prófar þetta ekki. |
| Rekill eða DSN finnst ekki | Fáðu kerfisstjóra til að athuga uppsettan rekil og kerfis-DSN sem þjónustunotandinn hefur aðgang að. |
| Tafla eða dálkur er ekki tiltækur | Endurnýjaðu lýsigögn og athugaðu uppsprettu og gagnagrunnsheimildir. Þjónustunotandi getur haft annan aðgang en innskráður notandi. |
| Fyrirspurn hafnað | Biddu um eina lesfyrirspurn með studdum stikum. Gagnagrunnsheimildir verða einnig að takmarka skrif. |
| Of margar línur eða tímamörkum náð | Þrengdu afmörkun, veldu færri dálka og biddu um færri línur. Hærra gildi á uppsprettu hækkar ekki mörk miðlarans. |
| Tegund gagnagrunns er óþekkt | Athugaðu niðurstöðu tengiprófunar sérstaklega. Óþekkt tegund ein og sér þýðir ekki að tenging hafi mistekist. |
| Fyrri greining er úrelt | Prófaðu tenginguna aftur eftir breytingu á stillingum. Skoðaðu endurnýjaðar upplýsingar á spjaldi uppsprettunnar. |

Sendu kerfisstjóra kóða uppsprettu, tíma og örugga samantekt villunnar. Ekki hafa lykilorð, tengistrengi, lykla eða fyrirspurnarniðurstöður með persónuupplýsingum í þjónustubeiðnum.

Næst: kerfisstjórar geta yfirfarið [uppsetningu ODBC-uppspretta](setup.md); notendur geta afmarkað spurninguna betur og endurtekið lítinn lestur, eða [notað ODBC-gögn í verkferlum](use-in-playbooks.md).

## Dæmi um fyrirspurnir

Sláðu þetta inn hjá aðstoðarmanninum þegar ODBC hefur verið sett upp. Skiptu út lýsingu uppsprettunnar fyrir þá sem kerfisstjórinn gaf þér.

- **Sækja afmarkað gagnasafn:** "Sýndu mér töflurnar og dálkana í GUIDE-STOCK gagnagrunninum áður en þú lest nokkuð."
- **Sækja afmarkað gagnasafn (lítill lestur):** "Lestu id-dálkinn fyrir fyrstu tvær línurnar í töflunni í GUIDE-STOCK gagnagrunninum."
- **Litlar og stórar niðurstöður (stytt):** "Lestu nokkrar línur úr birgðatöflunni í GUIDE-STOCK. Gætu fleiri línur passað en þú sýndir mér? Segðu mér hvað ég ætti að gera næst."
- **Litlar og stórar niðurstöður (geymt sem skrá):** "Lestu allar línurnar í birgðatöflunni í GUIDE-STOCK og geymdu niðurstöðuna sem skrá. Segðu mér hvort hún hafi verið of stór til að geyma."
- **Litlar og stórar niðurstöður (nákvæm textaskrá):** "Láttu GUIDE-STOCK gagnagrunninn sjálfan búa til einn JSON-texta með númeri og lýsingu fyrstu tíu varanna og geymdu þann texta óbreyttan sem JSON-skrá. Segðu mér hvort eitthvað hafi verið skorið af."
- **Texti í gömlum NAV- og Business Central-reitum:** "Lestu vörunúmer og minnispunkta fyrstu fimm varanna úr NAV-prufugagnagrunninum. Sýndu minnispunktana sem læsilegan texta."
- **Texti í gömlum NAV- og Business Central-reitum (hrátt gildi):** "Lestu minnispunkta fyrstu vörunnar í NAV-prufugagnagrunninum aftur, en sýndu mér hráa geymda gildið í staðinn."
- **Texti í gömlum NAV- og Business Central-reitum (textasnið):** "Lestu minnispunkta fyrstu vörunnar í NAV-prufugagnagrunninum sem Windows-texta og varðveittu íslenska stafi."
