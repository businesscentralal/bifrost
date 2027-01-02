---
id: bifrost-messages
title: "Bifröst skilaboð"
---

Síðan **Bifröst skilaboð** sýnir öll Bifröst skilaboð sem kerfið hefur móttekið. Skilaboð eru raðuð eftir dagsetningu/tíma í lækkandi röð (nýjust fyrst). Héðan getur þú fylgst með vinnslustöðu, sótt beiðni- og svargögn, reynt aftur eða hætt við bakgrunnsverkefni og breytt gagnafarm beiðna.

## Dálkar

| Dálkur | Lýsing |
| --- | --- |
| **Dagsetning og tími** | Hvenær skilaboðin voru móttekin. |
| **Tegund** | Skilaboðagerð sem ákvarðar hvernig unnið er úr skilaboðunum. |
| **Niðurstaða** | Hvernig vinnslunni lauk: _Tókst_ (grænt) eða _Villa_ (rautt). Auð þar til vinnslu er lokið og fyrir skilaboð sem unnið var úr áður en dálknum var bætt við. Niðurstaðan er hreinsuð þegar unnið er aftur úr skilaboðunum. |
| **Staða** | Staða vinnslunnar: _Í bið_ eftir bakgrunnsverkefni, _Í vinnslu_, _Lokið_ eða _Ekki lokið_, til dæmis þegar hætt var við bakgrunnsverkefnið. Vinnslu skilaboða getur verið lokið þótt hún hafi endað með villu; sjá **Niðurstaða**. |
| **Notandakenni** | Notandinn sem stofnaði skilaboðin. |
| **Svartími (ms)** | Hve langan tíma vinnslan tók, í heilum millisekúndum. |
| **Uppruni** | Ytra kerfið eða forritið sem sendi skilaboðin. |
| **Köllunarleið** | Hvernig kallað var á skilaboðin: í gegnum biðröðina, í gegnum Task API, í gegnum miðlarann eða beint. |
| **Viðfangsefni** | Frjáls texti sem lýsir innihaldi skilaboðanna. |
| **Tungumál** | Tungumálið sem skilaboðin verða unnin á. |
| **Síðast breytt** | Hvenær skilaboðin voru síðast uppfærð í kerfinu. |
| **Kenni** | Einkvæmt auðkenni (GUID) skilaboðanna. Falið sjálfgefið. |
| **Útgáfa** | Útgáfa Bifröst forskriftar (t.d. 1.0). Falin sjálfgefið. |
| **Dagsetning** | Dagsetningarhluti reitsins **Dagsetning og tími**. Falin sjálfgefið. |
| **Efnistegund gagna** | MIME-tegund gagnafarms (t.d. `application/json`). Falin sjálfgefið. |
| **Lengd gagna beiðni** | Stærð (bæti) komandi gagnafarms. Falið sjálfgefið. |
| **Lengd svargagna** | Stærð (bæti) svargagna eftir vinnslu. Falið sjálfgefið. |
| **Kenni bakgrunnsverkefnis** | Auðkenni bakgrunnsverkefnisins. Falið sjálfgefið. |

Notaðu **Sérstilla** til að birta falinn dálk.

## Yfirlit {#views}

| Yfirlit | Sýnir |
| --- | --- |
| **Villur** | Skilaboð þar sem **Niðurstaða** er _Villa_. |
| **Mín skilaboð** | Skilaboð sem þú stofnaðir. |
| **Síðustu 24 klukkustundir** | Skilaboð sem bárust síðustu 24 klukkustundir, talið frá því að yfirlitið er opnað. |

Ef þú ert ekki kerfisstjóri Bifröst sérðu aðeins þín eigin skilaboð í öllum yfirlitum.

## Aðgerðir

### Vinnsla

