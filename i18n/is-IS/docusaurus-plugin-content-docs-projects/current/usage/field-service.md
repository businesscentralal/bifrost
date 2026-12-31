---
title: "Vettvangsheimsóknir og eftirfylgni"
sidebar_position: 3
---

Þessi leiðbeining er fyrir þá sem undirbúa bíl tæknimanns, skrá heimsókn og koma eftirfylgni til verkefnisstjóra. Tæknimaðurinn skráir heimsóknina í gegnum aðstoðarmann sinn og skrifstofan yfirfer niðurstöðurnar í Business Central.

## Undirbúa tæknimann

1. Settu upp forða tæknimanns með tímaskýrslum, eiganda og samþykkjanda. Forði sem skráir vinnustundir í heimsókn ætti að nota klukkustundir sem mælieiningu.
2. Veittu tæknimanninum réttindi fyrir vettvangsþjónustu og skrifstofunni réttindi til að viðhalda uppsetningu og vinna úr notkun.
3. Í [Uppsetningu verkefna](/help/projects/projects/) virkjar þú **Vettvangsþjónustu og bíl** ásamt sviðunum fyrir tímaskýrslur og notkun sem vinnan krefst. Virkjaðu **Eftirfylgnibeiðnir** ef tæknimenn eiga að biðja um viðbótarvinnu.
4. Yfirfarðu vinnutegund ferðar, forða fyrir kílómetra, námundun tíma og hve gamlar tímaskráningar mega vera. Ákveddu hvort hefja megi heimsókn á verkhluta án áætlunarlínu fyrir tæknimanninn.

## Setja upp bílinn

1. Stofnaðu staðsetningu í Business Central fyrir birgðir bílsins og hólf ef þeirra er þörf.
2. Veldu **Uppsetning** og síðan **Uppsetning tæknimanna** á [síðunni **Bifröst**](/help/foundation/bifrost/). Bættu við forðanúmeri tæknimannsins og **Staðsetningarkóða bíls**.
3. Veldu **Sjálfgefinn hólfkóða** ef hólf eru notuð á staðsetningu bílsins. Hólfið þarf að tilheyra þeirri staðsetningu.
4. Gakktu úr skugga um að nauðsynlegar vörur séu í bílnum. Áfylling birgða fer fram með venjulegum birgðaaðgerðum, til dæmis millifærslupöntun.

Sjá [Uppsetningu tæknimanna](/help/projects/technician-setup/) um reiti og réttindi. Án bíluppsetningar er enn hægt að skrá heimsóknir og stundir en ekki taka vörur úr bílnum í gegnum aðstoðarmanninn.

:::tip[Dæmi um fyrirmæli]
„Sýndu staðsetningu bílsins sem er uppsett fyrir tæknimann GUIDE-TECH.“
:::

![Uppsetning tæknimanns með staðsetningu bíls](/img/guides/is-is/projects-field-service-technician-setup.png)

## Val á forða {#choosing-the-resource}

Hægt er að tilgreina forða sérstaklega fyrir heimsóknir, vörur skráðar úr bíl, undirritun viðskiptavinar, heimsóknarskýrslur og eftirfylgnibeiðnir. Innskráður notandi þarf að vera eigandi tímaskýrslna forðans. Óþekktum forða eða forða annars eiganda er hafnað.

Þegar enginn forði er valinn gildir sama regla um skráningu heimsókna og vara, birgðir í bíl, eftirfylgnibeiðnir og dagskrá tæknimannsins, og þegar notandinn stofnar eigin tímaskýrslu:

1. Forðinn í reitnum **Forðanr.** í [notandauppsetningu Bifröst](/help/foundation/bifrost-user-setup-editor/) er notaður.
2. Ef reiturinn er auður eða vísar á forða sem er ekki lengur til er eini forði notandans notaður.
3. Ef notandinn á fleiri en einn forða skilar beiðnin valkostum hans svo tæknimaðurinn geti valið áður en nokkuð er skráð.

Ef notandauppsetningin vísar á forða annars eiganda er beiðninni hafnað þar til uppsetningin er leiðrétt eða forði er valinn. Það sama gerist þegar forðinn notar ekki tímaskýrslur en beiðnin þarf þær.

Undirritun heimsóknar og heimsóknarskýrslur nota ekki forðann í notandauppsetningunni. Notandi sem á fleiri en einn forða verður að velja forða í beiðninni, jafnvel þótt notandauppsetningin tilgreini forða.

Valinn forði ákvarðar hvaða tímaskýrsla og bíluppsetning eru notaðar. Fyrir heimsókn sem er þegar til þarf hann einnig að vera forði þeirrar heimsóknar; val á öðrum forða flytur ekki heimsóknina og veitir ekki aðgang að henni. Sama forðaval gildir þegar heimsókn er stöðvuð eða lokið og þegar beðið er um eftirfylgni vegna hennar. Þegar beðið er um skýrslu eða undirskrift verður notandi sem á fleiri en einn forða að velja forða heimsóknarinnar í beiðninni.

:::tip[Dæmi um fyrirmæli]
„Sýndu hvaða forða í minni eigu ég get notað í vettvangsheimsóknir.“
:::

