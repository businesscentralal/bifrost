---
title: "Samþykktir skjala"
sidebar_label: "Samþykktir skjala"
sidebar_position: 2.9
description: "Óskaðu eftir samþykki og afgreiddu samþykktarbeiðnir með Bifröst. Yfirfarðu síðan skjalið, samþykktarfærslur og tilkynningar í Business Central."
---

Þessar leiðbeiningar eru fyrir þig sem óskar eftir samþykki skjals eða tekur afstöðu til samþykktarbeiðni. Bifröst Foundation tengir vinnu aðstoðarmannsins við samþykktarfærslur Business Central. Þú getur yfirfarið skjalið og samþykktarsögu þess í Business Central áður en þú heldur áfram.

Sjá [hverju má breyta eftir bókun eða meðan beðið er samþykkis](changes-after-posting-or-during-approval.md) áður en þú biður um breytingu á bókuðum eða samþykktum upplýsingum.

## Hvað breytist fyrir sendendur og samþykkjendur? {#what-changes-for-approvers-and-requesters}

Þú notar áfram sömu samþykktarsíður og aðgerðir í Business Central. Með aðstoðarmanninum færðu aðra leið til að senda og afgreiða beiðnir, til dæmis fyrir valdar skjalalínur eða í fleiri en einu samþykktarþrepi.

Þegar Bifröst hefur stofnað færsluna og hún tilheyrir ekki hefðbundnu verkflæði gefur **Samþykkja** skjalið út þegar það er að fullu samþykkt, og **Hafna** opnar skjalið aftur og afturkallar þær færslur sömu beiðni sem eftir eru. Færsla sem tilheyrir hefðbundnu verkflæði fylgir því verkflæði.

## Áður en þú byrjar {#before-you-start}

Biddu kerfisstjóra að yfirfara eftirfarandi:

- **Virkjaðu samþykktarverkflæði í Business Central** fyrir hverja skjalategund sem þarf að samþykkja fyrir bókun. Fyrir innkaupareikninga skaltu til dæmis virkja samþykktarverkflæði innkaupareikninga á síðunni **Verkflæði**. Jafnvel þegar Bifröst stofnar samþykktarfærslurnar skaltu ekki treysta á að þær einar stöðvi bókun án virks verkflæðis.
- **Samþykktarnotendur:** bæði sendandi og allir samþykkjendur þurfa að vera skráðir á síðunni **Notandauppsetning samþykktar** í Business Central. Athugið hverjum er úthlutað samþykkt, í hvaða röð samþykkja á og hver samþykktarmörk innkaupa eða sölu eru í staðbundinni mynt. Heimild samþykkjanda þarf að ná yfir fjárhæðina sem honum er falin, nema ótakmörkuð samþykkt sé virk.
- **Uppsetning skjala og verkflæðis:** ákveðið hvaða skjöl þurfa samþykki. Bifröst styður söluskjöl, innkaupaskjöl og innkomin skjöl. Beiðni sem er send með hefðbundinni aðgerð í Business Central fylgir verkflæðinu og fer til samþykkjandans sem þar er tilgreindur. Beiðni sem er send með Bifröst fer hins vegar til þess samþykkjanda sem sendandinn tilgreinir.
- **Aðgangur að Bifröst:** ljúkið [uppsetningu Bifröst](/help/foundation/bifrost-setup/) og veitið notendum þær [heimildir](/documentation/end-customers/permissions/) sem þeir þurfa fyrir vinnuna og tengd skjöl.

