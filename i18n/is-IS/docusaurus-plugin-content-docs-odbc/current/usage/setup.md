---
title: "Setja upp ODBC-uppsprettur"
sidebar_position: 1
---

Ãessar leiÃ°beiningar eru fyrir kerfisstjÃ³ra sem tengja samÃ¾ykktan ytri gagnagrunn. AÃ° lokum verÃ°ur til uppspretta sem aÃ°stoÃ°armaÃ°ur getur lesiÃ° innan Ã¾eirra aÃ°gangsmarka og takmarkana sem Ã¾Ãº velur.

NotaÃ°u **Leit** (Alt+Q) til aÃ° opna sÃ­Ã°urnar hÃ©r aÃ° neÃ°an. Einnig mÃ¡ velja **Uppsetning BifrÃ¶st ODBC** Ã¡ sÃ­Ã°unni **BifrÃ¶st** til aÃ° opna **ODBC-uppsprettur**.

## DÃ¦mi um fyrirmÃ¦li {#example-prompts}

SlÃ¡Ã°u Ã¾etta inn hjÃ¡ aÃ°stoÃ°armanninum Ã¾egar ODBC hefur veriÃ° sett upp. **GUIDE-STOCK** er tilbÃºinn uppsprettukÃ³Ã°i fyrir samÃ¾ykkt sÃ½nigÃ¶gn. Skiptu honum Ãºt fyrir kÃ³Ã°a uppsprettunnar frÃ¡ kerfisstjÃ³ra. Ã sÃ­Ã°ustu fyrirmÃ¦lunum skaltu einnig velja sÃ½nifyrirtÃ¦kiÃ° og vÃ¶rutÃ¶fluna sem voru staÃ°fest Ã­ skrefinu Ã¡ undan. Settu aldrei tengistreng eÃ°a lykil Ã­ fyrirmÃ¦li.

## Uppsprettur {#sources}

Uppspretta er vistuÃ° tenging Ã­ Business Central viÃ° samÃ¾ykktan ytri gagnagrunn. **KÃ³Ã°i** og **LÃ½sing** segja notendum hvaÃ°a gagnagrunn Ã¾eir velja. KerfisstjÃ³ri velur tengileiÃ°, takmarkar lestur og getur lÃ¦st uppsprettunni Ã¡n Ã¾ess aÃ° eyÃ°a uppsetningunni. OpnaÃ°u **ODBC-uppsprettur** til aÃ° bera saman uppsprettur og sÃ­Ã°an spjald uppsprettu til aÃ° viÃ°halda stillingum hennar.

