---
title: "Notkun, mörk og skrár"
sidebar_position: 2
description: "Skoðaðu notkun mállíkana, stilltu þjöppun og varðveittu þá sögu sem fyrirtækið þarf."
---

# Notkun, mörk og skrár

Þessar leiðbeiningar eru fyrir kerfisstjóra og þá sem fylgjast með notkun mállíkana. Þú skoðar kallsögu, greinir á milli notkunar hjá veitanda og skilaboðakvóta Bifrastar og ákveður varðveislutíma nákvæmra færslna og dagsamtala.

## Áður en þú byrjar {#before-you-start}

Settu upp [mállíkan](/language-models/usage/model-setup/). Úthlutaðu `BIFROST LLM UseR ori` til að lesa notkun. Kerfisstjórar sem stilla og keyra þjöppun þurfa `BIFROST LLM Use ori`, sem felur einnig í sér lesaðgang. Varðveisla notar auk þess staðlaðar heimildir Business Central fyrir varðveislureglur.

## Velja rétt mörk {#choose-the-right-limit}

**Uppsetning mállíkananotkunar** stýrir því hvort köll eru skráð og hvernig skráð notkun er þjöppuð. Sjálfgefið er slökkt á skráningu: kveiktu á **Skrá notkun mállíkana** til að skrá ný köll. Þar er ekki stillt kostnaðarhámark eða kvóti á token.

- Á mállíkanaspjaldinu takmarkar **Hámarksfjöldi tákna** lengd svars og **Samhengistákn** ráða hversu mikið af samtalinu má senda líkaninu. Skoðaðu reiti hvers veitanda í [hjálp spjaldsins](/help/language-models/bifrost-lang-model-card/).
- Fyrir verkferli sem biður mállíkan að fletta upp gögnum eru hámörk og sjálfgefin gildi fyrir verkfæraköll, umferðir, stærð niðurstaðna og keyrslutíma í **Uppsetningu Bifröst mállíkana**. Umferð er beiðni til líkanaveitandans. Sjálfgefin gildi gilda þegar verkferlið velur ekki mörk og mega ekki fara yfir hámörk fyrirtækisins. Sjá [hjálp uppsetningarinnar](/help/language-models/language-models-setup/).
- Veitandinn getur sett eigin kvóta eða tíðnimörk á reikninginn. Farðu yfir þær stillingar með þeim sem sér um aðganginn hjá veitandanum.
- Aðgerðir sem aðstoðarmaðurinn framkvæmir í Business Central teljast einnig til notkunar Bifrastar. Sjá skilaboðakvóta í [Notkun og gjaldtöku](/licensing/usage-and-billing/).

## Fá tilkynningu þegar farið er yfir mánaðarleg mörk {#get-notified-when-a-monthly-limit-is-passed}

Með keðjum getur mállíkan látið vita þegar notkun þess í almanaksmánuði nær mörkum sem þú velur, til dæmis svo að ábyrgðaraðili fái tilkynningu. Þetta er tilkynning en ekki lokun: köll í líkanið halda áfram.

1. Kveiktu á **Skrá notkun mállíkana** í **Uppsetningu mállíkananotkunar**. Sjálfgefið er slökkt, og ekkert er tilkynnt á meðan.
2. Veldu atburðinn **Mörkum notkunar náð** á línu á síðunni **Keðjuatburðir Bifrastar** og notaðu **Töflusía** til að velja mállíkönin.
3. Opnaðu uppsetningu atburðarins og veldu **Tegund marka**, **Kostnaður** eða **Tákn**, og **Mörk**. Til að breyta þeim þarf `BIFROST LLM Use ori`.

Ef þú kveikir á línunni áður en hvort tveggja hefur verið fyllt út keyrir hún ekki. **Stillingar** á línunni og uppsetningarsíðan segja þá hvað vantar: tegund marka, mörkin eða hvort tveggja.

Þessi tilkynning krefst forritsins Bifröst stjórnandi. Keðjan keyrir í bakgrunni sem sá notandi sem gerði kallið sem fór yfir mörkin. Í [Ræsa keðju þegar eitthvað gerist](/orchestrator/usage/playbook-events/) er lýst hvernig línan er sett upp og hvaða heimildir sá notandi þarf.

Hvert líkan er talið fyrir sig og atburðurinn er tilkynntur einu sinni þegar samtala mánaðarins fer yfir mörkin. Bættu við einni línu fyrir hver mörk, til dæmis einni við 80 og annarri við 100. Nýr mánuður byrjar á núlli.

Kostnaður er áætlun út frá verði á mállíkanaspjaldinu, í notkunargjaldmiðli líkansins. Líkan án verðs hefur engan kostnað og því næst kostnaðarmark aldrei fyrir það. Tákn eru inntaks- og úttakstákn samanlagt. Ef varðveisluregla eyðir notkun yfirstandandi mánaðar lækkar samtalan og hægt er að fara aftur yfir mörkin.

## Lesa notkunarskrána {#read-the-usage-log}

1. Opnaðu mállíkanaspjald og veldu **Notkunarskrá** til að sjá köll þess. Til að skoða sögu fyrirtækisins skaltu opna [síðuna **Bifröst**](/help/foundation/bifrost/) og velja **Forrit** og síðan **Notkunarskrá mállíkana**. Notkunarsíðurnar finnast ekki í leitinni og á síðunni **Bifröst** birtist hver þessara aðgerða aðeins þeim notendum sem geta notað síðuna sem hún opnar.
2. Síaðu eftir dagsetningu, mállíkani, notanda eða uppruna kalls. Athugaðu hvort kallið tókst og skoðaðu villuupplýsingar áður en þú túlkar fjölda token.

   :::tip[Dæmi um fyrirmæli]

   „Hversu mörg köll gerðum við í mállíkön í desember og hve mörg þeirra mistókust?“

   :::

