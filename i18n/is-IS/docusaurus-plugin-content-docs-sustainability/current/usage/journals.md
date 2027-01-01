---
id: journals
title: "Sjálfbærnifærslubækur"
sidebar_position: 2
description: "Undirbúðu sjálfbærnifærslubókarlínur, athugaðu og forskoðaðu þær, bókaðu eftir yfirferð og fjarlægðu óbókaðar línur."
---

# Sjálfbærnifærslubækur

Hér lærir þú að undirbúa losun til bókunar, yfirfara væntanlegar færslur og staðfesta niðurstöðuna í Business Central. Aðstoðarmaðurinn vinnur með stöðluðu sjálfbærnifærslubókina. Þú ferð yfir sömu keyrslu á síðunni **Færslubók fyrir sjálfbærni**. Ljúktu fyrst við [uppsetningu og úthlutun heimilda](../index.md#before-you-start) og undirbúðu [reikninga og flokka](./emissions-and-goals.md#maintain-categories-and-accounts).

## Undirbúðu keyrsluna {#prepare-the-batch}

1. Veldu sniðmát og keyrslu færslubókarinnar. Biddu aðstoðarmanninn um að stofna keyrsluna ef þörf krefur. Notaðu færslubók sem er ekki ítrekunarbók.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu keyrslu GUIDE475 undir sniðmáti sjálfbærnidagbókar TSTTMPL ef hún er ekki til.“
   :::

2. Undirbúðu bókunardag, bókunarreikning, mælieiningu og lýsingu fyrir hverja línu. Skýr lýsing hjálpar þér að finna niðurstöðuna síðar.
3. Veldu eina leið til að skrá losun: skráðu CO2, CH4 og N2O beint eða tilgreindu inntak sem formúla reikningsflokksins notar, svo sem eldsneyti, rafmagn eða vegalengd. Ekki nota báðar leiðir í sömu línu.
4. Biddu aðstoðarmanninn um að bæta línunum við valda keyrslu.

   :::tip[Dæmi um fyrirmæli]
   „Bættu einni línu í sjálfbærnidagbók með sniðmátinu TSTTMPL, keyrslu GUIDE475, fyrir reikning GUIDE475 þann 10. desember 2026 með 120 kWh af rafmagni og lýsingunni GUIDE475 rafmagn á skrifstofu.“
   :::

5. Notaðu **Leit** til að opna **Færslubók fyrir sjálfbærni**, veldu keyrsluna og yfirfarðu dagsetningar, reikninga, magn og lýsingar. Gættu þess að hver lína sé aðeins til einu sinni. Notaðu fylgiskjalsnúmer í samræmi við númeraröð keyrslunnar.

![Óbókuð dæmilína í færslubók fyrir sjálfbærni](/img/guides/is-is/sustainability-journals-journal.png)

Ef sömu línum er bætt við aftur verða til fleiri línur. Ef svar berst ekki skaltu skoða keyrsluna áður en þú biður um að bæta línunum við aftur.

### Bæta við mörgum línum úr skrá í tímabundinni geymslu {#add-many-lines-from-a-staged-file}

Þegar línurnar eru margar getur samþættingin sett þær í JSON-skrá í tímabundinni geymslu og sent auðkenni hennar í stað línanna sjálfra. Hver færsla tilgreinir reitina sem hún setur á línuna, þar á meðal reiti eins og tegund skjals og viðbótarreiti. Bókunardagur og reikningur eru nauðsynlegir. Eins og í stökum línum inniheldur færsla annaðhvort gildi fyrir losun, vatn eða úrgang eða inntak fyrir formúlu, aldrei hvort tveggja. Víddir í færslu koma í stað sjálfgefinna vídda reikningsins.

Allar færslur eru athugaðar áður en nokkru er bætt við. Ef einni færslu er hafnað er engu bætt við, svarið nefnir færsluna og reitinn og skráin er geymd. Eftir kall sem tekst er skránni eytt, svo hún getur ekki bætt sömu línunum við tvisvar. Einnig má skila línunum sem bætt var við sem skrá í tímabundinni geymslu.

## Athugaðu og leiðréttu {#check-and-correct}

1. Biddu aðstoðarmanninn um að athuga alla keyrsluna.

   :::tip[Dæmi um fyrirmæli]
   „Athugaðu allar línur í keyrslunni GUIDE475 í sniðmátinu TSTTMPL og segðu mér hvaða línur eru með villur og hvað þarf að leiðrétta.“
   :::

2. Lestu allar línuvillur sem koma fram. Leiðréttu reikning, dagsetningu eða útreikningsinntak sem villan nefnir í færslubókinni. Þú getur líka fjarlægt ranga óbókaða línu og bætt við réttri línu í staðinn.
3. Athugaðu keyrsluna aftur þar til hún er tilbúin. Tóm keyrsla er ekki tilbúin til bókunar.

Athugun bókar ekkert og breytir ekki færslubókinni. Þegar athugun tekst getur þú haldið áfram í forskoðun. Yfirfarðu forskoðunina áður en þú staðfestir bókun.

## Forskoðaðu niðurstöðuna {#preview-the-result}

1. Biddu aðstoðarmanninn um að forskoða bókun fyrir sama sniðmát og sömu keyrslu.

   :::tip[Dæmi um fyrirmæli]
   „Forskoðaðu bókun keyrslunnar GUIDE475 í sniðmátinu TSTTMPL. Sýndu væntanlegar sjálfbærnifærslur, samtölur þeirra og fjölda lína sem ég þarf að staðfesta.“
   :::

2. Yfirfarðu sjálfbærnifærslurnar og samtölurnar í svarinu. Berðu reikninga, bókunardagsetningar og magn saman við línurnar sem þú ætlaðir að bóka.
3. Skráðu fjölda færslubókarlína sem forskoðunin tilgreinir. Þennan fjölda staðfestir þú þegar þú biður aðstoðarmanninn um að bóka.
4. Ef eitthvað er rangt skaltu leiðrétta færslubókina, athuga hana og forskoða aftur.

Forskoðunin notar bókunarvinnslu Business Central án þess að vista færslurnar sem hún sýnir. Færslubókin helst óbókuð. Niðurstaða forskoðunar berst aðstoðarmanninum. Hún er ekki bókuð færsla sem hægt er að fletta upp í sjálfbærnifærslum.

## Staðfestu bókun og yfirfarðu færslur {#confirm-posting-and-review-the-ledger}

1. Gættu þess að þú hafir sérstaka heimild til að bóka sjálfbærnifærslur. Full viðhaldsheimildasamstæða forritsins veitir ein og sér ekki bókunarheimild.
2. Biddu aðstoðarmanninn um að bóka keyrsluna sem þú yfirfórst og staðfestu línufjöldann úr forskoðuninni.

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu keyrsluna GUIDE475 í sniðmátinu TSTTMPL með staðfestum línufjölda 1 og sýndu mér síðan bókuðu sjálfbærnifærslurnar á reikningi GUIDE475.“
   :::

3. Ef fjöldinn hefur breyst er bókun hafnað. Yfirfarðu keyrsluna og forskoðaðu hana aftur áður en þú staðfestir nýja fjöldann.
4. Opnaðu **Sjálfbærnifærslur** þegar bókun hefur tekist. Afmarkaðu við bókunardag og reikning og berðu lýsingar og magn saman við forskoðunina.
5. Farðu aftur í **Færslubók fyrir sjálfbærni** og athugaðu þær línur sem eftir eru í keyrslunni.

![Bókaðar dæmifærslur afmarkaðar við sjálfbærnireikninginn](/img/guides/is-is/sustainability-journals-ledger.png)

Bókun stofnar færslur. Endurtekin beiðni afturkallar þær ekki. Ef bókuð færsla er röng skaltu fara yfir staðlaða bakfærslu með þeim sem ber ábyrgð á bókun. Eyðing óbókaðrar línu leiðréttir ekki bókaða færslu.

## Fjarlægðu óbókaðar línur {#remove-unposted-lines}

1. Opnaðu keyrsluna og finndu línurnar sem á að fjarlægja.
2. Biddu aðstoðarmanninn um að fjarlægja aðeins þær línur úr viðkomandi sniðmáti og keyrslu.

   :::tip[Dæmi um fyrirmæli]
   „Fjarlægðu línu 20000 úr keyrslunni GUIDE475 í sniðmátinu TSTTMPL og láttu aðrar línur vera óbreyttar.“
   :::

3. Yfirfarðu keyrsluna aftur. Völdu línurnar eru fjarlægðar en hinar haldast óbreyttar.
4. Athugaðu og forskoðaðu aftur áður en þú bókar þær línur sem eftir eru.

Ef valið inniheldur línu utan valinnar keyrslu er því hafnað og keyrslan helst óbreytt. Fjarlæging óbókaðra lína bókar ekkert og eyðir ekki bókuðum færslum.

Næst: [skoðaðu losun og framvindu markmiða](./emissions-and-goals.md) eða fylgdu [notkunardæmunum](../user-scenarios.md).