| Stilling Ã¡ spjaldi uppsprettu | ÃaÃ° sem kerfisstjÃ³ri velur |
| --- | --- |
| **FlutningsleiÃ°** | LeiÃ°in sem Business Central notar til aÃ° nÃ¡ til staÃ°bundna gagnagrunnsmiÃ°larans. Veldu **Relay** fyrir relay-uppsetninguna hÃ©r aÃ° neÃ°an. |
| **Relay-tenging** | VistuÃ° relay-tenging viÃ° rÃ©ttan miÃ°lara. UndirbÃºÃ°u hana Ã¡Ã°ur en hÃºn er valin hÃ©r. |
| **Blob-gÃ¡mur** | ValkvÃ¦Ã°ur lokaÃ°ur gÃ¡mur fyrir stÃ³rar sendingar milli Business Central og miÃ°larans. BÃ¡Ã°ir hlutar Ã¾urfa aÃ° nota sama gÃ¡m. |
| **EingÃ¶ngu lestur** | HafÃ°u Ã¾etta virkt til aÃ° lesa ytri gÃ¶gn. Skipunum sem breyta gÃ¶gnum er hafnaÃ°. ÃÃ³tt hakiÃ° sÃ© tekiÃ° af fÃ¦r aÃ°stoÃ°armaÃ°ur ekki skrifaÃ°gang. Gagnagrunnsnotandinn Ã¾arf einnig aÃ° vera meÃ° eingÃ¶ngu lesaÃ°gang. |
| **LÃ¦st** | Kemur Ã­ veg fyrir notkun uppsprettunnar, Ã¾ar Ã¡ meÃ°al tengiprÃ³fanir og lestur. HafÃ°u nÃ½ja uppsprettu lÃ¦sta Ã¾ar til uppsetningin er tilbÃºin og lÃ¦stu henni aftur viÃ° viÃ°hald. |
| **HÃ¡mark lÃ­na** | Mesti fjÃ¶ldi lÃ­na sem fyrirspurn mÃ¡ skila. BeiÃ°ni um fÃ¦rri lÃ­nur getur minnkaÃ° niÃ°urstÃ¶Ã°una enn frekar. Ef hÃ¡marki er nÃ¡Ã° geta fleiri lÃ­nur passaÃ° viÃ° skilyrÃ°in; takmÃ¶rkuÃ° niÃ°urstaÃ°a er Ã¾vÃ­ ekki endilega tÃ¦mandi. |
| **HÃ¡mark beinnar niÃ°urstÃ¶Ã°u (KB)** | StÃ¦rsta niÃ°urstaÃ°an sem er skilaÃ° beint til aÃ°stoÃ°armannsins. StÃ¦rri niÃ°urstaÃ°a er geymd sem tÃ­mabundin skrÃ¡ Ã­ Business Central sem aÃ°stoÃ°armaÃ°urinn sÃ¦kir. Ãetta rÃ¦Ã°ur afhendingu niÃ°urstÃ¶Ã°unnar en ekki fjÃ¶lda lÃ­na sem mÃ¡ lesa. |
| **TÃ­mamÃ¶rk (sek.)** | Hve margar sekÃºndur fyrirspurn mÃ¡ taka Ã¡Ã°ur en hÃºn rennur Ãºt Ã¡ tÃ­ma. Veldu mÃ¶rk sem henta lestrinum; miÃ°larinn getur haft strangari mÃ¶rk. |

HÃ¡mark lÃ­na gildir Ã¡Ã°ur en niÃ°urstaÃ°an er afhent. Jafnvel fÃ¡ar lÃ­nur geta Ã¾urft tÃ­mabundna skrÃ¡ ef innihald Ã¾eirra er stÃ³rt. Margar stuttar lÃ­nur geta aftur Ã¡ mÃ³ti rÃºmast beint Ã­ svarinu. ValkvÃ¦Ã°ur **Blob-gÃ¡mur** sÃ©r um sendingar til og frÃ¡ miÃ°laranum og er aÃ°skilinn frÃ¡ tÃ­mabundnum niÃ°urstÃ¶Ã°um Ã­ Business Central. SjÃ¡ [Lesa gÃ¶gn Ãºr uppsprettu](read-data.md) um sÃ³kn niÃ°urstaÃ°na og hvernig athuga mÃ¡ hvort Ã¾Ã¦r sÃ©u tÃ¦mandi.

1. Biddu aÃ°stoÃ°armanninn um aÃ° athuga hvort samÃ¾ykkta uppsprettan sÃ© eingÃ¶ngu til lestrar eÃ°a lÃ¦st Ã¡Ã°ur en hÃºn er notuÃ°.

   :::tip[DÃ¦mi um fyrirmÃ¦li]

   "SegÃ°u mÃ©r hvort uppsprettan GUIDE-STOCK sÃ© eingÃ¶ngu til lestrar eÃ°a lÃ¦st."

   :::

## Local SQL Agent

BifrÃ¶st ODBC Ã¾arf miÃ°larann Local SQL Agent. Hann er Windows-Ã¾jÃ³nusta sem kerfisstjÃ³rinn Ã¾inn setur upp viÃ° hliÃ° gagnagrunnsins. MiÃ°larinn tengist Ãºt Ã¡ viÃ° til Azure Relay, svo gagnagrunnurinn Ã¾arf engan aÃ°gang inn frÃ¡ internetinu.

LÃ¡gmarksÃºtgÃ¡fur miÃ°larans:

- Local SQL Agent 1.0.53 eÃ°a nÃ½rri fyrir uppsprettur sem nota tengistreng eÃ°a gagnagrunnsalias.
- Local SQL Agent 1.0.57 eÃ°a nÃ½rri til aÃ° greina Business Central 29 gagnagrunna rÃ©tt.

