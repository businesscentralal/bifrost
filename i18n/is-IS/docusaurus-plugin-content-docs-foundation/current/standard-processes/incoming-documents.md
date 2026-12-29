---
title: "Skjöl á innleið"
sidebar_position: 3
description: "Stofnaðu móttekin skjöl, vinndu með viðhengi og tengdar vefslóðir, breyttu skjölum í innkaupareikninga, kreditreikninga eða færslubókarlínur og veldu aðalviðhengi."
---

Foundation bætir staðlaða Business Central ferlið **Skjöl á innleið** þannig að aðstoðarmaður getur tekið á móti skjali, geymt allar skrár og vefslóðir sem tilheyra því og breytt því í innkaupaskjal. Þessi síða lýsir því sem þú og aðstoðarmaðurinn fáið.

## Hvað breytist á spjaldi móttekins skjals {#what-changes-on-the-incoming-document-card}

Á spjaldinu **Skjal á innleið** birtist listinn **Tengdar vefslóðir** fyrir neðan staðlaða hlutann **Stuðningsviðhengi**. Hann sýnir vefslóðir sem tengjast skjalinu, til dæmis frumrit skjals sem barst í gegnum Bifröst. Veldu vefslóð til að opna hana í vafranum. Listinn er skrifvarinn; þú getur ekki bætt við eða breytt vefslóðum í þessum hluta.

Listinn birtist aðeins þegar skjalið hefur að minnsta kosti eina vefslóð. Skjal án vefslóða lítur eins út og í hefðbundnu Business Central.

Sjá [Vefslóðir á móttekið skjal](/help/foundation/incoming-document-urls/) fyrir lýsingu á reitnum.

![Skjal á innleið með stuðningsviðhengi og tengdri vefslóð.](/img/guides/is-is/incoming-documents-urls.png)

![Sama skjal án vefslóða; hlutinn Tengdar vefslóðir er falinn.](/img/guides/is-is/incoming-documents-no-urls.png)

## Stofna skjal og hengja við skrár {#create-a-document-and-attach-files}

Biddu aðstoðarmanninn að stofna móttekið skjal úr skrá, til dæmis birgjareikning á PDF-sniði. Aðstoðarmaðurinn stofnar skjalið og skráin verður aðalviðhengi þess. Biddu hann að bæta fleiri skrám við sama skjal þegar skjalið er í mörgum hlutum. Vefslóðir sem þegar tengjast skjalinu birtast sérstaklega á spjaldinu.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu móttekið skjal úr meðfylgjandi reikningsskrá.“
:::

:::tip[Dæmi um fyrirmæli]
„Bættu fylgiskránni við þetta móttekna skjal.“
:::

Yfirfarðu niðurstöðuna á síðunni **Skjöl á innleið**. Opnaðu skjalið og athugaðu lýsingu, viðhengi og tengdar vefslóðir ef þær eru til staðar.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér þetta móttekna skjal og viðhengi þess.“
:::

![Skjöl á innleið með nýja skjalinu og yfirliti yfir aðalviðhengi og stuðningsviðhengi.](/img/guides/is-is/incoming-documents-list.png)

## Skoða niðurstöðuna áður en nokkuð er stofnað {#check-the-result-before-you-create-anything}

Biddu aðstoðarmanninn að forskoða móttekið skjal áður en það er unnið. Forskoðunin les aðalviðhengið og keyrir sömu vörpun og vinnslan, sýnir hvað yrði stofnað og afturkallar síðan allt. Hvorki skjal né færslulína verður til og móttekna skjalið og skilaboð þess breytast ekki.

:::tip[Dæmi um fyrirmæli]
„Forskoðaðu þetta móttekna skjal. Hvað yrði stofnað og þarf ég að laga eitthvað fyrst?“
:::

Svarið sýnir:

- hvort hægt sé að vinna skjalið;
- hausinn og línurnar, til dæmis lánardrottin, dagsetningar, samtölur, reikninga eða vörur og víddir;
- öll vandamál, til dæmis lánardrottin eða vöru sem fannst ekki eða samtölu sem er önnur en í skránni. Þetta eru sömu skilaboð og vinnslan gæfi. Samþykki sem vantar, eða takmörkun á skjalinu, kemur fremst.

Leiðréttu uppsetninguna eða skjalið og biddu aftur um forskoðun þar til hún sýnir að hægt sé að vinna skjalið. Viðvörun stöðvar ekki vinnsluna, en lestu hana fyrst. Þegar lánardrottinn eða vara finnst ekki sýnir aðstoðarmaðurinn samt önnur gildi sem lesin voru úr skránni, en engar víddir.