## Skrá heimsókn

1. Biddu aðstoðarmanninn um að sýna dagskrá tæknimannsins. Yfirfarðu verkefni, verkhluta, stað og áætlaða vinnu áður en byrjað er.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu dagskrá tæknimannsins GUIDE-TECH þann 15. janúar með verkefni, verkhluta og stað hverrar heimsóknar.“
   :::

2. Hefðu ferð eða vinnu á réttum verkhluta. Stöðvaðu skráninguna þegar henni lýkur svo tíminn geti bæst á tímaskýrsluna.
3. Skráðu vörurnar sem voru notaðar. Ef fleiri en ein vara passar skaltu velja rétta vöru áður en hún er skráð. Athugaðu viðvaranir um birgðaskort.
4. Ljúktu heimsókninni með niðurstöðu og eknum kílómetrum ef við á. Yfirfarðu námundaðar stundir og kílómetra á tímaskýrslunni og notkunarlínunum.

   :::tip[Dæmi um fyrirmæli]
   „Ljúktu núverandi heimsókn minni á verkefni GUIDE-P475, verkhluta 1100. Skoðun er lokið; skráðu að skipta þurfi um leiðbeiningaljósið.“
   :::

5. Yfirfarðu heimsóknina áður en viðskiptavinurinn skrifar undir. Undirritaðri heimsókn er læst. Geymdu aðeins myndir og undirskrift sem tilheyra heimsókninni og þú hefur heimild til að safna.
6. Sendu tímaskýrslu og notkun inn þegar þær eru tilbúnar; lok heimsóknar senda þær hvorki inn né bóka þær. Haltu áfram í [Tímaskýrslur](time-sheets.md).

## Yfirfara heimsóknarskýrslu

Biddu aðstoðarmanninn um heimsóknarskýrslu fyrir loknu heimsóknina á ensku eða íslensku. Yfirfarðu tíma, magn, niðurstöðu og undirskrift viðskiptavinar áður en þú deilir henni. Skýrslan sýnir ekki verð. Hún nær til einnar heimsóknar, svo veldu réttu heimsóknina í stað bils.

:::tip[Dæmi um fyrirmæli]
„Sýndu skýrsluna fyrir lokna heimsókn mína á verkefni GUIDE-P475, verkhluta 1100, á íslensku.“
:::

![Beiðnisíða heimsóknarskýrslu fyrir eina vettvangsheimsókn](/img/guides/is-is/projects-field-service-visit-report.png)

## Biðja um og ákveða eftirfylgni

1. Sem tæknimaður biður þú aðstoðarmanninn um að skrá viðbótarvinnuna á upprunalegan verkhluta verkefnisins. Gefðu skýra lýsingu og, ef vitað er, áætlaðar stundir, vörur, æskilega dagsetningu og forgang.

   :::tip[Dæmi um fyrirmæli]
   „Skráðu eftirfylgnibeiðni á verkefni GUIDE-P475, verkhluta 1100, um að skipta um leiðbeiningaljósið, með tveimur áætluðum vinnustundum.“
   :::

2. Sem verkefnisstjóri yfirferðu beiðnina í aðstoðarmanninum eða opnar [Eftirfylgnibeiðnir verkefna](/help/projects/follow-up-requests/) í Business Central. Listinn sýnir beiðnirnar sem þú mátt sjá og er skrifvarinn.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu opnar eftirfylgnibeiðnir á verkefni GUIDE-P475 og útskýrðu hver þarfnast athygli fyrst.“
   :::

3. Forskoðaðu fyrirhugaða vinnu áður en þú umbreytir beiðninni. Veldu nýjan eða núverandi verkhluta og yfirfarðu áætlaðar stundir og vörur.
4. Umbreyttu beiðninni þegar áætlunin er rétt eða hafnaðu henni með ástæðu. Ákvörðun er endanleg; opinni beiðni má enn breyta áður en ákvörðun er tekin.
5. Yfirfarðu stöðu beiðninnar og verkhluta og áætlunarlínur sem urðu til. Umbreyting áætlar vinnu en bókar hana ekki. Engin tilkynning er send sjálfkrafa, svo ákveðið hver fylgist með opnum beiðnum.

Tæknimenn geta beðið um vinnu en ekki tekið ákvörðun um hana. Númer nýs eftirfylgniverkhluta miðast við hækkunina í uppsetningu verkefna og þarf að rúmast innan hóps upprunalega verkhlutans.

![Opin eftirfylgnibeiðni um að skipta um ljós á bryggjunni](/img/guides/is-is/projects-field-service-follow-up-requests.png)

## Næstu skref

Notaðu [Verkefni, verkhluta og áætlunarlínur](projects-and-planning.md) til að áætla og reikningsfæra eftirfylgnina. Ef keðja á að ræsast þegar heimsókn er lokið eða eftirfylgnibeiðni fær nýja stöðu, sjá [Ræsa keðju út frá verkefnavinnu](playbook-events.md). Sjá [yfirlit verkefna](../index.md) um önnur verkferli forritsins.