### SÃ¦kja og staÃ°festa miÃ°larann

- [SÃ¦kja uppsetningarpakkann (LocalSQLAgent.zip)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip).
- [SÃ¦kja SHA-256 gÃ¡tsummuna (LocalSQLAgent.zip.sha256)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip.sha256).
- [SkoÃ°a nÃ½justu ÃºtgÃ¡funa (version.txt)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/version.txt). SkrÃ¡in sÃ½nir nÃ½justu ÃºtgÃ¡fu miÃ°larans.

ÃÃ°ur en Ã¾Ãº setur pakkann upp skaltu keyra Ã¾essa PowerShell-skipun Ã­ mÃ¶ppunni sem inniheldur pakkann sem Ã¾Ãº sÃ³ttir:

```powershell
Get-FileHash .\LocalSQLAgent.zip -Algorithm SHA256
```

BerÃ°u gÃ¡tsummuna Ãºr skipuninni saman viÃ° birta gildiÃ° Ã­ `LocalSQLAgent.zip.sha256`. Settu pakkann aÃ°eins upp ef gildin eru eins. Uppsetningunni er lÃ½st Ã­ kaflanum **Setja upp staÃ°bundna miÃ°larann** hÃ©r aÃ° neÃ°an.


## UndirbÃºa Azure Relay {#prepare-azure-relay}

FÃ¡Ã°u Azure-kerfisstjÃ³ra til aÃ° stofna hybrid-tengingu meÃ° aÃ°skildum sendiaÃ°gangi fyrir Business Central og hlustunaraÃ°gangi fyrir staÃ°bundna miÃ°larann. MiÃ°larinn Ã¾arf dulkÃ³Ã°aÃ°an aÃ°gang Ãºt Ã¡ viÃ° aÃ° Azure Relay. KerfisstjÃ³rinn afhendir sÃ½nilegar tengiupplÃ½singar og sendir aÃ°gangsupplÃ½singar um samÃ¾ykkta Ã¶rugga leiÃ°.

1. LeitaÃ°u aÃ° **ODBC relay-tengingar** og veldu **NÃ½tt**.
2. FÃ¦rÃ°u inn **KÃ³Ã°a** og **LÃ½singu** sem auÃ°kenna tenginguna.
3. Fylltu Ãºt **Azure Relay nafnrÃ½mi**, **Heiti hybrid-tengingar** og **Heiti SAS-lykils** samkvÃ¦mt upplÃ½singum kerfisstjÃ³rans.
4. Veldu **Setja SAS-lykil**, fÃ¦rÃ°u lykilinn inn Ã­ falda reitinn og staÃ°festu. Ekki setja hann Ã­ lÃ½singu eÃ°a annan sÃ½nilegan reit.
5. AthugaÃ°u **Lykill til** Ã¡ spjaldinu. VÃ­sirinn staÃ°festir aÃ° gildi sÃ© vistaÃ° en prÃ³far ekki hvort lykillinn virki.

**Azure Relay nafnrÃ½mi** auÃ°kennir Azure-tilfangiÃ° sem hÃ½sir tenginguna. **Heiti hybrid-tengingar** velur tenginguna sem miÃ°larinn hlustar Ã¡. **Heiti SAS-lykils** auÃ°kennir aÃ°gangsstefnuna; sjÃ¡lft leynigildiÃ° Ã¡ aÃ° fÃ¦ra inn meÃ° **Setja SAS-lykil**.

SjÃ¡ hjÃ¡lp fyrir [ODBC relay-tengingar](/help/odbc/odbc-relay-connections/) og [spjald relay-tengingar](/help/odbc/odbc-relay-connection/).

![ODBC relay-tengingar meÃ° nÃ½rri tilbÃºinni tengingu](/img/guides/is-is/odbc-setup-relay-connections.png)

![Spjald ODBC relay-tengingar meÃ° tilbÃºnum heitum tilfanga](/img/guides/is-is/odbc-setup-relay-card.png)

## UndirbÃºa valkvÃ¦Ã°an blob-gÃ¡m {#prepare-an-optional-blob-container}

