---
id: session-approval
title: "Samþykktu setu aðstoðarmannsins"
sidebar_label: "Samþykki setu"
sidebar_position: 2.5
description: "Samþykktu setu aðstoðarmanns í Business Central, kynntu þér hver má samþykkja hana og leystu úr beiðnum sem bíða samþykkis."
---

# Samþykktu setu aðstoðarmannsins

Þegar aðstoðarmaðurinn segir að **samþykkis sé krafist** opnarðu samþykkistengilinn í Business Central og samþykkir uppruna setunnar sem þú treystir. Uppruni setu auðkennir aðstoðarmanninn eða samþættinguna sem vill vinna í þínu nafni. Með samþykkinu ákveðurðu hvaða upprunar mega senda viðskiptabeiðnir með aðganginum þínum; venjulegar heimildir þínar í Business Central gilda áfram.

Þetta samþykki er aðskilið frá innskráningu í tenginguna og leyfi aðstoðarmannsins til að nota verkfæri. Sjá þau skref í [Tengdu aðstoðarmanninn þinn](/setup/#connect-your-ai).

## Veldu sjálfvirkt eða handvirkt samþykki {#choose-approval}

Kerfisstjóri opnar **Uppsetning Bifröst › Uppsetning notenda**, velur notandann og opnar uppsetningu hans. Stilltu **Tegund samþykktar** eftir því hvaða fyrirkomulag á að gilda:

| Tegund samþykktar | Hvað gerist með nýjan uppruna |
| --- | --- |
| **Sjálfvirkt** | Setan er samþykkt án sérstaks samþykkisskrefs. Þetta er sjálfgefið, einnig fyrir notendur án notandauppsetningar í Bifröst. |
| **Handvirkt** | Fyrsta viðskiptabeiðnin er stöðvuð þar til notandinn samþykkir upprunann í Business Central. |

Notaðu handvirkt samþykki þegar notendur eiga að yfirfara hvern nýjan uppruna áður en hann vinnur í þeirra nafni. Sjá uppsetningu og heimildir í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/) og [Heimildasamstæðum og hliðum](/documentation/end-customers/permissions/).

Samþykki gildir fyrir **einn notanda, einn uppruna og eitt fyrirtæki**. Annar notandi, annar uppruni eða annað fyrirtæki þarf eigið samþykki. Utan uppsetningarhams rennur samþykki ekki út.

Hjálparbeiðnir, eigin hjálp Bifröst og minnisbeiðnir þurfa ekki samþykki. Innri köll Bifröst frá mælaborði, spjalli innan Business Central og verkbókum þurfa þess heldur ekki. Aðgangur að hjálp þýðir því ekki að viðskiptabeiðni sé samþykkt.

## Athugaðu hvort setan sé samþykkt {#check-session}

1. Biddu aðstoðarmanninn að athuga hvort þessi seta sé samþykkt í fyrirtækinu sem þú ert að nota.

   :::tip[Dæmi um fyrirmæli]
   „Athugaðu hvort þessi seta aðstoðarmannsins sé samþykkt í Business Central fyrirtækinu sem við erum að nota.“
   :::

2. Ef hún bíður samþykkis fylgirðu skrefunum hér að neðan. Athugaðu fyrirtækið áður en þú samþykkir.

Aðstoðarmaðurinn athugar samþykki aftur öðru hverju. Samþykki sem þú veitir í vafranum getur því skilað sér án þess að tengja aðstoðarmanninn aftur.

## Biddu um samþykki og opnaðu tengilinn {#request-approval}

1. Biddu aðstoðarmanninn að óska eftir samþykki fyrir þessa setu og gefa þér samþykkistengilinn.

   :::tip[Dæmi um fyrirmæli]
   „Óskaðu eftir samþykki fyrir þessa setu aðstoðarmannsins og gefðu mér tengil til að samþykkja hana í Business Central.“
   :::

