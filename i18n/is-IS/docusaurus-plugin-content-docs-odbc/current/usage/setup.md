---
title: "Setja upp ODBC-uppsprettur"
sidebar_position: 1
---

Þessar leiðbeiningar eru fyrir kerfisstjóra sem tengja samþykktan ytri gagnagrunn. Að lokum verður til uppspretta sem aðstoðarmaður getur lesið innan þeirra aðgangsmarka og takmarkana sem þú velur.

ODBC-síðurnar finnast ekki í leitinni. Opnaðu þær á [síðunni **Bifröst**](/help/foundation/bifrost/), með hnappnum **Uppsetning** í valmyndastikunni eða úr **Tengt**: **Uppsetning Bifröst ODBC** opnar **ODBC-uppsprettur**, og **ODBC relay-tengingar** og **ODBC blob-gámar** opna hina listana tvo. Þú sérð aðgerð aðeins þegar þú mátt opna síðuna sem hún opnar.

## Dæmi um fyrirmæli {#example-prompts}

Sláðu þetta inn hjá aðstoðarmanninum þegar ODBC hefur verið sett upp. **GUIDE-STOCK** er tilbúinn uppsprettukóði fyrir samþykkt sýnigögn. Skiptu honum út fyrir kóða uppsprettunnar frá kerfisstjóra. Í síðustu fyrirmælunum skaltu einnig velja sýnifyrirtækið og vörutöfluna sem voru staðfest í skrefinu á undan. Settu aldrei tengistreng eða lykil í fyrirmæli.

## Uppsprettur {#sources}

Uppspretta er vistuð tenging í Business Central við samþykktan ytri gagnagrunn. **Kóði** og **Lýsing** segja notendum hvaða gagnagrunn þeir velja. Kerfisstjóri velur tengileið, takmarkar lestur og getur læst uppsprettunni án þess að eyða uppsetningunni. Opnaðu **ODBC-uppsprettur** til að bera saman uppsprettur og síðan spjald uppsprettu til að viðhalda stillingum hennar.

| Stilling á spjaldi uppsprettu | Það sem kerfisstjóri velur |
| --- | --- |
| **Flutningsleið** | Leiðin sem Business Central notar til að ná til staðbundna gagnagrunnsmiðlarans. Veldu **Relay** fyrir relay-uppsetninguna hér að neðan. |
| **Relay-tenging** | Vistuð relay-tenging við réttan miðlara. Undirbúðu hana áður en hún er valin hér. |
| **Blob-gámur** | Valkvæður lokaður gámur fyrir stórar sendingar milli Business Central og miðlarans. Báðir hlutar þurfa að nota sama gám. |
| **Eingöngu lestur** | Hafðu þetta virkt til að lesa ytri gögn. Skipunum sem breyta gögnum er hafnað. Þótt hakið sé tekið af fær aðstoðarmaður ekki skrifaðgang. Gagnagrunnsnotandinn þarf einnig að vera með eingöngu lesaðgang. *Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.* Skrifuppspretta er aðskilin: taktu hakið af **Eingöngu lestur** þar. Sjá [Skrifa gögn](write-data.md). |
| **Læst** | Kemur í veg fyrir notkun uppsprettunnar, þar á meðal tengiprófanir og lestur. Hafðu nýja uppsprettu læsta þar til uppsetningin er tilbúin og læstu henni aftur við viðhald. |
| **Hámark lína** | Mesti fjöldi lína sem fyrirspurn má skila. Beiðni um færri línur getur minnkað niðurstöðuna enn frekar. Ef hámarki er náð geta fleiri línur passað við skilyrðin; takmörkuð niðurstaða er því ekki endilega tæmandi. |
| **Hámark beinnar niðurstöðu (KB)** | Stærsta niðurstaðan sem er skilað beint til aðstoðarmannsins. Stærri niðurstaða er geymd sem tímabundin skrá í Business Central sem aðstoðarmaðurinn sækir. Þetta ræður afhendingu niðurstöðunnar en ekki fjölda lína sem má lesa. |
| **Tímamörk (sek.)** | Hve margar sekúndur fyrirspurn má taka áður en hún rennur út á tíma. Veldu mörk sem henta lestrinum; miðlarinn getur haft strangari mörk. |

Hámark lína gildir áður en niðurstaðan er afhent. Jafnvel fáar línur geta þurft tímabundna skrá ef innihald þeirra er stórt. Margar stuttar línur geta aftur á móti rúmast beint í svarinu. Valkvæður **Blob-gámur** sér um sendingar til og frá miðlaranum og er aðskilinn frá tímabundnum niðurstöðum í Business Central. Sjá [Lesa gögn úr uppsprettu](read-data.md) um sókn niðurstaðna og hvernig athuga má hvort þær séu tæmandi.

