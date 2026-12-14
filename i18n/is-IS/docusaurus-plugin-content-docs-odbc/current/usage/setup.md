---
title: "Setja upp ODBC-uppsprettur"
sidebar_position: 1
---

Þessar leiðbeiningar eru fyrir kerfisstjóra sem tengja samþykktan ytri gagnagrunn. Að lokum verður til uppspretta sem aðstoðarmaður getur lesið innan þeirra aðgangsmarka og takmarkana sem þú velur.

Notaðu **Leit** (Alt+Q) til að opna síðurnar hér að neðan. Einnig má velja **Uppsetning Bifröst ODBC** á síðunni **Bifröst** til að opna **ODBC-uppsprettur**.

## Local SQL Agent

Bifröst ODBC þarf miðlarann Local SQL Agent. Hann er Windows-þjónusta sem kerfisstjórinn þinn setur upp við hlið gagnagrunnsins. Miðlarinn tengist út á við til Azure Relay, svo gagnagrunnurinn þarf engan aðgang inn frá internetinu.

Lágmarksútgáfur miðlarans:

- Local SQL Agent 1.0.53 eða nýrri fyrir uppsprettur sem nota tengistreng eða gagnagrunnsalias.
- Local SQL Agent 1.0.57 eða nýrri til að greina Business Central 29 gagnagrunna rétt.

### Sækja og staðfesta miðlarann

- [Sækja uppsetningarpakkann (LocalSQLAgent.zip)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip).
- [Sækja SHA-256 gátsummuna (LocalSQLAgent.zip.sha256)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip.sha256).
- [Skoða nýjustu útgáfuna (version.txt)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/version.txt). Skráin sýnir nýjustu útgáfu miðlarans.

Áður en þú setur pakkann upp skaltu keyra þessa PowerShell-skipun í möppunni sem inniheldur pakkann sem þú sóttir:

```powershell
Get-FileHash .\LocalSQLAgent.zip -Algorithm SHA256
```

Berðu gátsummuna úr skipuninni saman við birta gildið í `LocalSQLAgent.zip.sha256`. Settu pakkann aðeins upp ef gildin eru eins. Uppsetningunni er lýst í kaflanum **Setja upp staðbundna miðlarann** hér að neðan.

## Undirbúa Azure Relay

Fáðu Azure-kerfisstjóra til að stofna hybrid-tengingu með aðskildum sendiaðgangi fyrir Business Central og hlustunaraðgangi fyrir staðbundna miðlarann. Miðlarinn þarf dulkóðaðan aðgang út á við að Azure Relay. Kerfisstjórinn afhendir sýnilegar tengiupplýsingar og sendir aðgangsupplýsingar um samþykkta örugga leið.

1. Leitaðu að **ODBC relay-tengingar** og veldu **Nýtt**.
2. Færðu inn **Kóða** og **Lýsingu** sem auðkenna tenginguna.
3. Fylltu út **Azure Relay nafnrými**, **Heiti hybrid-tengingar** og **Heiti SAS-lykils** samkvæmt upplýsingum kerfisstjórans.
4. Veldu **Setja SAS-lykil**, færðu lykilinn inn í falda reitinn og staðfestu. Ekki setja hann í lýsingu eða annan sýnilegan reit.
5. Athugaðu **Lykill til** á spjaldinu. Vísirinn staðfestir að gildi sé vistað en prófar ekki hvort lykillinn virki.

Sjá hjálp fyrir [ODBC relay-tengingar](/help/odbc/odbc-relay-connections/) og [spjald relay-tengingar](/help/odbc/odbc-relay-connection/).

![ODBC relay-tengingar með nýrri tilbúinni tengingu](/img/guides/is-is/odbc-setup-relay-connections.png)

![Spjald ODBC relay-tengingar með tilbúnum heitum tilfanga](/img/guides/is-is/odbc-setup-relay-card.png)

## Undirbúa valkvæðan blob-gám

Lokaður Azure Blob-gámur getur flutt stærri gögn. Azure-kerfisstjóri þarf fyrst að stofna gáminn og útvega aðgang til lestrar, upphleðslu og hreinsunar. Haltu þessari tímabundnu geymslu aðskildri frá viðskiptaskjölum og gerðu ráð fyrir endurnýjun aðgangsupplýsinga.

1. Leitaðu að **ODBC blob-gámar** og veldu **Nýtt**.
2. Færðu inn **Kóða**, **Lýsingu**, **Geymslureikning** og **Gám**. Notaðu heiti tilfanga en ekki heilan tengistreng.
3. Veldu **Auðkenningartegund** sem samsvarar aðgangsupplýsingunum.
4. Veldu **Setja leyndarmál**, færðu gildið inn í falda reitinn og staðfestu.
5. Stilltu miðlarann fyrir sama gám. Veldu gáminn á uppsprettunni þegar báðir hlutar eru tilbúnir.

Sjá [ODBC blob-gámar](/help/odbc/odbc-blob-containers/) og [spjald blob-gáms](/help/odbc/odbc-blob-container/).

![ODBC blob-gámar með nýjum tilbúnum gámi](/img/guides/is-is/odbc-setup-blob-containers.png)

## Setja upp staðbundna miðlarann

