---
title: "Reikningstillögur og reikningar"
sidebar_position: 2
---

Hér er farið yfir regluleg gjöld og hvernig þau verða að reikningum. Reikningstillaga er safn gjalda til yfirferðar, ekki bókaður reikningur. Stofnun skjala og bókun eru tvær aðskildar ákvarðanir.

## Undirbúa reikningskeyrslu {#prepare-the-billing-run}

1. Ljúktu [uppsetningu](setup.md). Athugaðu vinnudagsetningu, bókunardagsetningu, upplýsingar um viðskiptamann eða lánardrottin og bókunaruppsetningu áður en þú byrjar.
2. Opnaðu áskriftarsamning viðskiptamanns og farðu yfir virkar línur, verð, magn, tíðni reikningagerðar og næstu reikningsdagsetningu. Fyrir lánardrottnasamning þarf einnig að athuga reikningsnúmer lánardrottins áður en bókað er.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu gjöld sem á að reikningsfæra fyrir þennan áskriftarsamning viðskiptamanns á tímabilinu sem ég tilgreini.“
   :::

3. Veldu reikningssniðmát sem afmarkar þá samninga sem á að gera reikninga fyrir. Haltu reikningagerð viðskiptamanna og lánardrottna í aðskildum keyrslum.
4. Ákveddu reikningsdagsetningu og lok tímabilsins sem á að reikningsfæra. Athugaðu afmarkanir sniðmátsins, sérstaklega þegar aðeins á að gera reikning fyrir einn samning.

## Stofna og yfirfara reikningstillögu {#create-and-review-a-billing-proposal}

1. Opnaðu endurtekna reikningagerð og veldu reikningssniðmátið.
2. Stofnaðu reikningstillögu fyrir valdar dagsetningar. Ef þú notar tengdan aðstoðarmann skaltu tilgreina sama sniðmát og dagsetningar og biðja um tillögu án þess að reikningar séu stofnaðir eða bókaðir.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu reikningstillögu fyrir valið sniðmát og dagsetningar án þess að stofna eða bóka reikninga.“
   :::

3. Farðu yfir tillögulínurnar: samning, viðskiptamann eða lánardrottin, reikningstímabil, magn og upphæð. Aðeins línur sem eru komnar á gjalddaga miðað við reikningsdagsetningu og falla innan afmarkana sniðmátsins eru teknar með.
4. Leiðréttu uppsetningu eða upplýsingar á samningi áður en skjöl eru stofnuð. Ef keyrsla mistekst skaltu skoða línur sem þegar eru til áður en þú endurtekur hana; eldri hlutar tillögunnar geta hafa varðveist.

Ef aðstoðarmaðurinn býður forskoðun skaltu nota hana til að fara yfir væntanleg skjöl áður en þau eru stofnuð. Breytingar úr forskoðun eru ekki vistaðar.

![Endurtekin reikningagerð með dæmilínu í tillögu](/img/guides/is-is/subscription-billing-billing-proposal.png)

## Gera reikning fyrir einn samning eða heila keyrslu {#bill-one-contract-or-create-the-runs-invoices}

Fyrir einn samning skaltu tilgreina samningsnúmer, reikningsdagsetningu og tímabil þegar þú biður aðstoðarmanninn að gera reikning. Biddu um að hann sé stofnaður án bókunar og farðu síðan yfir niðurstöðuna á samningnum og í **Sölureikningum**.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu reikning fyrir þennan samning og reikningstímabil og sýndu mér hann án bókunar.“
:::

Fyrir reikningstillögu eru skjöl stofnuð úr óreikningsfærðum línum hennar. Láttu bókun bíða þar til yfirferð er lokið; til að stofna skjölin með bókun þarf sérstöku bókunarheimildina sem lýst er í [uppsetningu](setup.md). Skjöl eru að jafnaði flokkuð eftir samningi. Ef keyrsla mistekst geta fyrri skjöl hennar verið til áfram. Athugaðu skjalanúmerin í svarinu og reikningana áður en þú reynir aftur.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu reikningana fyrir reikningstillöguna sem ég yfirfór. Ekki bóka þá og sýndu skjalanúmerin.“
:::

Opnaðu hvern sölureikning og staðfestu viðskiptamann, dagsetningar, gjaldmiðil, línur, VSK og heildarupphæð. Berðu reikningstímabilið saman við samninginn svo sama tímabil sé ekki reikningsfært tvisvar.

## Bóka að yfirferð lokinni {#post-after-review}

1. Leiðréttu villur á reikningnum og ljúktu venjulegu samþykktarferli.
2. Fáðu notanda með heimild til að bóka hann eða biddu aðstoðarmanninn sérstaklega að bóka yfirfarin reikningsskjöl. Bókun í gegnum Bifröst þarf sérstaka bókunarheimild, eins og lýst er í [uppsetningu](setup.md).

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu áskriftarreikningana sem ég valdi og yfirfór og sýndu síðan númer bókuðu reikninganna.“
   :::

3. Athugaðu bókaða reikninginn og uppfærðar reikningsupplýsingar á samningnum.

Áður en bókað er má fjarlægja ranga tillögu eða óbókuð skjöl hennar með aðgerðum reikningagerðar. Eftir bókun þarf að nota staðlaða niðurfellingu eða leiðréttingu Business Central. Ekki reyna að afturkalla bókaðan reikning með því að eyða tillögu.

Fyrir gjöld eftir notkun skaltu halda áfram í [Reikningagerð eftir notkun](usage-based-billing.md). Ef keðja á að ræsast þegar keyrsla hefur stofnað skjölin sín, sjá [Ræsa keðju út frá reikningskeyrslu](playbook-events.md). Sjá [yfirlitið](../index.md) fyrir aðrar samningsaðgerðir og [prófunarsviðsmyndir](../user-scenarios.md) fyrir fyrirliggjandi prófunarleiðbeiningar.
