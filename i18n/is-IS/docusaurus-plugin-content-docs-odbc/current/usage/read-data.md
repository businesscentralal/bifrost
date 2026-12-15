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

   :::tip[Dæmi um fyrirmæli]

   „Lestu nokkrar línur úr birgðatöflunni í GUIDE-STOCK. Gætu fleiri línur passað en þú sýndir mér? Segðu mér hvað ég ætti að gera næst.“

   :::

Stórar niðurstöður geta komið sem tilvísun í tímabundna skrá. Láttu aðstoðarmann eða samþættingu sækja hana með tiltækum aðgerðum. Ekki nota tilvísunina sem varanlegt skjalasafn. Valkvæði Azure-gámurinn fyrir flutning er aðskilinn frá tímabundnum niðurstöðum í Business Central.

Aðstoðarmenn geta skoðað uppsetningu uppsprettu, prófað tengingu, lesið lýsigögn og keyrt lesfyrirspurnir. Breyting á **Eingöngu lestur** veitir aðstoðarmanni ekki skrifaðgang.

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

Næst: kerfisstjórar geta yfirfarið [uppsetningu ODBC-uppspretta](setup.md); notendur geta afmarkað spurninguna betur og endurtekið lítinn lestur.