| Aðgerð | Lýsing |
| --- | --- |
| **Reyna vinnslu aftur** | Enduráætlar bakgrunnsvinnsluna til að vinna aftur úr völdum skilaboðum. Notaðu þegar vinnsla hefur mistekist. Unnið er úr skilaboðunum með heimildum þess notanda sem velur aðgerðina. Sjá [Unnið aftur úr skilaboðum](#processing-a-message-again). |
| **Keyra vinnslu** | Vinnur úr völdum skilaboðum samstillt í núverandi lotu. Aðeins í boði þegar **Kenni bakgrunnsverkefnis** er autt. Kennið helst á skilaboðunum eftir að bakgrunnsverkefni lýkur, svo aðgerðin er óvirk þar til **Hætta við bakgrunnsverkefni** hreinsar það. Unnið er úr skilaboðunum með heimildum þess notanda sem velur aðgerðina. |
| **Hætta við bakgrunnsverkefni** | Hættir við áætlaða bakgrunnsvinnslu og hreinsar **Kenni bakgrunnsverkefnis**. Kennið er einnig hreinsað þegar verkefninu er þegar lokið og þá verður **Keyra vinnslu** virk. |

#### Unnið aftur úr skilaboðum {#processing-a-message-again}

Önnur keyrsla getur stofnað eða bókað sömu gögn aftur. Ef verkefnið er enn í bið eða í gangi spyr **Reyna vinnslu aftur** ekki um staðfestingu: aðgerðin tilkynnir að verkefnið sé í gangi og áætlar ekkert nýtt verkefni. Bíddu þar til verkefninu lýkur eða veldu fyrst **Hætta við bakgrunnsverkefni**.

Þegar verkefnið er ekki lengur í bið eða í gangi nota **Reyna vinnslu aftur** og **Keyra vinnslu** staðfestingarreglurnar hér að neðan. **Keyra vinnslu** krefst þess einnig að **Kenni bakgrunnsverkefnis** sé autt. Sjálfgefna svarið við staðfestingarspurningu er **Nei** og þá breytist ekkert.

| Skilaboðin | Spurning |
| --- | --- |
| Vinnslan tókst | Alltaf. Vistaða svarinu er skipt út ef þú svarar **Já**. |
| Vinnslan mistókst eða engin niðurstaða er skráð | Nema skilaboðagerðin lesi aðeins gögn. Skilaboðin gætu hafa breytt gögnum áður en vinnslan stöðvaðist. |

Ef skilaboðin breytast á meðan spurningin er opin er ekki unnið úr þeim. Endurnýjaðu síðuna og reyndu aftur.

Fyrir skilaboð sem unnið var úr áður en dálknum **Niðurstaða** var bætt við ræður staðan í vistaða svarinu. Ef engin staða er þar teljast skilaboðin hafa mistekist.

[API biðraðarinnar](/help/foundation/bifrost-queue-api/) hafnar því að reyna aftur vinnslu skilaboða sem tókst.

### Beiðni

| Aðgerð | Lýsing |
| --- | --- |
| **Sækja skrá** | Sækir gagnafarm beiðni sem skrá (JSON, XML eða TXT eftir efnistegund). |
| **Breyta** | Opnar [Ritil Bifröst skilaboða](/help/foundation/bifrost-message-editor/) svo þú getir skoðað eða breytt beiðnigögnunum. Ekki í boði ef vinnsla skilaboðanna tókst, svo að vistaða beiðnin sé í samræmi við það sem var gert. **Viðfangsefni** er lokað af sömu ástæðu. |

### Svar

| Aðgerð | Lýsing |
| --- | --- |
| **Sækja skrá** | Sækir niðurstöðu vinnslu / svargögn sem skrá. |

## Upplýsingareitir

-   **Gögn beiðni** – sýnir komandi gagnafarm valins skilaboðs. Sjá [Beiðni Bifröst](/help/foundation/bifrost-request/).
-   **Svargögn** – sýnir svargögnin eftir vinnslu. Sjá [Svar Bifröst](/help/foundation/bifrost-response/).
