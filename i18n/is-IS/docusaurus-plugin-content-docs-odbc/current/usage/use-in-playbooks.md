---
title: "Nota ODBC-gögn í verkferlum"
sidebar_position: 3
description: "Láttu skref í verkferli lesa ODBC-gögn og senda þau áfram: gildi úr fyrstu línu, skref fyrir hverja línu eða stóra niðurstöðu sem skrá."
---

Skref í verkferli getur lesið gögn úr samþykktri ODBC-uppsprettu og sent niðurstöðuna áfram til skrefanna á eftir. Búðu verkferilinn til og keyrðu hann eins og lýst er í [Búa til og keyra verkferla](/orchestrator/usage/playbooks). Þessar leiðbeiningar fjalla aðeins um það sem er öðruvísi þegar gögnin koma úr ytri gagnagrunni.

Uppsprettan þarf fyrst að vera uppsett og samþykkt. Sjá [Setja upp ODBC-uppsprettur](setup.md). Verkferillinn keyrir sem sá sem ræsir hann, eða sem notandinn sem tímasetning hans keyrir sem, þannig að sá notandi þarf heimild til að lesa uppsprettuna.

## Lesa gögn í skrefi verkferils {#read-data-in-a-playbook-step}

1. Biddu aðstoðarmanninn um að bæta við skrefi sem les þá dálka og línur sem þú þarft úr uppsprettunni, með síu og fáum línum.

   :::tip[Dæmi um fyrirmæli]

   „Bættu við skrefi í stöðuverkferilinn minn sem les fyrstu fimm birgðalínurnar úr GUIDE-STOCK gagnagrunninum, keyrðu hann einu sinni og segðu mér hversu margar línur komu til baka.“

   :::

2. Keyrðu verkferilinn einu sinni og athugaðu þær línur sem skrefið skilaði. Athugaðu, eins og við annan lestur, hvort niðurstaðan hafi verið stytt áður en þú treystir á hana.

## Nota gildi úr fyrstu línu {#use-a-value-from-the-first-row}

3. Biddu aðstoðarmanninn um að láta næsta skref nota gildi úr fyrstu línunni sem kom til baka, til dæmis fyrsta vörunúmerið eða fyrstu heildarupphæð pöntunar.

   :::tip[Dæmi um fyrirmæli]

   „Láttu næsta skref í þessum verkferli nota vörunúmerið úr fyrstu línunni sem kom til baka og slepptu því ef engar línur komu.“

   :::

Ef lesturinn skilar engum línum er engin fyrsta lína. Bættu við skilyrði svo síðara skref keyri ekki á tóma niðurstöðu.

## Endurtaka skref fyrir hverja línu {#repeat-a-step-for-every-row}

4. Biddu aðstoðarmanninn um að endurtaka skref einu sinni fyrir hverja línu sem kom til baka, til dæmis til að athuga hverja vöru í Business Central.

   :::tip[Dæmi um fyrirmæli]

   „Endurtaktu athugunarskrefið einu sinni fyrir hverja línu sem birgðalesturinn skilaði og segðu mér hversu oft það keyrði.“

   :::

Hafðu lesturinn lítinn þegar skref er endurtekið, því hver lína sem kemur til baka ræsir eina keyrslu í viðbót á skrefinu. Athugaðu fjölda lína áður en þú tímasetur verkferilinn.

## Senda stóra niðurstöðu í næsta skref {#hand-a-large-result-to-the-next-step}

5. Biddu aðstoðarmanninn um að geyma stóra niðurstöðu sem skrá og senda hana í næsta skref.

   :::tip[Dæmi um fyrirmæli]

   „Láttu birgðalesturinn geyma niðurstöðuna sem skrá og senda þá skrá í næsta skref í stað línanna.“

   :::

Næsta skref fær tilvísun í skrána en ekki línurnar. Tilvísunin er tímabundin og er uppurin þegar skrefið nýtir hana, þannig að aðeins eitt síðara skref getur notað hana. Sjá [Litlar og stórar niðurstöður](read-data.md#small-and-large-results). Til að nota gögnin í nokkrum skrefum skaltu lesa þau aftur eða halda eftir þeim gildum sem þú þarft úr litlum lestri.

Nákvæmt orðalag skrefs um fyrri niðurstöður er hluti af leiðbeiningum aðstoðarmannsins sjálfs og þú þarft ekki að skrifa það. Lýstu því sem þú vilt á látlausu máli og athugaðu forskoðun skrefsins áður en þú keyrir.

## Dæmi um fyrirspurnir

Skiptu út lýsingu uppsprettunnar fyrir þá sem kerfisstjórinn gaf þér.

- **Lesa gögn í skrefi verkferils:** "Bættu við skrefi í stöðuverkferilinn minn sem les fyrstu fimm birgðalínurnar úr GUIDE-STOCK gagnagrunninum, keyrðu hann einu sinni og segðu mér hversu margar línur komu til baka."
- **Nota gildi úr fyrstu línu:** "Láttu næsta skref í þessum verkferli nota vörunúmerið úr fyrstu línunni sem kom til baka og slepptu því ef engar línur komu."
- **Endurtaka skref fyrir hverja línu:** "Endurtaktu athugunarskrefið einu sinni fyrir hverja línu sem birgðalesturinn skilaði og segðu mér hversu oft það keyrði."
- **Senda stóra niðurstöðu í næsta skref:** "Láttu birgðalesturinn geyma niðurstöðuna sem skrá og senda þá skrá í næsta skref í stað línanna."
