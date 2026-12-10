---
title: Afturkalla víddaleiðréttingu
sidebar_label: Afturkalla leiðréttingu
sidebar_position: 2
description: Athugaðu hvort hægt sé að afturkalla víddaleiðréttingu, endurheimtu fyrri víddir og yfirfarðu færslurnar og leiðréttingarsöguna.
---

Notaðu þessar leiðbeiningar til að endurheimta víddirnar sem færslur höfðu fyrir víddaleiðréttingu með Bifröst. Afturköllun setur gömlu víddirnar aftur á línurnar sem voru skráðar í leiðréttingunni. Hún bakfærir ekki upprunalegu bókunina og breytir ekki fjárhæðum, reikningum, dagsetningum eða fylgiskjalsnúmerum.

Til að finna og leiðrétta færslur skaltu byrja á [Finna og leiðrétta víddir á bókuðum færslum](./correct-dimensions.md).

## Athuga hvort hægt sé að afturkalla {#check-whether-undo-is-possible}

1. Biddu aðstoðina að sýna leiðréttingarsöguna fyrir leiðréttingarnúmerið, með gömlu og nýju víddunum á línum þess. Athugaðu fyrirtæki, ástæðu og færslurnar áður en þú velur leiðréttinguna.
2. Athugaðu að leiðréttingin sé ekki lengur í keyrslu, hafi skráðar línur og hafi ekki þegar verið afturkölluð. Bakgrunnsleiðrétting sem mistókst getur hafa lokið nokkrum lotum; hægt er að afturkalla þær skráðu breytingar.
3. Athugaðu að línurnar séu enn til og hafi enn víddirnar sem voru skráðar sem niðurstaða leiðréttingarinnar. Síðari leiðrétting eða bókun sem breytti línu kemur í veg fyrir afturköllun. Yfirfarðu línurnar sem synjunin nefnir; afturkallaðu síðari leiðréttingu fyrst ef það á við eða undirbúðu nýja leiðréttingu.
4. Athugaðu [heimildir og bókunartímabil](./correct-dimensions.md#before-you-start). Afturköllun krefst fulls heimildasafns Bifröst vídda. Ef einhver skráð lína er utan leyfilegs bókunartímabils er allri afturkölluninni hafnað og engu breytt.
5. Yfirfarðu synjanir vegna læstra vídda. Breytingu á vídd sem er á öðrum hvorum læsta lista víddaleiðréttinga er hafnað. Læst vídd eða víddargildi í gömlu víddunum kemur líka í veg fyrir endurheimt. Biddu ábyrgan kerfisstjóra að yfirfara viðeigandi takmörkun; ekki er hægt að hnekkja henni við afturköllun.


![Fyrir afturköllun hefur æfingafærslan víddina GUIDEAREA með gildinu NORTH. Berðu þetta saman við leiðréttingarsöguna hjá aðstoðinni.](/img/guides/is-is/dimensions-undo-correction-before.png)

## Afturkalla og sannreyna {#undo-and-verify}

1. Biddu aðstoðina að afturkalla valið leiðréttingarnúmer og tilgreindu ástæðuna. Ef beiðninni er hafnað skaltu lesa skýringuna og leysa úr henni áður en þú reynir aftur.
2. Geymdu nýja leiðréttingarnúmerið sem kemur til baka fyrir afturköllunina. Upprunalega leiðréttingin er merkt afturkölluð og afturköllunin hefur eigin leiðréttingarsögu. Upprunalega færslan er varðveitt.
3. Opnaðu færslusíðuna í Business Central sem þú notaðir til að yfirfara leiðréttinguna. Síaðu eftir sömu færslunúmerum eða fylgiskjalsnúmeri. Endurnýjaðu síðuna og opnaðu **Víddir** á færslunum.
4. Berðu endurheimtu víddirnar saman við gömlu gildin í upprunalegu leiðréttingarsögunni. Athugaðu líka viðeigandi bókaða skjalhausa og línur. Yfirfarðu viðeigandi greiningarsýnir ef fjárhagsfærslum var breytt.
5. Biddu aðstoðina að sýna báðar leiðréttingarnar. Staðfestu að sú upprunalega sé afturkölluð og að nýja færslan tilgreini leiðréttinguna sem hún afturkallaði, með réttum línum og endurheimtum gildum.

![Eftir afturköllun er víddalisti æfingafærslunnar aftur tómur.](/img/guides/is-is/dimensions-undo-correction-restored.png)

Leiðréttingarsaga Bifröst er lesin með aðstoðinni. Síðan **Víddaleiðréttingar** frá Microsoft sýnir aðra leiðréttingarsögu og birtir ekki þessar færslur.

Afturköllun er sjálf leiðrétting. Ef þú þarft síðar að afturkalla hana skaltu nota nýja leiðréttingarnúmerið og yfirfara sömu skilyrði aftur. Til að gera aðra breytingu skaltu fara aftur í [Finna og leiðrétta víddir á bókuðum færslum](./correct-dimensions.md).


## Dæmi um fyrirmæli {#example-prompts}

Notaðu leiðréttingarnúmerið sem kom til baka þegar þú framkvæmdir leiðréttinguna. Athugaðu upprunalegu gildin áður en þú biður um afturköllun.

- **Athuga hvort hægt sé að afturkalla:** „Sýndu sögu og línur víddaleiðréttingarinnar fyrir GUIDE-D31, með gömlu og nýju víddunum.“
- **Afturkalla og sannreyna (endurheimta fyrri víddir):** „Afturkallaðu víddaleiðréttinguna fyrir GUIDE-D31. Ástæðan er að endurheimta víddirnar eins og þær voru fyrir úthlutun þjálfunarkostnaðar.“
- **Afturkalla og sannreyna (staðfesta báðar færslur):** „Sýndu upprunalegu leiðréttinguna fyrir GUIDE-D31 og afturköllun hennar og staðfestu hvaða víddir eru nú á færslum fyrir GUIDE-D31.“
