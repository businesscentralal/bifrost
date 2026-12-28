---
id: preview-dashboards
title: "Hanna mælaborð fyrir forskoðun"
sidebar_label: "Mælaborð fyrir forskoðun"
sidebar_position: 6
description: "Hvernig á að hanna Bifröst-mælaborð sem sýnir manneskju hvað ferli myndi senda eða bóka áður en það keyrir: gagnagjafar, uppsetning síðunnar, mikið gagnamagn, villur og hver sér það."
---

# Hanna mælaborð fyrir forskoðun

Bifröst-mælaborð er síða í Business Central sem er fyllt með lifandi gögnum úr lesaðgerðum. Þessar
leiðbeiningar sýna hvernig á að hanna slíkt mælaborð sem forskoðun: síðu þar sem manneskja sér hvað
keðja eða fulltrúi myndi senda eða bóka, áður en það gerist. Þú lýsir mælaborðinu fyrir aðstoðarmanninum
þínum og hann vistar það. Þú skrifar engan kóða.

## Það sem mælaborð getur og getur ekki

| Það getur | Það getur ekki |
|---|---|
| Sýnt lifandi gögn úr Business Central, lesin með eigin heimildum notandans sem skoðar | Breytt, sent eða bókað neitt. Það hefur engan slíkan hnapp, og gagnagjafa sem er ekki lesaðgerð er hafnað þegar mælaborðið er vistað |
| Uppfært sig eftir beiðni, eða með millibili með **Í beinni** | Sýnt gögn annars notanda: gögn hvers notanda eru hans eigin |
| Verið vistað sem PDF með gögnunum viðhengdum, og flutt út í Excel | |
| Geymt eldri útgáfur sem þú getur skoðað og endurheimt | |

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation | Mælaborð eru hluti af Foundation |
| Forritið með gögnunum sem þú vilt sýna | Lesaðgerðir þess eru gagnagjafarnir |
| `BIFROST Dash ori` fyrir þann sem stofnar eða breytir mælaborðum | Til að skoða þarf aðeins `BIFROST DashView ori`, eða `BIFROST Read ori` |
| Aðstoðarmann sem er tengdur Bifröst, eða Bifröst spjall | Hann smíðar síðuna eftir lýsingu þinni. Sjá [Uppsetning](/setup/) |

## Hannaðu það

```mermaid
flowchart LR
  A["1. Velja gagnagjafana"] --> B["2. Raða síðunni"]
  B --> C["3. Gera ráð fyrir miklu gagnamagni"]
  C --> D["4. Sýna villur"]
  D --> E["5. Prófa sem skoðandi"]
```

1. **Veldu gagnagjafana.** Notaðu sömu forskoðun og ferlið notar, ekki eigin útreikning. Þá sýna
   mælaborðið og fulltrúinn alltaf sömu tölur. Biddu um svarið beint, ekki um skrá í tímabundinni
   geymslu: hver uppfærsla myndi búa til nýja skrá.

   :::tip[Dæmi um fyrirmæli]

   „Búðu til mælaborð sem sýnir opna reikninga viðskiptamanna sem eru komnir fram yfir gjalddaga: samtöluna, fjölda viðskiptamanna og þá tuttugu stærstu.“

   :::

2. **Raðaðu síðunni fyrir ákvörðun.** Hafðu efnið í þessari röð:

   - **Samtölur fyrst:** hve margt og hve mikið.
   - **Fyrstu línurnar:** nóg til að þekkja gögnin.
   - **Hverju er sleppt og hvers vegna:** til dæmis viðskiptamönnum undir lágmarksupphæð.
   - **Hvað þarfnast athygli:** það sem var hafnað, er óljóst eða óvenjulegt.

3. **Gerðu ráð fyrir miklu gagnamagni.** Takmarkaðu línurnar sem eru sýndar, en sýndu samtölur fyrir
   allt og segðu hve margar línur eru ekki sýndar. Styttu listann aldrei án þess að segja frá því. Hver
   gagnagjafi hefur síðustærð og hámarksfjölda síðna; sjá
   [Gagnagjafar mælaborðs](/help/foundation/bifrost-dashboard-data-sources/).

4. **Sýndu villur.** Þegar skoðandinn má ekki lesa gagnagjafa skaltu sýna skilaboðin frá gagnagjafanum í þeim
   hluta síðunnar. Tómur listi liti út eins og „ekkert að gera“.

5. **Prófaðu sem skoðandi.** Opnaðu mælaborðið sem notandi með aðeins heimildasamstæðuna til að skoða
   og viðskiptaheimildir þess hlutverks. Athugaðu tungumálið og snið talna og dagsetninga: skrifaðu
   upphæðir og dagsetningar á sniði skoðandans.

   :::tip[Dæmi um fyrirmæli]

   „Breyttu mælaborðinu yfir gjaldfallna reikninga: bættu við hluta neðst sem telur upp viðskiptamenn sem eru lokaðir og segðu hve margar línur eru ekki sýndar.“

   :::

## Hver sér það og hve ný gögnin eru

- Allir með heimildasamstæðuna til að skoða geta opnað mælaborð úr **Mælaborð Bifröst** og bætt því við
  **Mín Bifröst mælaborð**. Hvað þeir sjá í því fer eftir þeirra eigin heimildum.
- Mælaborð opnast með gögnunum sem notandinn á þegar. Það uppfærist þegar notandinn velur **Uppfæra**, í
  fyrsta sinn sem hann opnar það og þegar mælaborðið hefur fengið nýrri útgáfu.
- **Lágmarkstími milli uppfærslna (sek.)** setur stysta tíma milli tveggja uppfærslna. Hækkaðu hann
  fyrir gagnagjafa sem eru hægir eða kalla á ytri þjónustu.

Sjá [Mælaborð Bifröst](/help/foundation/bifrost-dashboards/) um skoðarann og
[Útgáfur mælaborðs](/help/foundation/bifrost-dashboard-versions/) um útgáfusöguna.

## Dæmi

[Yfirlitsmælaborð Fjárstýringar](/iceland-treasury/usage/overview-dashboard/) fylgir þessari hönnun: hvað
er tilbúið til sendingar, hvað bíður bankans, hvað er tilbúið til bókunar og hvað þarfnast athygli,
fyrir kröfur, kortaskuldfærslur og greiðslur til lánardrottna.

## Næstu skref

- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
- [Heimildasamstæður og hlið](/documentation/end-customers/permissions/)