1. Biddu aðstoðarmanninn um að athuga hvort samþykkta uppsprettan sé eingöngu til lestrar eða læst áður en hún er notuð.

   :::tip[Dæmi um fyrirmæli]

   "Segðu mér hvort uppsprettan GUIDE-STOCK sé eingöngu til lestrar eða læst."

   :::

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


## Undirbúa Azure Relay {#prepare-azure-relay}

Fáðu Azure-kerfisstjóra til að stofna hybrid-tengingu með aðskildum sendiaðgangi fyrir Business Central og hlustunaraðgangi fyrir staðbundna miðlarann. Miðlarinn þarf dulkóðaðan aðgang út á við að Azure Relay. Kerfisstjórinn afhendir sýnilegar tengiupplýsingar og sendir aðgangsupplýsingar um samþykkta örugga leið.

1. Veldu **Uppsetning** og síðan **ODBC relay-tengingar** á síðunni **Bifröst**. Veldu **Nýtt**.
2. Færðu inn **Kóða** og **Lýsingu** sem auðkenna tenginguna.
3. Fylltu út **Azure Relay nafnrými**, **Heiti hybrid-tengingar** og **Heiti SAS-lykils** samkvæmt upplýsingum kerfisstjórans.
4. Veldu **Setja SAS-lykil**, færðu lykilinn inn í falda reitinn og staðfestu. Ekki setja hann í lýsingu eða annan sýnilegan reit.
5. Athugaðu **Lykill til** á spjaldinu. Vísirinn staðfestir að gildi sé vistað en prófar ekki hvort lykillinn virki.

**Azure Relay nafnrými** auðkennir Azure-tilfangið sem hýsir tenginguna. **Heiti hybrid-tengingar** velur tenginguna sem miðlarinn hlustar á. **Heiti SAS-lykils** auðkennir aðgangsstefnuna; sjálft leynigildið á að færa inn með **Setja SAS-lykil**.

Sjá hjálp fyrir [ODBC relay-tengingar](/help/odbc/odbc-relay-connections/) og [spjald relay-tengingar](/help/odbc/odbc-relay-connection/).

![ODBC relay-tengingar með nýrri tilbúinni tengingu](/img/guides/is-is/odbc-setup-relay-connections.png)

![Spjald ODBC relay-tengingar með tilbúnum heitum tilfanga](/img/guides/is-is/odbc-setup-relay-card.png)

## Undirbúa valkvæðan blob-gám {#prepare-an-optional-blob-container}

Lokaður Azure Blob-gámur getur flutt stærri gögn. Azure-kerfisstjóri þarf fyrst að stofna gáminn og útvega aðgang til lestrar, upphleðslu og hreinsunar. Haltu þessari tímabundnu geymslu aðskildri frá viðskiptaskjölum og gerðu ráð fyrir endurnýjun aðgangsupplýsinga.

1. Veldu **Uppsetning** og síðan **ODBC blob-gámar** á síðunni **Bifröst**. Veldu **Nýtt**.
2. Færðu inn **Kóða**, **Lýsingu**, **Geymslureikning** og **Gám**. Notaðu heiti tilfanga en ekki heilan tengistreng.
3. Veldu **Auðkenningartegund** sem samsvarar aðgangsupplýsingunum.
4. Veldu **Setja leyndarmál**, færðu gildið inn í falda reitinn og staðfestu.
5. Fáðu kerfisstjóra til að stilla miðlarann fyrir sama gám. Veldu gáminn á uppsprettunni þegar báðir hlutar eru tilbúnir.

**Geymslureikningur** auðkennir Azure-reikninginn og **Gámur** geymslusvæðið innan hans. Veldu **SAS-tóki** eða **Aðgangslykill reiknings** í **Auðkenningartegund** eftir því hvaða aðgangsgildi kerfisstjórinn afhenti. **Lykill til** staðfestir að leyndarmál hafi verið vistað, ekki að aðgangur hafi verið prófaður.

**Ef Blob-lestur mistekst:** opnaðu **Viðbótastjórnun**, veldu **System Application**, síðan **Setja upp** og kveiktu á **Leyfa HttpClient-beiðnir**; kveiktu svo á því fyrir ODBC-forritið. Athugaðu síðan útleiðandi aðgang, DNS og TLS fyrir blob-þjónustuna og reyndu aftur. Forritið breytir aldrei stillingunni.

Sjá [ODBC blob-gámar](/help/odbc/odbc-blob-containers/) og [spjald blob-gáms](/help/odbc/odbc-blob-container/).