3. Skoðaðu token inn og út, ásamt token úr skyndiminni eða röksemdafærslu þegar veitandinn skilar þeim. Token eru textabrotin sem líkanið vinnur með.
4. Athugaðu hvort notkun vanti. Vöntun notkunarupplýsinga staðfestir ekki að kall hafi verið ókeypis. Misheppnuð köll hafa engin skráð token.
5. Berðu aðeins saman kostnað í sama gjaldmiðli. Mánaðarsamtöl spjaldsins innihalda bæði nákvæmar kallfærslur og þjöppuð dagsamtöl fyrir mállíkanið og valinn notkunargjaldmiðil.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða mállíkan notaði flest token í desember og hvað kostaði það?“

   :::

![Notkunarskrá mállíkana með dæmaköllum](/img/guides/is-is/lm-usage-log.png)

Í **Notkun og verð** á mállíkanaspjaldinu skráir kerfisstjóri verð á hverja milljón token inn og út og notkunargjaldmiðil. Skráður kostnaður er áætlun miðað við verðið þegar kallið fór fram. Verðbreyting endurreiknar ekki sögulegan kostnað. Notaðu yfirlit veitandans til að stemma af raunveruleg gjöld.

Notkunarfærslur geyma upplýsingar um köll en ekki kvaðningar, svör, skráainnihald eða API-lykla. Aðgerðin **Leiðbeiningar um notkun** á skránni útskýrir einnig skráningu og þjöppun.

:::tip[Dæmi um fyrirmæli]

„Taktu saman stutt yfirlit yfir notkun hvers mállíkans í desember sem ég get sent fjármálastjóranum.“

:::

## Stilla og keyra þjöppun {#configure-and-run-compression}

Þjöppun kemur í stað eldri nákvæmra kallfærslna með dagsamtölum. Ákveddu hversu nákvæma sögu fyrirtækið þarf áður en þú keyrir hana.

1. Veldu **Uppsetning þjöppunar** á **Notkunarskrá mállíkana**, eða veldu **Uppsetning** og síðan **Uppsetning mállíkananotkunar** á síðunni **Bifröst**.
2. Stilltu **Þjappa eftir daga**. Sjálfgefið gildi er 30 dagar og lágmarkið er einn dagur.

   :::tip[Dæmi um fyrirmæli]

   „Hversu lengi geymum við nákvæma notkun áður en henni er þjappað í dagsamtölur?“

   :::

3. Ákveddu hvort kveikja eigi á **Geyma notanda í dagsamtölum**. Sjálfgefið er slökkt, þannig að dagsamtöl geyma ekki auðkenni notanda. Ef kveikt er á reitnum haldast samtöl eftir notanda.
4. Farðu aftur í skrána og veldu **Þjappa notkun** þegar þú ert tilbúin(n) að skipta eldri nákvæmum færslum út fyrir dagsamtöl.
5. Veldu **Dagsamtöl** til að skoða niðurstöðuna á **Dagleg mállíkananotkun**. Berðu saman dagsetningu, mállíkan, gjaldmiðil, fjölda kalla og fjölda villna ásamt samtölum token og kostnaðar.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér daglega notkun í október eftir mállíkönum.“

   :::

![Uppsetning mállíkananotkunar með þjöppunarstillingum](/img/guides/is-is/lm-usage-setup.png)

![Dagleg mállíkananotkun með dæmum um dagsamtölur](/img/guides/is-is/lm-usage-daily.png)

**Þjappa notkun nær yfir allt fyrirtækið þótt notkunarskráin sé síuð.** Aðgerðin fjarlægir þær nákvæmu færslur sem hún hefur lagt saman. Sía sem þú notar til að skoða eitt mállíkan takmarkar ekki þjöppunina.

Biddu kerfisstjóra Business Central um að tímasetja þjöppun í vinnsluröð ef hún á að keyra reglulega. Láttu hana keyra á undan varðveisluvinnslu svo dagsagan verði til áður en eldri nákvæmum köllum er eytt.

## Stilla varðveislureglur {#set-retention-policies}

1. Opnaðu **Varðveislureglur** úr notkunarskránni eða með leit.
2. Skoðaðu færslurnar fyrir **Notkunarskrá mállíkana** og **Dagleg mállíkananotkun**. Forritið býr til óvirkar sjálfgefnar reglur fyrir 90 daga af nákvæmum köllum og tvö ár af dagsamtölum ef reglurnar eru ekki þegar til.
3. Veldu tímabil sem uppfylla varðveisluþarfir fyrirtækisins. Virkjaðu reglurnar aðeins eftir að hafa farið yfir hvaða færslum þær munu eyða.
4. Láttu þjöppun keyra á undan varðveislu ef þú vilt halda dagsamtölum eftir að varðveislutíma nákvæmrar sögu lýkur.

Varðveisla eyðir útrunnum færslum. Þjöppun varðveitir fyrst samtöl þeirra. Fyrirliggjandi varðveislustillingum er haldið þegar forritið finnur reglur sem hafa þegar verið settar upp.

Aðstoðarmaðurinn les notkunarfærslurnar. Þjöppunarstillingum breytirðu í **Uppsetningu mállíkananotkunar**, nema kerfisstjóri leyfi reitina í skrifvörn breytingaskrár.

## Næstu skref {#next-steps}

Farðu aftur í [Bifröst spjall](/language-models/chat/) til að nota mállíkanið eða skoðaðu [uppsetningu mállíkana](/language-models/usage/model-setup/) ef notandi getur ekki hafið samtal.