| Heimildasamstæða eða hlutverk | Það sem heimildin nær til |
|---|---|
| **Samþykktarstjórnun** | Að senda og afturkalla samþykktarbeiðnir með Bifröst. Við sendingu þarf sendandi einnig heimild til að breyta skjalinu. |
| **Samþykktarannáll - Lesaðgangur** | Að lesa samþykktarskrá Bifröst, með fyrirvara um aðgang að tengdu skjali. |
| Tilgreindur samþykkjandi eða notandi merktur **Samþykktastjórnandi** í notandauppsetningu samþykktar | Að samþykkja, hafna eða úthluta opinni færslu á annan notanda. Samþykktarstjórnun eða það að hafa sent beiðnina veitir ekki eitt og sér rétt til að samþykkja hana, en sendandi með Samþykktarstjórnun getur tilgreint sjálfan sig sem samþykkjanda. |

![Virkt samþykktarverkflæði innkaupareikninga í verkflæðislistanum.](/img/guides/is-is/document-approvals-workflow.png)

![Heimildasamstæðurnar Samþykktarstjórnun og Samþykktarannáll - Lesaðgangur í Business Central.](/img/guides/is-is/document-approvals-permissions.png)

### Fyrir kerfisstjóra: hver getur valið samþykkjanda {#who-can-choose-the-approver}

Með heimildasamstæðunni **Samþykktarstjórnun** getur notandi ákveðið hver samþykkir skjal. Hafðu eftirfarandi í huga áður en þú úthlutar henni:

- **Sendandinn velur samþykkjandann.** Notandi með Samþykktarstjórnun getur tilgreint hvaða notanda sem er á síðunni **Notandauppsetning samþykktar** þegar hann sendir skjal til samþykktar með Bifröst, einnig sjálfan sig. Samþykkjandinn sem samþykktarverkflæði Business Central tilgreinir er þá ekki spurður.
- **Samþykktarmörk eru athuguð þegar beiðnin er send.** Í sölu- og innkaupaskjölum þurfa samþykktarmörk tilgreinds samþykkjanda að ná yfir fjárhæðina, nema ótakmörkuð samþykkt sé virk. Annars er beiðninni hafnað. Ef þú tilgreinir þig gilda þín eigin samþykktarmörk.
  - Mörkin eru borin saman við fjárhæð hverrar samþykktar, ekki heildarfjárhæð skjalsins. Þegar beiðni nær aðeins til valinna lína teljast eingöngu þær línur með.
  - Samþykktarmörk eru ekki athuguð fyrir innkomin skjöl.
  - Þegar færslu er úthlutað á annan notanda með Bifröst þarf nýi samþykkjandinn að vera skráður á síðunni **Notandauppsetning samþykktar**, en samþykktarmörk hans eru ekki athuguð. Hafðu það í huga þegar þú velur hver tekur við færslunni.
- **Veittu Samþykktarstjórnun aðeins þeim sem mega bæði velja samþykkjandann og samþykkja skjalið sjálfir.** Notendur sem senda og samþykkja eingöngu í gegnum verkflæði Business Central þurfa hana ekki. Tilgreindur samþykkjandi færslu eða notandi merktur **Samþykktastjórnandi** á síðunni **Notandauppsetning samþykktar** getur samþykkt hana og hvorugur þarf heimildasamstæðuna til þess.

## Óska eftir samþykki {#request-approval}

1. Opnaðu skjalið og yfirfarðu línur, fjárhæðir og fylgigögn.
2. Segðu aðstoðarmanninum hvaða skjal þarf samþykki og hver á að samþykkja það. Taktu skýrt fram röð samþykkta og eindaga beiðninnar, ef við á.

   :::tip[Dæmi um fyrirmæli]
   „Sendu innkaupareikning GUIDE-357-APP fyrst til W8A299-357-A til samþykktar og síðan til W8A299-357-FIN. Settu gjalddaga samþykktar á 31. desember 2026. Ekki bóka reikninginn.“
   :::

3. Ef samþykktin nær aðeins til valinna sölu- eða innkaupalína skaltu tilgreina þær. Bifröst reiknar samþykktarfjárhæðina út frá þeim línum og bætir við athugasemd sem sýnir hversu stóran hluta skjalsins samþykktin nær til. Ekki er hægt að velja einstakar línur við samþykkt innkomins skjals.

   :::tip[Dæmi um fyrirmæli]
   „Sendu reikning W8A299-LINES í samþykkt fyrir línur 10000 og 20000 eingöngu til W8A299-A.“
   :::