![ODBC blob-gámar með nýjum tilbúnum gámi](/img/guides/is-is/odbc-setup-blob-containers.png)

## Setja upp staðbundna miðlarann {#install-the-local-agent}

Fáðu Windows- eða gagnagrunnsstjóra til að setja upp samþykktan miðlara nálægt gagnagrunninum. Fáðu viðeigandi uppsetningarpakka og leiðbeiningar um stillingar hjá kerfisstjóra eða innleiðingaraðila. Staðfestu útgefanda pakkans fyrir uppsetningu.

1. Settu upp viðeigandi ODBC-rekil. Ef Windows-þjónusta notar DSN skaltu stofna **64 bita kerfis-DSN** sem þjónustunotandinn hefur aðgang að.
2. Notaðu sérstakan þjónustunotanda og gagnagrunnsnotanda með afmarkaðar lesheimildir að viðeigandi töflum og lýsigögnum þeirra.
3. Stilltu miðlarann með hlustunaraðgangi að sömu relay-tengingu, samþykktri gagnagrunnstengingu og samsvarandi dulkóðunarstillingum. Stilltu valkvæða gáminn á báðum stöðum.
4. Skráðu og ræstu Windows-þjónustuna samkvæmt leiðbeiningunum með samþykkta pakkanum. Staðfestu að þjónustunotandinn nái til gagnagrunnsins og Azure Relay.

Uppspretta getur notað tengistreng sem er vistaður í Business Central eða vistaða tengingu á miðlaranum. **Gagnagrunnsalias** er heiti þeirrar vistuðu tengingar. Ef alias er fyllt út notar miðlarinn vistuðu tenginguna en tengistrengur uppsprettunnar er ekki notaður. Hafðu alias autt til að nota tengistrenginn. Báðar leiðir þurfa **dulkóðunarlykil miðlara** frá kerfisstjóra; ekki setja hann í spjallskilaboð.

## Bæta við uppsprettu og færa inn leyndarmál {#add-the-source-and-enter-secrets}

