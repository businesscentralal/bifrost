---
title: "Það sem keðja þarf til að virka"
sidebar_position: 6
description: "Forritin, heimildirnar og byggingareiningarnar sem keðja þarf: lestur, umbreyting, athugun, afritun og aðgerð, gögn milli skrefa, vinna í umferðum og athugun áður en nokkuð er bókað eða sent."
---

Notaðu þessa síðu áður en þú býrð til keðju eða biður fulltrúa að búa hana til. Hún telur upp hvað þarf
að vera til staðar og hvaða byggingareiningar keðja hefur. Um það að búa til keðju og keyra hana á
spjaldinu, sjá [Búa til og keyra keðjur](./playbooks.md).

## Forritin

Skref getur aðeins notað aðgerð úr forriti sem er uppsett. Þegar virkni virðist vanta í keðju vantar
oft aðeins forrit.

| Keðjan á að | Hún þarf |
|---|---|
| Keyra yfirleitt | Bifröst Foundation og Bifröst Orchestrator |
| Lesa eða skrifa skrár, flytja inn skrá um gagnaskiptaskilgreiningu eða flytja gögn út í skrá | Bifröst Attachments |
| Biðja mállíkan að lesa skjal eða gefa úrskurð | Bifröst Language Models og mállíkan sem er sett upp. Sjá [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/) |
| Senda eða taka við rafrænum reikningum | Bifröst Ísland DocEx |
| Senda kröfur, kortaskuldfærslur eða greiðslur í banka | Bifröst Ísland Fjárstýringu |
| Lesa annan gagnagrunn | Bifröst ODBC |
| Vinna með annað svið, til dæmis vöruhús eða verk | Bifröst-forritið fyrir það svið. Sjá [Forrit](/apps/) |

Til að sjá hvað er uppsett skaltu opna **Bifröst-skilaboðagerðir**: þar eru aðgerðir uppsettu
forritanna taldar upp. Veldu **Sannreyna** á keðjuspjaldinu fyrir fyrstu keyrslu. Þá er sagt frá skrefi sem notar aðgerð sem er ekki
tiltæk.

:::tip[Dæmi um fyrirmæli]

„Hvaða Bifröst-forrit þarf keðjan GUIDE-IMPORT og eru þau öll uppsett?“

:::

## Heimildir {#permissions}