4. Yfirfarðu beiðni um staðfestingu áður en þú heldur áfram. Þegar sendingin hefur tekist skaltu endurnýja skjalið. Sölu- eða innkaupaskjal er þá í stöðunni **Bíður samþykkis**.
5. Opnaðu **Samþykktarfærslur** og athugaðu samþykkjendur, fjárhæðir og stöðu. Fyrsta samþykktarþrepið er opið; seinni þrep bíða þar til að þeim kemur.

Bifröst skráir beiðnina og samhengi hennar í samþykktarskrána. Skjalið er ekki bókað við það að senda það til samþykktar.

![Innkaupareikningur í stöðunni Bíður samþykkis eftir að samþykktarbeiðnin var send.](/img/guides/is-is/document-approvals-pending.png)

### Velja hver samþykkir og í hvaða röð {#choose-how-to-route-approval}

Bifröst getur úthlutað fleiri en einni samþykkt fyrir sama skjal. Þú getur látið samþykkja valdar línur og heildarfjárhæðina í sitt hvoru lagi í stað þess að fela einum samþykkjanda allt skjalið. Sendandinn tilgreinir samþykkjendur í hverri beiðni og samþykkjandinn sem verkflæði tilgreinir er ekki spurður.

| Leið | Dæmi |
|---|---|
| Samhliða | Tölvudeildin fær búnaðarlínurnar og umsjónarmaður húsnæðis fær uppsetningarlínurnar. Bæði fá beiðnina á sama tíma. |
| Í röð | Samþykkjendur yfirfara sínar línur fyrst. Síðan samþykkir fjármálasvið heildarfjárhæðina. |
| Blönduð | Tölvudeildin og umsjónarmaður húsnæðis samþykkja sínar línur samhliða. Fjármálasvið samþykkir heildarfjárhæðina í næsta þrepi. |
| Með aðstoð aðstoðarmanns | Ef símareikningur er með eina línu fyrir hvert símanúmer getur aðstoðarmaðurinn flett upp hver notar númerið og hver er yfirmaður viðkomandi. Farðu yfir tillöguna áður en hver lína er send til viðeigandi yfirmanns og heildarfjárhæðin til fjármálasviðs. Uppflettingin fer eftir því hvaða upplýsingar um starfsfólk og yfirmenn aðstoðarmaðurinn hefur aðgang að. |

Á síðunni **Samþykktarfærslur** hefur hver samþykkt **Nr. raðar**. Færslur í sömu röð má samþykkja samhliða; síðari raðir bíða.

**Samhliða:** báðar línusamþykktirnar eru með stöðuna **Opið**, fyrir fjárhæðirnar 100 og 200.

:::tip[Dæmi um fyrirmæli]
„Sendu reikning W8A299-PAR í samþykkt: línu 10000 til W8A299-A og línu 20000 til W8A299-B samtímis.“
:::

![Tvær samhliða línusamþykktir, báðar með stöðuna Opið, fyrir fjárhæðirnar 100 og 200.](/img/guides/is-is/document-approvals-parallel.png)

**Í röð:** einn samþykkjandi yfirfer báðar línurnar, samtals 300, áður en fjármálasvið samþykkir heildarfjárhæðina í röð 2.

:::tip[Dæmi um fyrirmæli]
„Sendu reikning W8A299-SEQ fyrst til W8A299-A til að samþykkja báðar línurnar og síðan til W8A299-FIN til að samþykkja heildarupphæðina.“
:::

![Samþykktir í röð: línusamþykktin er með stöðuna Opið og samþykkt fjármálasviðs með stöðuna Stofnað.](/img/guides/is-is/document-approvals-sequential.png)