LokaÃ°ur Azure Blob-gÃ¡mur getur flutt stÃ¦rri gÃ¶gn. Azure-kerfisstjÃ³ri Ã¾arf fyrst aÃ° stofna gÃ¡minn og Ãºtvega aÃ°gang til lestrar, upphleÃ°slu og hreinsunar. Haltu Ã¾essari tÃ­mabundnu geymslu aÃ°skildri frÃ¡ viÃ°skiptaskjÃ¶lum og gerÃ°u rÃ¡Ã° fyrir endurnÃ½jun aÃ°gangsupplÃ½singa.

1. LeitaÃ°u aÃ° **ODBC blob-gÃ¡mar** og veldu **NÃ½tt**.
2. FÃ¦rÃ°u inn **KÃ³Ã°a**, **LÃ½singu**, **Geymslureikning** og **GÃ¡m**. NotaÃ°u heiti tilfanga en ekki heilan tengistreng.
3. Veldu **AuÃ°kenningartegund** sem samsvarar aÃ°gangsupplÃ½singunum.
4. Veldu **Setja leyndarmÃ¡l**, fÃ¦rÃ°u gildiÃ° inn Ã­ falda reitinn og staÃ°festu.
5. FÃ¡Ã°u kerfisstjÃ³ra til aÃ° stilla miÃ°larann fyrir sama gÃ¡m. Veldu gÃ¡minn Ã¡ uppsprettunni Ã¾egar bÃ¡Ã°ir hlutar eru tilbÃºnir.

**Geymslureikningur** auÃ°kennir Azure-reikninginn og **GÃ¡mur** geymslusvÃ¦Ã°iÃ° innan hans. Veldu **SAS-tÃ³ki** eÃ°a **AÃ°gangslykill reiknings** Ã­ **AuÃ°kenningartegund** eftir Ã¾vÃ­ hvaÃ°a aÃ°gangsgildi kerfisstjÃ³rinn afhenti. **Lykill til** staÃ°festir aÃ° leyndarmÃ¡l hafi veriÃ° vistaÃ°, ekki aÃ° aÃ°gangur hafi veriÃ° prÃ³faÃ°ur.

SjÃ¡ [ODBC blob-gÃ¡mar](/help/odbc/odbc-blob-containers/) og [spjald blob-gÃ¡ms](/help/odbc/odbc-blob-container/).

![ODBC blob-gÃ¡mar meÃ° nÃ½jum tilbÃºnum gÃ¡mi](/img/guides/is-is/odbc-setup-blob-containers.png)

## Setja upp staÃ°bundna miÃ°larann {#install-the-local-agent}

FÃ¡Ã°u Windows- eÃ°a gagnagrunnsstjÃ³ra til aÃ° setja upp samÃ¾ykktan miÃ°lara nÃ¡lÃ¦gt gagnagrunninum. FÃ¡Ã°u viÃ°eigandi uppsetningarpakka og leiÃ°beiningar um stillingar hjÃ¡ kerfisstjÃ³ra eÃ°a innleiÃ°ingaraÃ°ila. StaÃ°festu Ãºtgefanda pakkans fyrir uppsetningu.

1. Settu upp viÃ°eigandi ODBC-rekil. Ef Windows-Ã¾jÃ³nusta notar DSN skaltu stofna **64 bita kerfis-DSN** sem Ã¾jÃ³nustunotandinn hefur aÃ°gang aÃ°.
2. NotaÃ°u sÃ©rstakan Ã¾jÃ³nustunotanda og gagnagrunnsnotanda meÃ° afmarkaÃ°ar lesheimildir aÃ° viÃ°eigandi tÃ¶flum og lÃ½sigÃ¶gnum Ã¾eirra.
3. Stilltu miÃ°larann meÃ° hlustunaraÃ°gangi aÃ° sÃ¶mu relay-tengingu, samÃ¾ykktri gagnagrunnstengingu og samsvarandi dulkÃ³Ã°unarstillingum. Stilltu valkvÃ¦Ã°a gÃ¡minn Ã¡ bÃ¡Ã°um stÃ¶Ã°um.
4. SkrÃ¡Ã°u og rÃ¦stu Windows-Ã¾jÃ³nustuna samkvÃ¦mt leiÃ°beiningunum meÃ° samÃ¾ykkta pakkanum. StaÃ°festu aÃ° Ã¾jÃ³nustunotandinn nÃ¡i til gagnagrunnsins og Azure Relay.

