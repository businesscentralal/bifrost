---
title: "Bifröst ODBC"
sidebar_position: 1
slug: /
sidebar_label: "Yfirlit"
---

Með Bifröst ODBC getur aðstoðarmaður eða samþætting lesið samþykktan ytri gagnagrunn samhliða Business Central. Kerfisstjórar skilgreina tiltækar uppsprettur og takmarkanir þeirra. Staðbundinn Windows-miðlari tengist gagnagrunninum og Business Central nær til miðlarans í gegnum Azure Relay.

ODBC er staðall fyrir gagnagrunnstengingar. ODBC-rekill gerir miðlaranum kleift að eiga samskipti við viðkomandi gagnagrunn. DSN er vistuð uppsetning fyrir rekilinn.

## Hvað er hægt að gera?

Skoða lista yfir uppsettar uppsprettur, prófa tengingu, skoða töflur og dálka og sækja takmarkaðan fjölda lína. Aðstoðarmenn hafa eingöngu lesaðgang. Forritið breytir ekki ytri gögnum í færslur í Business Central og bókar ekki skjöl.

*Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.* Aðstoðarmenn geta líka sent færslur úr Business Central í ytri SQL Server-töflu, en aðeins um vörpun sem kerfisstjóri hefur gefið út. Sjá [Skrifa gögn](usage/write-data.md).

:::tip[Dæmi um fyrirmæli]

„Hvaða ytri gagnagrunna getur þú lesið fyrir mig og er einhver þeirra læstur?“

:::

Gagnagrunnsnotandinn verður einnig að hafa eingöngu lesheimildir að þeim gögnum sem á að nota. Ákveðið hvaða töflur og dálka megi lesa áður en aðstoðarmaður er tengdur.

*Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.* Skrif nota sérstaka uppsprettu með eigin gagnagrunnsnotanda sem getur aðeins breytt marktöflunum. Gagnagrunnsnotandinn fyrir lestur hefur áfram eingöngu lesaðgang.

## Forsendur

- [Bifröst Foundation](/foundation/) og Bifröst ODBC uppsett og uppsetningu Foundation lokið.
- Kerfisstjórar hafa heimild til að halda við ODBC-uppsetningu og notendur heimild til að lesa uppsprettur, ásamt viðeigandi Foundation-hlutverki.
- Samþykktur Windows-miðlari, viðeigandi ODBC-rekill og gagnagrunnsnotandi með afmarkaðar lesheimildir.
- Azure Relay tenging. Valkvæður lokaður Azure Blob-gámur flytur stærri beiðnir og niðurstöður milli íhlutanna.
- Ábyrgðaraðili fyrir Windows-þjónustuna, gagnagrunnsaðgang og Azure-tilföng.

:::tip[Dæmi um fyrirmæli]

„Athugaðu hvort þú náir sambandi við GUIDE-STOCK gagnagrunninn og segðu mér á hvaða gagnagrunnskerfi hann keyrir.“

:::

## Notkunarleiðbeiningar

1. [Setja upp ODBC-uppsprettur](usage/setup.md): undirbúa tengingu, setja upp miðlara og sannreyna uppsprettu.
2. [Lesa gögn úr uppsprettu](usage/read-data.md): velja rétta uppsprettu, sækja gögn og athuga hvort niðurstaða sé tæmandi.
3. [Nota ODBC-gögn í keðjum](usage/use-in-playbooks.md): lesa línur í skrefi keðju og senda þær áfram.
4. [Skrifa gögn](usage/write-data.md): senda færslur úr Business Central í ytri töflu um útgefna vörpun. *Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.*

Ertu að byrja með Bifröst? Fylgdu fyrst [uppsetningu fyrir fyrirtækið](/setup/#business-central).

:::tip[Dæmi um fyrirmæli]

„Lestu nokkrar línur úr GUIDE-STOCK gagnagrunninum og segðu mér hvort ég sjái öll gögnin eða aðeins hluta þeirra.“

:::