**Blönduð leið:** báðir samþykkjendurnir í röð 1 eru með stöðuna **Opið** og geta afgreitt beiðnina strax. Samþykkjandinn í röð 2 er með stöðuna **Stofnað** þar til röð 1 hefur verið samþykkt.

:::tip[Dæmi um fyrirmæli]
„Sendu línu 10000 á reikningi W8A299-MIX til W8A299-A og línu 20000 til W8A299-B til samþykktar samtímis. Sendu heildarupphæðina síðan til W8A299-FIN.“
:::

![Samþykktarfærslur fyrir blandaða beiðni: tveir samþykkjendur í röð 1 eru með stöðuna Opið og einn í röð 2 með stöðuna Stofnað.](/img/guides/is-is/document-approvals-routing.png)

**Símareikningur:** aðstoðarmaðurinn finnur starfsmennina sem nota símanúmerin á línunum tveimur, flettir upp yfirmönnum þeirra og finnur samþykktarnotendur yfirmannanna. Hver yfirmaður fær línu síns starfsmanns; fjármálasvið bíður eftir báðum áður en heildarfjárhæðin er samþykkt.

:::tip[Dæmi um fyrirmæli]
„Sendu símareikning W8A299-PHONE í samþykkt. Finndu starfsmanninn sem á símanúmerið á hverri línu og sendu línuna til yfirmanns hans. Sendu heildarupphæðina síðan til W8A299-FIN.“
:::

![Símareikningur sendur til yfirmanna starfsmannanna tveggja og fjármálasvið bíður eftir að samþykkja heildarfjárhæðina.](/img/guides/is-is/document-approvals-phone.png)

## Afgreiða beiðni {#handle-a-request}

Opnaðu **Beiðnir til að samþykkja** eða biddu aðstoðarmanninn að sýna samþykktir sem þér hefur verið úthlutað. Yfirfarðu tengt skjal og athugasemdir áður en þú afgreiðir beiðnina. Listi aðstoðarmanns yfir þínar samþykktir getur einnig sýnt afgreiddar færslur. Athugaðu því að færslan sé opin áður en þú tekur afstöðu. Þú færð aðeins upplýsingar um tengd skjöl sem þú mátt lesa.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér samþykktir sem eru úthlutaðar til mín og eru enn opnar.“
:::

### Samþykkja {#approve}

Samþykktu færsluna þegar skjalið er rétt. Fleiri samþykktarþrep geta enn verið eftir. Fyrir Bifröst-beiðni utan hefðbundins verkflæðis er skjal sem beið samþykkis gefið út þegar það er að fullu samþykkt. **Útgefið** merkir að samþykktarferlinu sé lokið; bókun er sérstakt skref. Færsla sem tilheyrir hefðbundnu verkflæði fylgir því verkflæði.

:::tip[Dæmi um fyrirmæli]
„Samþykktu opnu samþykktarfærsluna mína fyrir reikning W8A299-PAR.“
:::

![Innkaupareikningur í stöðunni Útgefið eftir síðustu samþykkt á síðunni Beiðnir til að samþykkja.](/img/guides/is-is/document-approvals-released.png)

### Hafna {#reject}

Skrifaðu athugasemd um það sem þarf að leiðrétta. Fyrir Bifröst-beiðni utan hefðbundins verkflæðis opnar höfnun aftur sölu- eða innkaupaskjal sem beið samþykkis og afturkallar þær færslur sömu beiðni sem enn eru opnar eða bíða. Innkomið skjal sem beið samþykkis fer aftur í stöðuna **Nýtt**. Færsla sem tilheyrir hefðbundnu verkflæði fylgir því verkflæði. Sendandi getur leiðrétt skjalið og sent nýja beiðni. Yfirfarðu nýju beiðnina í stað þess að afgreiða þá gömlu.