Fáðu Windows- eða gagnagrunnsstjóra til að setja upp samþykktan miðlara nálægt gagnagrunninum. Fáðu viðeigandi uppsetningarpakka og leiðbeiningar um stillingar hjá kerfisstjóra eða innleiðingaraðila. Staðfestu útgefanda pakkans fyrir uppsetningu.

1. Settu upp viðeigandi ODBC-rekil. Ef Windows-þjónusta notar DSN skaltu stofna **64 bita kerfis-DSN** sem þjónustunotandinn hefur aðgang að.
2. Notaðu sérstakan þjónustunotanda og gagnagrunnsnotanda með afmarkaðar lesheimildir að viðeigandi töflum og lýsigögnum þeirra.
3. Stilltu miðlarann með hlustunaraðgangi að sömu relay-tengingu, samþykktri gagnagrunnstengingu og samsvarandi dulkóðunarstillingum. Stilltu valkvæða gáminn á báðum stöðum.
4. Skráðu og ræstu Windows-þjónustuna samkvæmt leiðbeiningunum með samþykkta pakkanum. Staðfestu að þjónustunotandinn nái til gagnagrunnsins og Azure Relay.

Uppspretta getur notað tengistreng eða gagnagrunnsalias. Veldu þá leið sem uppsetti miðlarinn styður; dulkóðunarstillingarnar eru ólíkar. Ekki blanda saman leiðbeiningum fyrir mismunandi miðlara.

## Bæta við uppsprettu og færa inn leyndarmál

1. Leitaðu að **ODBC-uppsprettur** og veldu **Nýtt**.
2. Færðu inn **Kóða** og **Lýsingu** og veldu síðan **Relay-tengingu** og, ef við á, **Blob-gám**.
3. Hafðu **Eingöngu lestur** virkt. Stilltu **Hámark lína**, **Tímamörk (sek.)** og **Hámark beinnar niðurstöðu (KB)** eftir fyrirhugaðri notkun.
4. Ef notaður er tengistrengur skaltu velja **Setja tengistreng** og **Setja AES-lykil** og færa síðan inn samsvarandi **AES-upphafsvigur**.
5. Ef notað er gagnagrunnsalias skaltu færa það inn í **Gagnagrunnsalias** eins og það er stillt á miðlaranum og velja **Setja dulkóðunarlykil miðlara**. Þessi leið notar hvorki tengistreng né AES-upphafsvigur.
6. Notaðu eingöngu sérstaka falda reitinn fyrir leyndarmál. Sjá [Setja inn leyndarmál](/help/odbc/odbc-secret-entry/). Ekki hafa aðgangsupplýsingar á skjámyndum eða í þjónustubeiðnum.

Sjá stillingar á [spjaldi uppsprettu](/help/odbc/odbc-source/) og yfirlit á [lista yfir uppsprettur](/help/odbc/odbc-sources/).

![Spjald ODBC-uppsprettu með læstri tilbúinni uppsprettu og takmörkunum hennar](/img/guides/is-is/odbc-setup-source-card.png)

![Svarglugginn Setja inn leyndarmál með földum sýniinnslætti](/img/guides/is-is/odbc-setup-secret-entry.png)

Skjámyndirnar nota tilbúnar uppsetningarfærslur. Uppsprettan er læst, engar virkar aðgangsupplýsingar eru vistaðar og hætt er við í svarglugganum eftir myndatöku.

## Sannreyna og prófa

1. Þegar stillingar eru tilbúnar skaltu ganga úr skugga um að uppsprettan sé ekki **Læst** og velja **Sannreyna uppsetningu** á spjaldinu.

   :::tip[Dæmi um fyrirmæli]

   „Er GUIDE-STOCK uppsprettan eingöngu til lestrar og er hún læst?“

   :::

2. Leiðréttu fyrsta atriðið sem vantar eða er rangt og endurtaktu. Sannprófun athugar vistaða uppsetningu en tengist hvorki Azure né gagnagrunninum.
3. Biddu aðstoðarmann eða samþættingu um að prófa tengingu við valda uppsprettu. Tengiprófun sem tekst auðkennir gagnagrunnskerfi og rekil. Spjald uppsprettunnar getur einnig sýnt greindar upplýsingar um gagnagrunninn.

   :::tip[Dæmi um fyrirmæli]

   „Prófaðu tenginguna við GUIDE-STOCK uppsprettuna og segðu mér hvaða rekill og hvaða gagnagrunnskerfi svaraði.“

   :::

4. Sæktu lýsigögn og síðan lítið gagnasafn úr samþykktum prófunargögnum. Athugaðu dálka, hámark lína og hvort niðurstaðan sé tæmandi.

   :::tip[Dæmi um fyrirmæli]

   „Segðu mér eftir prófunina hvort GUIDE-STOCK uppsprettan líti út eins og Business Central gagnagrunnur og hvaða fyrirtæki hún sýnir.“

   :::

5. Fjarlægðu tímabundin gögn og skrár sem voru búin til við prófunina. Ef aðgangur bregst skaltu fylgja [lestri gagna og úrræðaleit](read-data.md).

**Læst** kemur í veg fyrir notkun uppsprettu meðan á viðhaldi stendur. Stöðvaðu þjónustuna áður en aðgangsupplýsingar eru endurnýjaðar, uppfærðu báða hluta og ræstu síðan aftur. Prófaðu tenginguna áður en aðgangur er opnaður á ný.

Næst: [Lesa gögn úr uppsprettu](read-data.md).