1. Veldu **Uppsetning** og síðan **Uppsetning Bifröst ODBC** á síðunni **Bifröst** til að opna **ODBC-uppsprettur**. Veldu **Nýtt**.
2. Færðu inn **Kóða** og **Lýsingu**. Hafðu **Læst** virkt meðan uppsetningu er lokið, veldu **Flutningsleið** og síðan **Relay-tengingu** og, ef við á, **Blob-gám**.
3. Hafðu **Eingöngu lestur** virkt. Stilltu **Hámark lína**, **Tímamörk (sek.)** og **Hámark beinnar niðurstöðu (KB)** fyrir fyrirhugaðan lestur samkvæmt kaflanum [Uppsprettur](#sources).
4. Ef notaður er tengistrengur skaltu hafa **Gagnagrunnsalias** autt og velja **Setja tengistreng**. Færðu tengistreng eða DSN frá kerfisstjóra inn í falda reitinn og staðfestu. **Tengistrengur til** sýnir að gildi sé vistað en staðfestir ekki að tengingin virki.
5. Ef notuð er vistuð tenging á miðlaranum skaltu færa nákvæmt heiti hennar í **Gagnagrunnsalias**. Tengistrengur sem er vistaður á uppsprettunni er ekki notaður meðan alias er útfyllt.
6. Fyrir báðar leiðir skaltu velja **Setja dulkóðunarlykil miðlara** og færa samsvarandi lykil frá kerfisstjóra inn í falda reitinn. Hann verndar tengiupplýsingarnar sem eru sendar til miðlarans og er ekki sýndur aftur.
7. Notaðu eingöngu sérstaka falda reitinn fyrir leyndarmál. Sjá [Setja inn leyndarmál](/help/odbc/odbc-secret-entry/). Haltu tengistrengjum og lyklum utan spjalls, skjámynda og þjónustubeiðna.

Sjá stillingar á [spjaldi uppsprettu](/help/odbc/odbc-source/) og yfirlit á [lista yfir uppsprettur](/help/odbc/odbc-sources/).


![Svarglugginn Setja inn leyndarmál með földum sýniinnslætti](/img/guides/is-is/odbc-setup-secret-entry.png)

Skjámyndirnar nota tilbúnar uppsetningarfærslur. Uppsprettan er læst, engar virkar aðgangsupplýsingar eru vistaðar og hætt er við í svarglugganum eftir myndatöku.

## Sannreyna og prófa {#validate-and-test}

1. Þegar stillingar eru tilbúnar skaltu taka hakið af **Læst** og velja **Sannreyna uppsetningu** á spjaldi uppsprettunnar.
2. Leiðréttu fyrsta atriðið sem vantar eða er rangt og endurtaktu. Aðgerðin athugar vistaða uppsprettu, relay-tengingu og nauðsynleg aðgangsgildi, þar á meðal aðgangsgildi valins gáms. Þegar þær athuganir standast prófar hún tenginguna í gegnum staðbundna miðlarann og uppfærir greiningarreiti gagnagrunns. Ef tenging mistekst birtast leiðbeiningar um hvað þarf að athuga næst.
3. Biddu aðstoðarmanninn um að prófa tengingu við valda uppsprettu og segja hvaða gagnagrunnskerfi og rekill svaraði.

   :::tip[Dæmi um fyrirmæli]

   "Prófaðu tenginguna við uppsprettuna GUIDE-STOCK og segðu mér hvaða gagnagrunnskerfi og rekill svaraði."

   :::

4. Biddu aðstoðarmanninn um að lýsa gagnagrunnsupplýsingunum úr prófuninni. Skoðaðu **Greiningu gagnagrunns** á spjaldi uppsprettunnar með hliðsjón af töflunni hér að neðan.

   :::tip[Dæmi um fyrirmæli]

   "Taktu saman gagnagrunnsupplýsingarnar sem voru vistaðar við tengiprófun á uppsprettunni GUIDE-STOCK: tegund gagnagrunns, útgáfu kerfis, hlutverk gagnagrunns, röðun texta og stafasett, greiningartíma og fyrirtæki. Segðu til ef gildi er óþekkt."

   :::

5. Biddu aðstoðarmanninn um að sýna töflur og dálka samþykktu uppsprettunnar áður en þú velur hvað á að lesa.

   :::tip[Dæmi um fyrirmæli]

   "Sýndu mér töflur og dálka í uppsprettunni GUIDE-STOCK svo ég geti valið vörutöflu samþykkta sýnifyrirtækisins. Ekki lesa línur hennar strax."

   :::

6. Biddu aðstoðarmanninn um að lesa í mesta lagi tvö vörunúmer úr samþykktum sýnigögnum og segja hvort fleiri línur geti passað við skilyrðin. Athugaðu dálkana og hvort merkt sé að niðurstaðan sé ekki tæmandi.

   :::tip[Dæmi um fyrirmæli]

   "Lestu í mesta lagi tvö vörunúmer, í röð eftir vörunúmeri, úr vörutöflu sýnifyrirtækisins sem við vorum að finna í uppsprettunni GUIDE-STOCK. Segðu mér hvort fleiri línur geti passað við skilyrðin."

   :::

7. Fjarlægðu tímabundnar skrár sem voru búnar til við prófunina. Ef aðgangur bregst skaltu fylgja [lestri gagna og úrræðaleit](read-data.md).

### Greining gagnagrunns {#database-detection}

Spjald uppsprettunnar sýnir upplýsingar sem voru vistaðar við síðustu tengiprófun eða greiningu gagnagrunns. Þetta eru niðurstöður, ekki stillingar sem á að fylla út. Prófaðu aftur eftir breytingu á stillingum til að endurnýja upplýsingarnar. Tenging getur tekist þótt sumar upplýsingar séu óþekktar eða auðar; ekki giska á gildi sem vantar.

| Reitur | Það sem hann segir þér |
| --- | --- |
| **Heiti rekils / gagnagrunnskerfis** | Rekill eða gagnagrunnskerfi sem tengiprófunin skilaði. |
| **Tegund gagnagrunns** | Hvort miðlarinn þekkir gagnagrunninn sem NAV, Business Central eða aðra tegund. |
| **Röðun** | Reglur gagnagrunnsins um röðun og samanburð texta. |
| **Stafasett** | Stafasett sem er leitt af þessum reglum og notað við túlkun texta. |
| **Útgáfa kerfis** | NAV- eða Business Central útgáfa sem gagnagrunnurinn skilar, en ekki útgáfa SQL Server. |
| **Hlutverk gagnagrunns** | Hvort gagnagrunnurinn er stakur gagnagrunnur, leigjandagagnagrunnur eða forritsgagnagrunnur. |
| **Greint þann** | Hvenær greindar upplýsingar voru síðast vistaðar. |
| **Fyrirtæki** | Fyrirtækjaheiti sem fundust í gagnagrunninum. Lestu aðeins úr fyrirtækinu sem er samþykkt fyrir verkefnið. |

Læstu uppsprettunni við viðhald. Fáðu kerfisstjóra til að samræma breytingar á aðgangsupplýsingum á báðum stöðum, sannreyndu síðan og prófaðu áður en aðgangur er opnaður á ný.

Næst: [Lesa gögn úr uppsprettu](read-data.md).