Hafðu þessi takmörk í huga:

- Þú þarft sömu heimildir og til að vinna skjalið.
- Ekki er hægt að forskoða vörpun sem vistar gögn sjálf.
- Forskoðunin getur ekki tekið tvennt til baka: skjalanúmer getur farið forgörðum ef númeraröðin leyfir göt og sérsniðin vörpun getur hafa kallað á ytri þjónustu.
- Ekki er hægt að keyra forskoðunina í keðjuskrefi sem tilheyrir hópi skrefa sem vistast saman; sjá [Vista samhæf skref saman](/help/orchestrator/playbook-steps/#commit-after-step).
- Skjali án gagnaskiptagerðar, eða skjali sem er bókað eða þegar tengt við annað skjal, er hafnað og þá fæst enginn listi yfir vandamál.
- Þegar skráin gefur af sér nokkur skjöl er aðeins það fyrsta sýnt, ásamt viðvörun sem gefur fjöldann.

## Breyta skjalinu í innkaupaskjal {#turn-the-document-into-a-purchase-document}

Áður en þú biður aðstoðarmanninn að vinna skjalið skaltu athuga uppsetninguna sem hann byggir á:

- Skjalið hefur gagnaskiptagerð sem er sett upp til að lesa aðalviðhengið og stofna skjal af réttri tegund.
- Lánardrottinn er til og þú hefur heimild til að stofna innkaupaskjöl og vinna með móttekin skjöl.

Biddu aðstoðarmanninn að vinna skjalið. Business Central stofnar þá innkaupareikning, innkaupakreditreikning eða færslulínu, eins og aðgerðin **Stofna skjal** á spjaldinu. Aðstoðarmaðurinn hafnar skjali sem er þegar tengt öðru skjali eða hefur verið bókað. Nýja innkaupaskjalið er hvorki gefið út né bókað í þessu skrefi.

:::tip[Dæmi um fyrirmæli]
„Vinndu þetta móttekna skjal og stofnaðu innkaupaskjalið úr því. Ekki gefa það út eða bóka það.“
:::

Ef villa kemur upp við vinnslu skaltu fyrst athuga hvort innkaupaskjal eða færslulína hafi verið stofnuð og fylgja tenglinum á móttekna skjalinu. Niðurstaða sem Business Central hefur þegar vistað helst þótt síðara skref mistakist. Ef vinnslu lýkur án þess að tilætlað skjal verði til skaltu yfirfara skilaboðin á móttekna skjalinu, leiðrétta uppsetninguna eða skjalið og reyna aftur eftir að þú hefur athugað niðurstöðuna.

![Óbókaður innkaupareikningur sem var stofnaður úr skjali á innleið, með tilbúnum lánardrottni, þjónustulínu og upprunalegu viðhengi.](/img/guides/is-is/incoming-documents-purchase.png)

## Velja aðalviðhengi {#choose-the-main-attachment}

Fyrsta viðhengi skjals er aðalviðhengi þess, og það er skráin sem Business Central les þegar skjalið er unnið. Þegar skjal hefur tvö viðhengi eða fleiri geturðu beðið aðstoðarmanninn að gera annað viðhengi að aðalviðhengi. Foundation endurnúmerar viðhengin þannig að valda viðhengið verður það fyrsta og hin fylgja í fyrri röð. Að minnsta kosti tvö viðhengi þarf.

:::tip[Dæmi um fyrirmæli]
„Skoðaðu skrárnar á þessu móttekna skjali og útskýrðu hvaða skrá verður lesin við vinnslu.“
:::

:::tip[Dæmi um fyrirmæli]
„Gerðu fylgiskrána að aðalviðhengi þessa móttekna skjals.“
:::

![Aðalviðhengið fyrir breytingu er reikningsskráin; fylgiskráin er stuðningsviðhengi.](/img/guides/is-is/incoming-documents-main-before.png)

![Eftir breytingu er fylgiskráin aðalviðhengi og reikningsskráin stuðningsviðhengi.](/img/guides/is-is/incoming-documents-main-after.png)

## Hvar niðurstaðan sést {#where-to-see-the-result}

- Listinn og spjaldið **Skjöl á innleið**: skjalið, staða þess, viðhengi og tengdar vefslóðir.
- **Innkaupareikningar**, **Innkaupakreditreikningar** eða færslubókin: skjalið sem vinnslan stofnaði. Móttekna skjalið sýnir tengil á það.
- **Aðalviðhengi** og **Stuðningsviðhengi** á spjaldinu: röð viðhengja eftir að aðalviðhengi er breytt.