:::tip[Dæmi um fyrirmæli]
„Hafnaðu opnu samþykktarfærslunni minni fyrir reikning W8A299-SEQ með athugasemdinni: Staðfestu þjónustudagsetningar.“
:::

![Athugasemd við samþykkt þar sem óskað er staðfestingar á þjónustutímabilinu.](/img/guides/is-is/document-approvals-rejection-comment.png)

![Innkaupareikningur opnaður aftur eftir höfnun á síðunni Beiðnir til að samþykkja.](/img/guides/is-is/document-approvals-rejected.png)

### Framselja samþykkt {#delegate}

Úthlutaðu opinni færslu á annan samþykkjanda ef annar á að afgreiða hana. Nýi samþykkjandinn þarf að vera skráður á síðunni **Notandauppsetning samþykktar**. Endurnýjaðu færsluna og athugaðu að **Kenni samþykkjanda** vísi nú á þann notanda. Úthlutunin breytir ábyrgð á afgreiðslunni; hún samþykkir hvorki skjalið né gefur það út.

Í samhliða dæminu hér að ofan er fyrsta línan hjá W8A299-A. Eftir framsal sér W8A299-FIN um sömu opnu færsluna; önnur línan er óbreytt.

:::tip[Dæmi um fyrirmæli]
„Framseldu opnu samþykktarfærsluna mína fyrir línu 10000 á reikningi W8A299-PAR til W8A299-FIN.“
:::

![Fyrsta samhliða samþykktin framseld til W8A299-FIN og báðar færslurnar enn með stöðuna Opið.](/img/guides/is-is/document-approvals-delegated.png)

### Afturkalla beiðni {#cancel}

Notandi með **Samþykktarstjórnun** getur beðið um að afturkalla samþykktarbeiðni skjalsins ef samþykkis er ekki lengur þörf eða breyta þarf skjalinu. Opin færsla þarf að vera til staðar. Við afturköllun eru bæði opnar færslur og samþykktarþrep sem bíða afturkölluð fyrir skjalið. Sölu- eða innkaupaskjal sem beið samþykkis opnast aftur; innkomið skjal fer aftur í stöðuna **Nýtt**. Yfirfarðu afturkölluðu færslurnar og skjalið áður en þú sendir aðra beiðni. Fyrri tilkynningar eru ekki afturkallaðar með beiðninni. Athugaðu því núverandi stöðu færslunnar áður en þú bregst við tilkynningu.

:::tip[Dæmi um fyrirmæli]
„Afturkallaðu samþykktarbeiðnina fyrir reikning W8A299-PHONE.“
:::

![Innkaupareikningur aftur í stöðunni Opið eftir að samþykktarbeiðnin var afturkölluð.](/img/guides/is-is/document-approvals-cancelled.png)

![Báðar opnu samþykktir símareikningsins og samþykkt fjármálasviðs sem beið eru með stöðuna Hætt við.](/img/guides/is-is/document-approvals-cancelled-entries.png)

## Yfirfara samþykktarsöguna {#review-the-approval-history}

Samþykktarfærslur Business Central sýna notendur, fjárhæðir og ákvarðanir sem tengjast skjalinu. **Samþykktarskrá Bifröst** geymir samhengi beiðninnar og söguna sem er skráð í gegnum Bifröst. Biddu aðstoðarmanninn um samþykktarsögu skjalsins til að yfirfara það samhengi ásamt samþykktarfærslunum.

:::tip[Dæmi um fyrirmæli]
„Sýndu samþykktarferil reiknings W8A299-PHONE og hverjir eiga að samþykkja hann.“
:::

Sama eftirfylgni á við þegar þú notar Samþykkja eða Hafna á venjulegum síðum Business Central. Fyrir Bifröst-beiðni utan hefðbundins verkflæðis gefur Samþykkja skjalið út þegar það er að fullu samþykkt, og Hafna opnar skjalið aftur og afturkallar þær færslur sömu beiðni sem eftir eru. Úthlutun getur sent nýjum samþykkjanda tilkynningu þegar tilkynningaraðferð hans er Bifrost. Færslum sem tilheyra hefðbundnu verkflæði er ekki fylgt eftir.