Uppspretta getur notaÃ° tengistreng sem er vistaÃ°ur Ã­ Business Central eÃ°a vistaÃ°a tengingu Ã¡ miÃ°laranum. **Gagnagrunnsalias** er heiti Ã¾eirrar vistuÃ°u tengingar. Ef alias er fyllt Ãºt notar miÃ°larinn vistuÃ°u tenginguna en tengistrengur uppsprettunnar er ekki notaÃ°ur. HafÃ°u alias autt til aÃ° nota tengistrenginn. BÃ¡Ã°ar leiÃ°ir Ã¾urfa **dulkÃ³Ã°unarlykil miÃ°lara** frÃ¡ kerfisstjÃ³ra; ekki setja hann Ã­ spjallskilaboÃ°.

## BÃ¦ta viÃ° uppsprettu og fÃ¦ra inn leyndarmÃ¡l {#add-the-source-and-enter-secrets}

1. LeitaÃ°u aÃ° **ODBC-uppsprettur** og veldu **NÃ½tt**.
2. FÃ¦rÃ°u inn **KÃ³Ã°a** og **LÃ½singu**. HafÃ°u **LÃ¦st** virkt meÃ°an uppsetningu er lokiÃ°, veldu **FlutningsleiÃ°** og sÃ­Ã°an **Relay-tengingu** og, ef viÃ° Ã¡, **Blob-gÃ¡m**.
3. HafÃ°u **EingÃ¶ngu lestur** virkt. Stilltu **HÃ¡mark lÃ­na**, **TÃ­mamÃ¶rk (sek.)** og **HÃ¡mark beinnar niÃ°urstÃ¶Ã°u (KB)** fyrir fyrirhugaÃ°an lestur samkvÃ¦mt kaflanum [Uppsprettur](#sources).
4. Ef notaÃ°ur er tengistrengur skaltu hafa **Gagnagrunnsalias** autt og velja **Setja tengistreng**. FÃ¦rÃ°u tengistreng eÃ°a DSN frÃ¡ kerfisstjÃ³ra inn Ã­ falda reitinn og staÃ°festu. **Tengistrengur til** sÃ½nir aÃ° gildi sÃ© vistaÃ° en staÃ°festir ekki aÃ° tengingin virki.
5. Ef notuÃ° er vistuÃ° tenging Ã¡ miÃ°laranum skaltu fÃ¦ra nÃ¡kvÃ¦mt heiti hennar Ã­ **Gagnagrunnsalias**. Tengistrengur sem er vistaÃ°ur Ã¡ uppsprettunni er ekki notaÃ°ur meÃ°an alias er Ãºtfyllt.
6. Fyrir bÃ¡Ã°ar leiÃ°ir skaltu velja **Setja dulkÃ³Ã°unarlykil miÃ°lara** og fÃ¦ra samsvarandi lykil frÃ¡ kerfisstjÃ³ra inn Ã­ falda reitinn. Hann verndar tengiupplÃ½singarnar sem eru sendar til miÃ°larans og er ekki sÃ½ndur aftur.
7. **Setja AES-lykil**, **AES-lykill til** og **AES-upphafsvigur** tilheyra eldri dulkÃ³Ã°unaruppsetningu. NÃºverandi staÃ°bundni miÃ°lari notar Ã¾au ekki. Ãau koma ekki Ã­ staÃ° **Setja dulkÃ³Ã°unarlykil miÃ°lara**, heldur ekki Ã¾egar tengistrengur er notaÃ°ur.
8. NotaÃ°u eingÃ¶ngu sÃ©rstaka falda reitinn fyrir leyndarmÃ¡l. SjÃ¡ [Setja inn leyndarmÃ¡l](/help/odbc/odbc-secret-entry/). Haltu tengistrengjum og lyklum utan spjalls, skjÃ¡mynda og Ã¾jÃ³nustubeiÃ°na.

SjÃ¡ stillingar Ã¡ [spjaldi uppsprettu](/help/odbc/odbc-source/) og yfirlit Ã¡ [lista yfir uppsprettur](/help/odbc/odbc-sources/).

![Spjald ODBC-uppsprettu meÃ° lÃ¦stri tilbÃºinni uppsprettu og takmÃ¶rkunum hennar](/img/guides/is-is/odbc-setup-source-card.png)

![Svarglugginn Setja inn leyndarmÃ¡l meÃ° fÃ¶ldum sÃ½niinnslÃ¦tti](/img/guides/is-is/odbc-setup-secret-entry.png)

SkjÃ¡myndirnar nota tilbÃºnar uppsetningarfÃ¦rslur. Uppsprettan er lÃ¦st, engar virkar aÃ°gangsupplÃ½singar eru vistaÃ°ar og hÃ¦tt er viÃ° Ã­ svarglugganum eftir myndatÃ¶ku.

## Sannreyna og prÃ³fa {#validate-and-test}

1. Ãegar stillingar eru tilbÃºnar skaltu taka hakiÃ° af **LÃ¦st** og velja **Sannreyna uppsetningu** Ã¡ spjaldi uppsprettunnar.
2. LeiÃ°rÃ©ttu fyrsta atriÃ°iÃ° sem vantar eÃ°a er rangt og endurtaktu. SannprÃ³fun athugar vistaÃ°a uppsprettu, relay-tengingu og nauÃ°synleg aÃ°gangsgildi, Ã¾ar Ã¡ meÃ°al aÃ°gangsgildi valins gÃ¡ms. HÃºn tengist hvorki Azure nÃ© gagnagrunninum. SannprÃ³fun sem tekst jafngildir ekki tengiprÃ³fun sem tekst.
3. Biddu aÃ°stoÃ°armanninn um aÃ° prÃ³fa tengingu viÃ° valda uppsprettu og segja hvaÃ°a gagnagrunnskerfi og rekill svaraÃ°i.

   :::tip[DÃ¦mi um fyrirmÃ¦li]

   "PrÃ³faÃ°u tenginguna viÃ° uppsprettuna GUIDE-STOCK og segÃ°u mÃ©r hvaÃ°a gagnagrunnskerfi og rekill svaraÃ°i."

   :::

4. Biddu aÃ°stoÃ°armanninn um aÃ° lÃ½sa gagnagrunnsupplÃ½singunum Ãºr prÃ³funinni. SkoÃ°aÃ°u **Greiningu gagnagrunns** Ã¡ spjaldi uppsprettunnar meÃ° hliÃ°sjÃ³n af tÃ¶flunni hÃ©r aÃ° neÃ°an.

   :::tip[DÃ¦mi um fyrirmÃ¦li]

   "Taktu saman gagnagrunnsupplÃ½singarnar sem voru vistaÃ°ar viÃ° tengiprÃ³fun Ã¡ uppsprettunni GUIDE-STOCK: tegund gagnagrunns, ÃºtgÃ¡fu kerfis, hlutverk gagnagrunns, rÃ¶Ã°un texta og stafasett, greiningartÃ­ma og fyrirtÃ¦ki. SegÃ°u til ef gildi er Ã³Ã¾ekkt."

   :::

5. Biddu aÃ°stoÃ°armanninn um aÃ° sÃ½na tÃ¶flur og dÃ¡lka samÃ¾ykktu uppsprettunnar Ã¡Ã°ur en Ã¾Ãº velur hvaÃ° Ã¡ aÃ° lesa.

   :::tip[DÃ¦mi um fyrirmÃ¦li]

   "SÃ½ndu mÃ©r tÃ¶flur og dÃ¡lka Ã­ uppsprettunni GUIDE-STOCK svo Ã©g geti valiÃ° vÃ¶rutÃ¶flu samÃ¾ykkta sÃ½nifyrirtÃ¦kisins. Ekki lesa lÃ­nur hennar strax."

   :::

6. Biddu aÃ°stoÃ°armanninn um aÃ° lesa Ã­ mesta lagi tvÃ¶ vÃ¶runÃºmer Ãºr samÃ¾ykktum sÃ½nigÃ¶gnum og segja hvort fleiri lÃ­nur geti passaÃ° viÃ° skilyrÃ°in. AthugaÃ°u dÃ¡lkana og hvort merkt sÃ© aÃ° niÃ°urstaÃ°an sÃ© ekki tÃ¦mandi.

   :::tip[DÃ¦mi um fyrirmÃ¦li]

   "Lestu Ã­ mesta lagi tvÃ¶ vÃ¶runÃºmer, Ã­ rÃ¶Ã° eftir vÃ¶runÃºmeri, Ãºr vÃ¶rutÃ¶flu sÃ½nifyrirtÃ¦kisins sem viÃ° vorum aÃ° finna Ã­ uppsprettunni GUIDE-STOCK. SegÃ°u mÃ©r hvort fleiri lÃ­nur geti passaÃ° viÃ° skilyrÃ°in."

   :::

7. FjarlÃ¦gÃ°u tÃ­mabundnar skrÃ¡r sem voru bÃºnar til viÃ° prÃ³funina. Ef aÃ°gangur bregst skaltu fylgja [lestri gagna og ÃºrrÃ¦Ã°aleit](read-data.md).

### Greining gagnagrunns {#database-detection}

Spjald uppsprettunnar sÃ½nir upplÃ½singar sem voru vistaÃ°ar viÃ° sÃ­Ã°ustu tengiprÃ³fun eÃ°a greiningu gagnagrunns. Ãetta eru niÃ°urstÃ¶Ã°ur, ekki stillingar sem Ã¡ aÃ° fylla Ãºt. PrÃ³faÃ°u aftur eftir breytingu Ã¡ stillingum til aÃ° endurnÃ½ja upplÃ½singarnar. Tenging getur tekist Ã¾Ã³tt sumar upplÃ½singar sÃ©u Ã³Ã¾ekktar eÃ°a auÃ°ar; ekki giska Ã¡ gildi sem vantar.

| Reitur | ÃaÃ° sem hann segir Ã¾Ã©r |
| --- | --- |
| **Heiti rekils / gagnagrunnskerfis** | Rekill eÃ°a gagnagrunnskerfi sem tengiprÃ³funin skilaÃ°i. |
| **Tegund gagnagrunns** | Hvort miÃ°larinn Ã¾ekkir gagnagrunninn sem NAV, Business Central eÃ°a aÃ°ra tegund. |
| **RÃ¶Ã°un** | Reglur gagnagrunnsins um rÃ¶Ã°un og samanburÃ° texta. |
| **Stafasett** | Stafasett sem er leitt af Ã¾essum reglum og notaÃ° viÃ° tÃºlkun texta. |
| **ÃtgÃ¡fa kerfis** | NAV- eÃ°a Business Central ÃºtgÃ¡fa sem gagnagrunnurinn skilar, en ekki ÃºtgÃ¡fa SQL Server. |
| **Hlutverk gagnagrunns** | Hvort gagnagrunnurinn er stakur gagnagrunnur, leigjandagagnagrunnur eÃ°a forritsgagnagrunnur. |
| **Greint Ã¾ann** | HvenÃ¦r greindar upplÃ½singar voru sÃ­Ã°ast vistaÃ°ar. |
| **FyrirtÃ¦ki** | FyrirtÃ¦kjaheiti sem fundust Ã­ gagnagrunninum. Lestu aÃ°eins Ãºr fyrirtÃ¦kinu sem er samÃ¾ykkt fyrir verkefniÃ°. |

LÃ¦stu uppsprettunni viÃ° viÃ°hald. FÃ¡Ã°u kerfisstjÃ³ra til aÃ° samrÃ¦ma breytingar Ã¡ aÃ°gangsupplÃ½singum Ã¡ bÃ¡Ã°um stÃ¶Ã°um, sannreyndu sÃ­Ã°an og prÃ³faÃ°u Ã¡Ã°ur en aÃ°gangur er opnaÃ°ur Ã¡ nÃ½.

NÃ¦st: [Lesa gÃ¶gn Ãºr uppsprettu](read-data.md).