| Hver | Þarf |
|---|---|
| Sá sem býr til, keyrir og tímasetur keðjur | `BIFROST PlaybAdm ori` |
| Sá sem aðeins les keðjur og keyrsluskrá þeirra | `BIFROST PlaybVw ori` |
| Sá sem má staðfesta keyrslu, eða hafna henni, sem annar notandi ræsti og sem bíður staðfestingar | `BIFROST PlaybCnf ori` og heimildir fyrir skrefunum á eftir biðinni |
| Sá sem má hafna keyrslu sem annar notandi ræsti og sem bíður staðfestingar | `BIFROST PlaybRej ori` |
| Notandinn sem keðjan keyrir sem, þegar hún sendir drög að tölvupósti sem annar notandi stofnaði | `BIFROST EmailSnd ori`; sjá [Hver má láta Bifröst senda drög](./reports-by-email.md#who-may-send-a-draft) |
| Notandinn sem keðjan keyrir sem | Heimildasamstæður og hlið Bifröst fyrir hverja aðgerð í keðjunni, til dæmis hliðið fyrir bókun í fjárhag |

Keðja keyrir sem notandinn sem keyrir hana; tímasett keðja sem notandinn sem vinnsluraðarfærsla hennar
keyrir sem. Eftir [staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation) notar afgangur
keyrslunnar heimildir þess sem staðfesti. Veittu hvorum notanda það sem skrefin hans þurfa og ekki meira. Í töflur sem kerfisstjórinn ver,
til dæmis uppsetningartöflur, er aðeins hægt að skrifa í samþykktri lotu í uppsetningarham. Sjá
[Heimildasamstæður og hlið](/documentation/end-customers/permissions/) og
[Stjórnaðu því hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/).

## Byggingareiningarnar

```mermaid
flowchart LR
  R["Lesa"] --> T["Umbreyta"] --> C["Athuga"] --> W["Afrita eða framkvæma"]
  C -. "svarið er nei" .-> S["Stöðva, eða fara aðra leið"]
```

| Eining | Hvað hún gerir | Breytir gögnum í Business Central |
|---|---|---|
| **Lesa** | Skref kallar á lesaðgerð: færslur, samtölur, skrá, forskoðun | Nei |
| **Umbreyta** | Skref undirbýr gögn fyrir seinna skref: afritar gildi, setur fast gildi, reiknar með tölur og dagsetningar, snyrtir texta, klippir hann, skiptir honum út eða ber hann saman við mynstur, sníður tölu eða dagsetningu, les JSON- eða XML-texta, skrifar XML, flettir upp gildi í lista, notar sjálfgefið gildi þegar gildi vantar eða sameinar lista. Sjá [Aðgerðir í vörpunum](/help/orchestrator/playbook-card/#operations) | Nei |
| **Athuga** | Skref þar sem svarið er já eða nei. Keðjan heldur áfram aðra hvora leiðina. Nei fellir ekki keyrsluna | Nei |
| **Afrita** | Skref afritar línur úr uppruna í töflu eftir vörpun töfluafritunar, til dæmis innfluttar skráarlínur í færslubók | Já |
| **Framkvæma** | Skref kallar á aðgerð sem stofnar, breytir, bókar eða sendir | Já |

Umbreyting vinnur með gögnin sem keyrslan hefur þegar safnað. Hún getur ekki lesið úr Business Central;
settu lesskref á undan henni. Dæmi eru í [Umbreyta gögnum í keðju](./transform-data.md).

## Gögn milli skrefa

- Seinna skref getur notað hvaða gildi sem er úr svari fyrra skrefs og úr beiðninni sem keyrslan var
  ræst með.
- Fyrra skrefið þarf að geyma gildi sem seinna skref les. Hvað skref geymir er stillt í **Niðurstöðuskráningarslóðir**
  á skrefinu: fylltu reitinn út eða biddu aðstoðarmanninn að láta skrefið geyma gildin sem þú þarft. **Sannreyna** segir frá seinna skrefi
  sem les gildi sem skrefið geymir ekki. Ekki þarf að geyma lista sem seinna skref endurtekur sig yfir.

  :::tip[Dæmi um fyrirmæli]

  „Láttu skref 10 í keðjunni GUIDE-CLAIM geyma viðskiptamannsnúmerið fyrir seinni skref, sannreyndu svo keðjuna og segðu mér hvað kemur fram.“

  :::

- Stór gögn ferðast ekki í svörunum. Skref skrifar þau í skrá í tímabundinni geymslu og skilar auðkenni,
  og næsta skref tekur við auðkenninu.
- Skrá í tímabundinni geymslu tilheyrir notandanum sem kallar. Flestar aðgerðir fjarlægja skrána þegar
  þær hafa notað hana; **Umbreyta XML** les hana og lætur hana vera. Ekki nota sama auðkennið tvisvar
  nema hjálp aðgerðarinnar segi annað: búðu til nýja skrá í hverri umferð.
- Skref getur endurtekið sig fyrir hvert atriði í lista sem fyrra skref skilaði. Ákveddu hvort eitt
  atriði sem bregst á að stöðva keyrsluna eða aðeins koma fram í skýrslu.

## Vinna í umferðum

Þegar magnið er mikið skaltu láta keðjuna taka fastan fjölda í einu þar til ekkert er eftir:

1. Lesskrefið velur aðeins það sem er ólokið, til dæmis reikninga sem eru ekki á virkri kröfu eða
   greiðslur sem eru ekki bókaðar.
2. Næstu skref afgreiða þá umferð og merkja hana sem lokið.
3. Næsta umferð velur aftur. Þar sem það sem er lokið er ekki lengur valið má einfaldlega endurtaka
   umferð sem mistókst, og ekkert er afgreitt tvisvar.
4. Stöðvaðu þegar umferð finnur ekkert, og líka þegar ekkert miðar áfram í umferð. Gefðu upp ástæðuna.

## Athuga áður en nokkuð er bókað eða sent

1. **Forskoðaðu fyrst.** Margar aðgerðir sem bóka eða senda hafa forskoðun sem sýnir hvað myndi gerast
   og breytir engu. Notaðu hana þar sem hún er í boði: settu forskoðunina í eigið skref og lestu fjölda
   og samtölur úr henni.
2. **Athugaðu forskoðunina.** Bættu við athugunarskrefi, til dæmis að færslubókin stemmi eða að fjöldi
   skjala sé sá sem þú býst við.
3. **Settu mörk.** Skref getur aðeins staðfest aðgerð út frá forskoðun hennar upp að þeim fjölda sem þú
   leyfir. Yfir mörkunum bregst skrefið án þess að gera neitt. Sjá
   [Keðjuskref: staðfesting út frá forskoðun](/help/orchestrator/playbook-steps/).
4. **Sendu frávik til manneskju.** Gefðu hverri athugun leið fyrir nei. Sú leið lýkur keyrslunni eða
   skrifar skýrslu; hún giskar ekki.

:::tip[Dæmi um fyrirmæli]

„Athugaðu keðjuna GUIDE-POST: er forskoðun og athugun á undan hverju skrefi sem bókar?“

:::

Skref sem eiga saman má vista saman, þannig að annaðhvort eru þau öll vistuð eða ekkert þeirra.
Bókunarskref geta ekki verið hluti af slíkum hópi. Sjá
[Keðjuskref: vista samhæf skref saman](/help/orchestrator/playbook-steps/#commit-after-step).

## Keyra hana og lesa niðurstöðuna

| Hvernig hún keyrir | Notaðu það fyrir | Gott að vita |
|---|---|---|
| **Keyra núna** á spjaldinu | Fyrstu tilraun með lítið úrtak | Hún keyrir á meðan þú bíður, og þetta er ekki forskoðun: hún gerir það sem skrefin segja |
| Aðstoðarmaður eða kerfi ræsir hana og bíður | Stuttar keyrslur | Sá sem kallar getur hætt að bíða áður en löng keyrsla klárast. Biddu hann að setja langa keyrslu í vinnsluröð í staðinn |
| Í vinnsluröð eða tímasett | Langar keyrslur og dagleg verk | Hún keyrir í bakgrunni sem notandi vinnsluraðarinnar. Vinnsluröðin verður að vera í gangi |

Afritun sem skrifar allar línur eða enga er hafnað yfir gildinu í **Hámarksfjöldi færslna í heildarkeyrslu** á síðunni
[Uppsetning Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/), sjálfgefið 100.000 línur. 5.000 lína mörkin á afritun í forgrunni gilda ekki um
keðjuskref. Sjá [Vinna með töflugögn](./table-data.md).

Lestu niðurstöðuna í **Keyrsluskrá** á keðjuspjaldinu: stöðu keyrslunnar, beiðni og svar hvers skrefs og
fyrsta skrefið sem brást. Seinni villa afturkallar ekki það sem fyrri skref vistuðu, svo athugaðu
færslurnar sem um ræðir áður en þú keyrir aftur. Sjá [Búa til og keyra keðjur](./playbooks.md).

## Næstu skref

- [Búa til og keyra keðjur](./playbooks.md)
- [Keðjur í daglegri notkun: dæmi](./playbooks-in-daily-use.md)
- [Flytja inn skrá með keðju](./file-import.md)
- [Flytja inn skjöl (XML, PDF og PNG)](./import-documents.md)
- [Afstemma yfirlit lánardrottins](./reconcile-vendor-statement.md)
- [Flytja gögn út í skrá](./export-data-to-file.md)
- [Hanna mælaborð fyrir forskoðun](/foundation/preview-dashboards/)