Eftir bókun geturðu skoðað ákvarðanir í bókuðum samþykktarfærslum við hlið bókaða skjalsins. Vísaðu einnig til upprunalegu samþykktarbeiðninnar þegar þú biður aðstoðarmanninn um samhengi fyrri beiðni. Samþykktarskráin kemur ekki í stað þess að athuga núverandi stöðu skjalsins.

Ef þú fylgist með vinnslu á síðunni [Bifröst skilaboð](/help/foundation/bifrost-messages/) skaltu skoða niðurstöðu beiðninnar ásamt skjalinu og samþykktarfærslunum. Ef vinnsla mistekst eða rennur út á tíma skaltu athuga hvað tókst áður en þú reynir aftur.

![Vinnslu bæði beiðninnar og samþykktarinnar er lokið á síðunni Bifröst skilaboð.](/img/guides/is-is/document-approvals-messages.png)

## Tilkynningar {#notifications}

Þegar tilkynningaaðferðin **Bifrost** er valin fyrir samþykktartilkynningar geta notendur fengið þær í [Tilkynningum Bifröst](/help/foundation/bifrost-notes/). Uppsetning tilkynninga hjá viðtakanda skiptir máli. Ekki gera ráð fyrir að athugasemd eða tölvupóstur hafi borist eingöngu vegna þess að samþykktarfærsla er til. Notaðu **Sýna tengda færslu** til að opna tengda færslu úr tilkynningunni og athugaðu síðan núverandi stöðu samþykktar.

![Ólesin samþykktartilkynning í Tilkynningum Bifröst.](/img/guides/is-is/document-approvals-notes.png)

Sjá [Tilkynningar og drög að tölvupósti í Hefðbundnum ferlum](index.md#choose-a-process) fyrir yfirlit þessa efnisflokks. Í [leiðbeiningum um athugasemdir](/help/foundation/bifrost-notes/) er fjallað um innhólfið og hvernig merkja má tilkynningar lesnar eða ólesnar.

## Takmarkanir og synjanir {#limits-and-refusals}

| Það sem kemur í veg fyrir aðgerðina | Það sem þú athugar næst |
|---|---|
| Færslan er ekki lengur opin. | Endurnýjaðu færslurnar. Einhver gæti þegar hafa samþykkt, hafnað, úthlutað eða afturkallað beiðnina. |
| Þú ert hvorki tilgreindur samþykkjandi né samþykktarstjóri. | Biddu tilgreindan samþykkjanda að afgreiða beiðnina eða kerfisstjóra að yfirfara úthlutunina. |
| Nýi samþykkjandinn er ekki skráður. | Láttu kerfisstjóra bæta við eða leiðrétta notandauppsetningu viðkomandi áður en þú úthlutar færslunni. |
| Sendandi eða samþykkjandi vantar í uppsetningu, eða fjárhæðin er yfir samþykktarmörkum. | Leiðréttu uppsetninguna eða veldu samþykkjanda með næga heimild. |
| Þú mátt ekki lesa eða breyta tengdu skjali. | Biddu kerfisstjóra að yfirfara heimildir þínar að skjalinu. |
| Ekkert er til að samþykkja eða engin opin beiðni til að afturkalla. | Athugaðu skjalið og fyrirliggjandi samþykktarfærslur áður en þú sendir nýja beiðni. |

Þegar margar samþykktarfærslur eru afgreiddar saman athugar Bifröst þær allar áður en breytingar hefjast. Að vinnslu lokinni skaltu yfirfara niðurstöðu hverrar færslu og endurnýja skjalið áður en þú heldur áfram.

Farðu aftur í [Hefðbundin ferli](index.md) til að velja næsta verk.