2. Opnaðu tengilinn í vefbiðlara Business Central. Notaðu sama notanda og fyrirtæki og aðstoðarmaðurinn.
3. Á síðunni **Samþykkja uppruna setu** skaltu athuga **Uppruni setu**. Ef **Kallari** birtist skaltu einnig athuga það gervigreindarforrit. Samþykktu aðeins uppruna sem þú þekkir og treystir.
4. Þú getur bætt við **Lýsingu** sem skýrir hvers vegna þú treystir honum.
5. Hakaðu við **Ég samþykki þennan uppruna setu** og veldu **Samþykkja**.

**Hætta við** lokar síðunni án þess að samþykkja upprunann; hann heldur áfram að bíða. Ef síðan varar við því að kallari sé ekki leyfður skaltu fylgja [Leyfðu kallara](#allow-caller) áður en þú samþykkir.

## Reyndu aftur eftir samþykki {#retry-after-approving}

1. Biddu aðstoðarmanninn að athuga samþykki aftur og endurtaka beiðnina sem var stöðvuð.

   :::tip[Dæmi um fyrirmæli]
   „Ég hef samþykkt þessa setu í Business Central. Athugaðu samþykkið aftur og endurtaktu beiðnina sem var stöðvuð.“
   :::

2. Athugaðu niðurstöðuna. Samþykkið leyfir setunni að halda áfram; það veitir ekki aukinn gagnaaðgang eða heimild til að bóka skjöl.

## Hver má samþykkja setu? {#who-may-approve}

| Heimildasamstæða | Tilgangur |
| --- | --- |
| `BIFROST SrcApOwn ori` | Samþykkja eigin uppruna setu. |
| `BIFROST SrcApAdm ori` | Stjórnunarheimild fyrir samþykki setu. |

Hver notandi samþykkir sínar eigin setur á samþykkissíðunni: hún sýnir uppruna innskráða notandans. Kerfisstjóri getur aðstoðað með heimildir og kallara; síðan býður ekki upp á að velja uppruna annars notanda. Samþykktarstjóri getur einnig samþykkt uppruna sem bíður fyrir annan notanda á síðunni [Uppruni seta](/help/foundation/session-source-approval/#session-sources). Sjá [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) áður en aðgangi er úthlutað.

:::tip[Dæmi um fyrirmæli]
„Má ég samþykkja mína eigin setu aðstoðarmannsins í þessu fyrirtæki, eða þarf kerfisstjóri að gera það?“
:::

## Leyfðu kallara {#allow-caller}

1. Ef samþykkissíðan varar við því að kallarinn sé ekki leyfður skaltu hafa samband við kerfisstjóra sem má breyta **Bifrastarköllurum**.
2. Notandi með þá heimild getur hakað við **Leyfa þennan kallara** á samþykkissíðunni. Kerfisstjóri getur einnig opnað **Uppsetning Bifröst › Kallarar** og kveikt á **Leyft** fyrir viðkomandi kallara.
3. Farðu aftur á samþykkissíðuna og samþykktu upprunann.

Kallari er gervigreindarforritið sem setan notar. **Kallari** birtist aðeins þegar kallari er skráður á upprunann. Ekki allar tengingar tilgreina kallara, svo reiturinn og viðvörunin geta verið fjarverandi. Án heimildar til að breyta köllurum geturðu ekki notað **Leyfa þennan kallara** til að samþykkja kallara sem er ekki leyfður. Sjá [reithjálp fyrir kallara](/help/foundation/session-source-approval/#bifrost-callers).

## Samþykktu í uppsetningarham {#setup-mode}

Meðan fyrirtækið er í **Uppsetningarham** þarf hver ný seta handvirkt samþykki, einnig hjá notendum með sjálfvirkt samþykki. Aðeins upprunar sem eru samþykktir innan þess tímabils fá uppsetningaraðgang og það samþykki lýkur með tímabilinu. Sjá [Uppsetningarham](/foundation/setup-mode/) til að hefja og ljúka tímabilinu og kynna þér hvaða varnir gilda áfram.

Innkomnir vefkrókar frá öðrum kerfum eru undantekning, því enginn er til staðar til að samþykkja þá: þeir þurfa ekki samþykki vegna uppsetningarhams og fá ekki uppsetningaraðgang án þess. Ef **Tegund samþykktar** er **Handvirkt** hjá notandanum sem afhendir vefkrókana þarf uppruninn áfram samþykki, bæði í uppsetningarham og utan hans.

## Taktu samþykki til baka fyrir kallara {#take-approval-back}

1. Kerfisstjóri sem má breyta köllurum opnar **Uppsetning Bifröst › Kallarar**.
2. Slökktu á **Leyft** fyrir viðkomandi kallara.
3. Allir upprunar setu sem voru samþykktir undir þeim kallara í þessu fyrirtæki fara aftur í bið eftir samþykki. Ef kveikt er á kallaranum aftur eru þeir ekki samþykktir sjálfkrafa; hver notandi þarf að samþykkja aftur.

Þetta hefur áhrif á alla uppruna sem voru samþykktir undir þeim kallara, ekki aðeins þína setu. Til að taka til baka samþykki eins uppruna opnar samþykktarstjóri [Uppruna seta](/help/foundation/session-source-approval/#session-sources), velur upprunann og velur **Afturkalla**. Uppruninn bíður þá aftur samþykktar. Þessi aðgerð á kallara nær ekki til uppruna án skráðs kallara.

## Fáðu skýringu á stöðvaðri beiðni {#explain-stopped-request}

1. Biddu aðstoðarmanninn að útskýra hvers vegna beiðnin var stöðvuð og hvað þú þarft að gera næst.

   :::tip[Dæmi um fyrirmæli]
   „Útskýrðu hvers vegna síðasta beiðnin mín var stöðvuð og hvað ég þarf að gera næst. Ef hún þarf samþykki setu skaltu gefa mér samþykkistengilinn.“
   :::

2. Notaðu skilaboðin og töfluna hér að neðan til að velja næsta skref.

| Einkenni | Hvað á að gera |
| --- | --- |
| Aðstoðarmaðurinn segir að samþykkis sé krafist eða að beðið sé eftir samþykki. | Fáðu samþykkistengilinn og samþykktu upprunann sem sami notandi í sama fyrirtæki. |
| Þú valdir Hætta við. | Opnaðu samþykkistengilinn aftur þegar þú vilt samþykkja. |
| Kallarinn er ekki leyfður. | Biddu kerfisstjóra sem má breyta Bifrastarköllurum að leyfa viðkomandi kallara og samþykktu síðan upprunann. |
| Þú getur ekki samþykkt eigin uppruna. | Biddu kerfisstjóra að athuga heimild þína til að samþykkja eigin uppruna og viðvörun um kallara, ef hún birtist. |
| Samþykki er lokið en beiðnin er enn stöðvuð. | Athugaðu að notandi, uppruni og fyrirtæki séu þau sömu og reyndu aftur. Athugaðu nýju synjunina: venjulegar gagna- og bókunarheimildir gilda áfram. |
| Notandi með sjálfvirkt samþykki er beðinn um samþykki eða eldra samþykki veitir ekki lengur uppsetningaraðgang. | Athugaðu hvort uppsetningarhamur sé virkur. Samþykktu upprunann á núverandi tímabili fyrir uppsetningarvinnu. |
| Reiturinn Kallari birtist ekki. | Uppruninn gæti verið án skráðs kallara. Athugaðu Uppruni setu; ekki álykta hvaða gervigreindarforrit var skráð. |
| Hjálp virkar en viðskiptabeiðni er stöðvuð. | Hjálp krefst ekki samþykkis setu. Athugaðu samþykki fyrir viðskiptabeiðnina. |
