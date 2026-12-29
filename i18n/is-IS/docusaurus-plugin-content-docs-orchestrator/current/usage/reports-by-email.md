---
title: "Skýrslur í tölvupósti með keðju: dæmi"
sidebar_position: 12
description: "Tvö dæmi um keðju sem safnar tölum, lætur mállíkan setja þær upp sem HTML og sendir niðurstöðuna í tölvupósti: mánaðarlegt yfirlit til hvers viðskiptamanns og sala gærdagsins til þín. Fyrst drög, og sending sem sérstakt skref."
---

Þetta eru tvö dæmi um skýrslu sem keðja býr til og sendir í tölvupósti: önnur fer til viðskiptamanna
og hin til þín. Eins og hin [dæmin](./playbooks-in-daily-use.md) fylgja þau ekki forritunum. Notaðu þau
sem fyrirmynd að þínum eigin skýrslum. Um smíði keðju, sjá [Búa til og keyra keðjur](./playbooks.md) og
[Það sem keðja þarf til að virka](./what-a-playbook-needs.md).

| Dæmi | Fer til | Keyrir | Breytir gögnum |
|---|---|---|---|
| [1. Mánaðarlegt yfirlit viðskiptamanns](#monthly-customer-statement) | Hvers viðskiptamanns með færslur í síðasta mánuði og netfang | 10. hvers mánaðar | Nei. Hún býr til drög að tölvupósti og sendir þau þegar þú kveikir á því |
| [2. Sala gærdagsins](#yesterdays-sales) | Notandans sem keðjan keyrir sem | Á hverjum morgni | Nei. Hún býr til einn tölvupóst og sendir hann |

## Mynstrið sem þau eiga sameiginlegt {#the-pattern-they-share}

```mermaid
flowchart LR
  R["Föst skref safna tölunum og leggja þær saman"] --> M["Líkanið skrifar HTML"] --> D["Drög að tölvupósti í Business Central"] --> S["Senda"]
  D -. "slökkt er á sendingarskrefinu" .-> P["Manneskja les drögin og sendir þau"]
```

1. **Keðjan leggur til tölurnar; líkanið setur þær aðeins upp.** Föst skref lesa færslurnar og leggja
   saman samtölurnar. Líkanið fær þær sem gögn. Segðu því að nota tölurnar nákvæmlega eins og þær eru
   gefnar, að bæta engu við og reikna ekkert, og að svara eingöngu með HTML: án skýringa í kring og án
   kóðaramma.
2. **Að búa til drögin og að senda þau eru tvö skref.** Skrefið sem býr til drögin vistar tölvupóstinn
   sem drög í **Úthólf tölvupósts** og sendir ekkert. Síðara skref sendir þau drög. Slepptu
   sendingarskrefinu, eða merktu það **Óvirkt**, og þá bíður hver tölvupóstur sem drög þar til manneskja
   les hann og sendir.
3. **Byrjaðu á drögum.** Keyrðu keðjuna með slökkt á sendingarskrefinu þar til drögin eru rétt. Sendan
   tölvupóst er ekki hægt að kalla til baka.
4. **Gögnin fara til veitanda líkansins.** Það sem skrefið sendir líkaninu fer út úr Business Central:
   hér eru það nöfn, færslur og upphæðir. Sjá
   [Hvert gögnin fara](/language-models/usage/models-in-playbooks/#where-the-data-goes), og sendu aðeins
   það sem skýrslan sýnir.
5. **Súlurit sem lifir póstforritið af.** Mörg póstforrit fjarlægja skriftur, og oft líka SVG og
   innfelldar myndir. Biddu líkanið um súlur úr töflureitum með bakgrunnslit og breidd, og eingöngu um
   innfelldan stíl (inline styles).

Drögin eru búin til með tölvupóstreikningnum sem Business Central notar fyrir sviðsmynd tölvupóstsins
og þau tilheyra notandanum sem keðjan keyrir sem. Samkvæmt tímaáætlun er það notandi
vinnsluraðarfærslunnar, svo gakktu úr skugga um að sá sem á að lesa drögin sjái þau í
**Úthólf tölvupósts**. Sjá
[Undirbúðu og yfirfarðu drög að tölvupósti](/foundation/standard-processes/notifications-and-email-drafts/#prepare-and-review-an-email-draft).

Keðja sem keyrir samkvæmt tímaáætlun þarf mállíkan frá öðrum veitanda en Copilot. Sjá
[Hvaða líkan er notað](/language-models/usage/models-in-playbooks/#which-model-is-used).

### Hver má láta Bifröst senda drög {#who-may-send-a-draft}

Þegar aðstoðarmaður eða keðja sendir drög að tölvupósti athugar Bifröst fyrir hvaða notanda er unnið.
Drögin eru send fyrir:

- notandann sem stofnaði drögin;
- notanda sem hefur verið úthlutað heimildasamstæðunni `BIFROST EmailSnd ori`
  (**Bifröst senda drög annarra**), beint eða í gegnum öryggishóp;
- notanda með `SUPER`.

Fyrir alla aðra er sendingunni hafnað og drögin haldast óbreytt.

Keðja sem býr til drög og sendir þau þarf ekkert til viðbótar þegar sami notandi keyrir hana alla. Þegar
einn notandi býr til drögin og annar sendir þau þarf sá sem sendir heimildasamstæðuna. Sá sem staðfestir
keyrslu sem sendir drög sem annar notandi stofnaði þarf hana líka; sjá
[Láta manneskju staðfesta áður en keðjan heldur áfram](./playbooks.md#confirm-before-it-goes-on).

Fyrir kerfisstjórann:

- **Úthlutaðu heimildasamstæðunni sjálfri.** Eigin heimildasamstæða sem inniheldur hana gildir ekki.
- **Athugaðu fyrirtækið.** Úthlutun fyrir eitt fyrirtæki gildir aðeins í því fyrirtæki. Úthlutun án
  fyrirtækis gildir í öllum fyrirtækjum.
- **Eftir uppfærslu sem bætir heimildasamstæðunni við.** Finndu uppsetningar og keðjur þar sem einn
  notandi býr til drög og annar sendir þau, og úthlutaðu þeim sem sendir heimildasamstæðunni.

Reglan gildir þegar aðstoðarmaður eða keðja sendir drögin. Heimildasamstæðan veitir engan frekari aðgang
að drögum á síðunni **Úthólf tölvupósts**: sú síða tilheyrir Business Central og fylgir heimildum þess.

## 1. Mánaðarlegt yfirlit viðskiptamanns {#monthly-customer-statement}

**Hvað hún gerir.** Þann 10. hvers mánaðar býr hún til einn tölvupóst fyrir hvern viðskiptamann sem á
viðskiptamannafærslur í mánuðinum á undan og er með netfang á viðskiptamannaspjaldinu: upphafsstöðu,
færslur mánaðarins og lokastöðu, sem HTML-töflu.

```mermaid
flowchart LR
  L["Lista viðskiptamenn með færslur í síðasta mánuði og netfang"] --> C["Einn viðskiptamaður í einu"]
  C --> F["Lesa upphafsstöðu, færslur og lokastöðu"] --> M["Líkanið skrifar HTML-töfluna"] --> D["Drög að tölvupósti til viðskiptamannsins"] --> S["Senda"]
  D -. "slökkt er á sendingarskrefinu" .-> P["Manneskja les drögin og sendir þau"]
```

1. **Tímabilið.** Hver keyrsla þekkir fyrsta og síðasta dag mánaðarins á undan deginum sem hún keyrir.
   Notaðu þær tvær dagsetningar. Tímabilið er þá almanaksmánuðurinn, ekki 30 dagar aftur í tímann,
   einnig þegar keyrslan er nokkrum dögum of sein.
2. **Viðskiptamennirnir.** Föst skref lista þá viðskiptamenn sem eiga viðskiptamannafærslur á
   tímabilinu og halda þeim sem eru með netfang á viðskiptamannaspjaldinu. Viðskiptamaður án færslna,
   eða án netfangs, er ekki á listanum og fær engan tölvupóst.
3. **Einn viðskiptamaður í einu.** Aðalkeðjan keyrir minni keðju fyrir hvern viðskiptamann á listanum.
4. **Tölurnar.** Minni keðjan les stöðu viðskiptamannsins í upphafi tímabilsins, viðskiptamannafærslur
   tímabilsins og stöðuna í lok þess. Ákveddu hvort yfirlitið sýnir upphæðir í þínum eigin gjaldmiðli
   eða í gjaldmiðli hverrar færslu, og lestu þá reiti.
5. **Líkanið.** Eitt kall fyrir einn viðskiptamann: nafn viðskiptamannsins, tímabilið, stöðurnar tvær
   og færslurnar. Svarið er HTML tölvupóstsins.
6. **Drögin.** Skrefið sem býr til drögin tekur netfangið af viðskiptamannaspjaldinu, efnislínuna þína
   og HTML líkansins sem meginmál. Reitur með nokkrum netföngum, aðskildum með semíkommu, gefur einn
   tölvupóst til þeirra allra.
7. **Senda, valfrjálst.** Síðasta skrefið sendir drögin sem skrefið á undan bjó til.

**Einn viðskiptamaður, eitt kall til líkansins, einn tölvupóstur.** Þar sem hver umferð geymir aðeins
gögn eins viðskiptamanns geta tölur tveggja viðskiptamanna aldrei lent í sömu spurningu til líkansins
eða í sama tölvupósti.

**Þegar umferð bregst.** Settu árangursskilyrði á stöðu svarsins, bæði á skrefið sem spyr líkanið og
skrefið sem býr til drögin. Skref með árangursskilyrði sem stenst ekki heldur áfram í
**Næsta skref (misbrestur)**, eða lýkur keyrslunni ef ekkert slíkt skref er skráð, og **Sannreyna** varar við skrefi þar sem **Tegund skrefs** er **Aðgerð**
og ekkert árangursskilyrði er til staðar. Ef líkanið svarar ekki, eða
drögunum er hafnað, fær sá viðskiptamaður engan tölvupóst; drögum án viðtakanda er hafnað. Hinir
viðskiptamennirnir halda áfram. Keyrsluskrá minni
keðjunnar sýnir hvaða viðskiptamenn brugðust og hvers vegna. Umferð sem bregst lætur skrefið sem ræsti
hana ekki bregðast af sjálfu sér: settu árangursskilyrði á stöðu umferðarinnar á það skref ef
aðalkeyrslan á að sýna bilunina, og kveiktu á **Stöðva við villu hlutar** ef keyrslan á að stöðvast
þar.

**Eftir sendingu.** Skoðaðu **Úthólf tölvupósts**. Tölvupóstur sem ekki tókst að senda er enn þar.

**Áður en þú keyrir hana aftur.** Keðjan heldur enga skrá yfir hverjir hafa fengið yfirlitið. Önnur
keyrsla í sama mánuði býr til annan tölvupóst fyrir hvern viðskiptamann á listanum. Eftir keyrslu sem
stöðvaðist á miðri leið skaltu fyrst skoða keyrsluskrána og **Úthólf tölvupósts** og keyra aðeins fyrir
þá viðskiptamenn sem vantar.

**Hvenær hún keyrir.** Notaðu [endurtekningarsniðmát](/help/orchestrator/recurring-template/) með
**Formúla næsta keyrsludags** `CM+10D` og **Upphafstími**. Fyrsta keyrslan kemur daginn sem þú
tímasetur keðjuna: strax ef **Upphafstími** er liðinn, annars á þeim tíma. Eftir hverja keyrslu er sú
næsta 10. dag næsta mánaðar, einnig þegar keyrslan sjálf er þann 10. Tímasettu því keðjuna þann 10., á
meðan enn er slökkt á sendingarskrefinu. Sú fyrsta keyrsla býr aðeins til drög. Lestu þau og sendu þau,
og kveiktu svo á sendingarskrefinu fyrir mánuðina sem á eftir koma.

**Hvað manneskja gerir áfram.** Les drögin og sendir þau, á meðan slökkt er á sendingarskrefinu. Svarar
viðskiptamönnum sem svara póstinum.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani og
tölvupóstreikning í Business Central. Notandinn sem keðjan keyrir sem þarf heimildasamstæðurnar í
[Það sem þú þarft](/language-models/usage/models-in-playbooks/#what-you-need) og heimild til að lesa
viðskiptamenn og viðskiptamannafærslur.

:::tip[Dæmi um fyrirmæli]

„Búðu til keðjuna GUIDE-STATEMENT sem býr til drög að tölvupósti fyrir hvern viðskiptamann sem á viðskiptamannafærslur í síðasta mánuði og er með netfang á viðskiptamannaspjaldinu. Hver drög sýna upphafsstöðu, færslur mánaðarins og lokastöðu sem HTML-töflu. Notaðu eitt kall til líkansins fyrir hvern viðskiptamann og segðu líkaninu að nota tölurnar eins og þær eru gefnar og svara eingöngu með HTML. Leyfðu mér líka að keyra hana fyrir eitt viðskiptamannsnúmer. Sendu ekkert. Sannreyndu keðjuna og sýndu mér skrefin.“

:::

:::tip[Dæmi um fyrirmæli]

„Keyrðu GUIDE-STATEMENT aðeins fyrir viðskiptamanninn GUIDE-C001 og gefðu mér tengilinn á drögin.“

:::

:::tip[Dæmi um fyrirmæli]

„Tímasettu GUIDE-STATEMENT þannig að hún keyri 10. hvers mánaðar kl. 08:00. Ekki bæta við skrefi sem sendir.“

:::

:::tip[Dæmi um fyrirmæli]

„Drögin úr GUIDE-STATEMENT eru rétt. Bættu við lokaskrefi sem sendir hver drög.“

:::

Um að senda reikningsyfirlit Business Central sjálfs sem PDF, sjá
[Lánamörk, sölusaga og reikningsyfirlit](/foundation/standard-processes/customer-and-vendor-payments/#credit-sales-history-and-statements).

## 2. Sala gærdagsins {#yesterdays-sales}

**Hvað hún gerir.** Á hverjum morgni leggur hún saman söluna sem var bókuð í gær, lætur líkan setja
tölurnar upp sem töflu og súlurit og sendir niðurstöðuna í tölvupósti til notandans sem keðjan keyrir
sem. Hún er minni ættingi [daglega tölvupóstsins](./playbooks-in-daily-use.md#daily-email-and-weekly-health-check):
sá listar það sem manneskja þarf að gera, þessi skilar tölum.

```mermaid
flowchart LR
  Y["Finna dagsetningarnar"] --> T["Leggja saman bókaða sölu"] --> M["Líkanið skrifar töflu og súlurit"] --> D["Drög að tölvupósti til notandans sem keðjan keyrir sem"] --> S["Senda"]
```

1. **Dagsetningarnar.** Skref af gerðinni **Umbreyting** finnur dagsetningu gærdagsins út frá deginum
   í dag. Sjá [Umbreyta gögnum í keðju](./transform-data.md#dates).
2. **Tölurnar.** Föst skref leggja saman bókaða sölureikninga og sölukreditreikninga með þá
   bókunardagsetningu: heildina, og heildina fyrir hverja vöru eða hvern viðskiptamann.
3. **Líkanið.** Eitt kall með dagsetningunni og tölunum. Biddu um töflu, og um súluritið sem töflureiti
   með bakgrunnslit.
4. **Viðtakandinn.** Þegar keyrsla hefst flettir keðjan upp sem hvaða notandi hún keyrir, eins og þegar
   þú spyrð aðstoðarmanninn „Hver er ég í Business Central?“. Skrefið sem býr til drögin tekur netfangið
   úr því svari: **Tölvupóstur** í **Notandauppsetning** þess notanda.
5. **Drög og sending.** Skrefið sem býr til drögin býr til tölvupóstinn og síðasta skrefið sendir hann.

**Hver fær hann.** Með **Keyra núna**, þú. Samkvæmt tímaáætlun, notandinn sem vinnsluraðarfærslan keyrir
sem, svo skráðu á þann notanda netfangið sem skýrslan á að fara á. Ef sá notandi er ekki með
**Notandauppsetning**, eða ekkert netfang þar, er enginn tölvupóstur búinn til. Settu árangursskilyrði
á stöðu svarsins á skrefið sem býr til drögin, svo að keyrslan sýni það.

**Mánudagar og frídagar.** Á mánudegi er gærdagurinn sunnudagur, og daginn eftir almennan frídag er
hann frídagurinn. Tölvupósturinn sýnir þá það sem var bókað þann dag, sem er oft ekkert, og sala
föstudagsins er ekki í neinum tölvupósti þegar keðjan keyrir ekki á laugardegi. Til að ná öllum dögum
skaltu í staðinn lesa frá degi síðustu keyrslu sem tókst til og með gærdeginum: hver keyrsla þekkir
dagsetningu og tíma þegar síðasta keyrsla sem tókst hófst, svo taktu dagsetninguna úr því. Fyrsta keyrslan á sér enga fyrri keyrslu, svo láttu hana taka
aðeins gærdaginn.

**Þegar líkanið svarar ekki.** Enginn tölvupóstur er búinn til. Settu árangursskilyrði á stöðu svarsins
á skrefið sem spyr líkanið, og láttu **Næsta skref (misbrestur)** vísa á skref sem sendir tölurnar
óuppsettar. Slíkri keyrslu lýkur sem misheppnaðri. Ef þú lest frá síðustu keyrslu sem tókst nær næsti
tölvupóstur aftur yfir daga hennar.

**Hvenær hún keyrir.** Á hverjum morgni, eða á virkum dögum.

**Hvað manneskja gerir áfram.** Les tölvupóstinn.

**Þarf:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models með uppsettu mállíkani og
tölvupóstreikning í Business Central. Dagsetningarútreikningur í skrefi af gerðinni **Umbreyting**, og
lestur á því hvenær síðasta keyrsla sem tókst hófst, þurfa Bifröst Orchestrator 28.0.9 eða nýrri.

:::tip[Dæmi um fyrirmæli]

„Búðu til keðjuna GUIDE-SALES sem leggur saman sölureikninga og sölukreditreikninga sem voru bókaðir í gær, í heild og fyrir hverja vöru, og sendir mér tölurnar í tölvupósti sem HTML-töflu með súluriti úr töflureitum. Taktu netfangið mitt úr notandauppsetningunni minni. Búðu tölvupóstinn aðeins til sem drög og sýndu mér skrefin.“

:::

:::tip[Dæmi um fyrirmæli]

„Keyrðu GUIDE-SALES núna og gefðu mér tengilinn á drögin.“

:::

:::tip[Dæmi um fyrirmæli]

„Bættu við skrefi í GUIDE-SALES sem sendir drögin og tímasettu keðjuna alla virka daga kl. 07:30.“

:::

## Næstu skref {#next-steps}

- [Keðjur í daglegri notkun: dæmi](./playbooks-in-daily-use.md)
- [Það sem keðja þarf til að virka](./what-a-playbook-needs.md)
- [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/)
- [Tilkynningar og drög að tölvupósti](/foundation/standard-processes/notifications-and-email-drafts/)
