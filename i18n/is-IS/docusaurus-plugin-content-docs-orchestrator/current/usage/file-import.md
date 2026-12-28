---
title: "Flytja inn skrá með keðju"
sidebar_position: 7
description: "Flyttu CSV- eða XML-skrá inn í töflur Business Central með gagnaskiptaskilgreiningu, vörpun töfluafritunar og keðju: forskoða, skrifa allt eða ekkert og hreinsa til."
---

Notaðu þessar leiðbeiningar til að koma línum skráar inn í töflur Business Central með uppsetningu
einni saman: gagnaskiptaskilgreining les skrána, vörpun töfluafritunar skrifar línurnar og keðja keyrir
hvort tveggja sem eina heild. Þetta er yfirlit yfir verkflæðið og hvað hvert skref þarf.

Innflutningur skrifar viðskiptagögn. Ákveddu marktöflurnar með ábyrgðaraðila þeirra og forskoðaðu fyrir
fyrstu keyrslu.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator og Bifröst Attachments | Attachments les skrána um gagnaskiptaskilgreininguna; Orchestrator varpar línunum og keyrir keðjuna |
| Gagnaskiptaskilgreiningu fyrir skrána | Hún segir hvaða dálka eða einindi skráin hefur. Sjá [Skilgreiningar og færslur gagnaskipta](/attachments/usage/data-exchange/) |
| Vörpun töfluafritunar úr innfluttu línunum í marktöfluna | Hún segir hvaða dálkur fer í hvaða reit, með reglu fyrir hvern reit, til dæmis hvernig dagsetning eða upphæð er skrifuð í skránni. Sjá [Vinna með töflugögn](./table-data.md) |
| `BIFROST PlaybAdm ori`, heimild til að flytja inn um gagnaskipti og heimild til að skrifa í marktöfluna í gegnum Bifröst | Töflur sem kerfisstjórinn ver þurfa samþykkta lotu í uppsetningarham. Sjá [Stjórnaðu því hvað fulltrúar lesa og breyta](/documentation/end-customers/data-access/) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Sækja skrána"] --> B["2. Lesa hana með gagnaskiptaskilgreiningunni"]
  B --> C["3. Forskoða afritunina"]
  C --> D["4. Afrita línurnar í marktöfluna"]
  D --> E["5. Fjarlægja gagnaskiptafærsluna"]
  E --> F["6. Fjarlægja eða færa skrána"]
  C -. "frávik, með línu og dálki" .-> P["Leiðrétta skrána eða vörpunina"]
  D -. "ein lína bregst: ekkert er skrifað" .-> P
```

## Skrefin

1. **Sæktu skrána.** Skránni er hlaðið upp í Bifröst, í hlutum þegar hún er stór, eða hún liggur í
   geymslumöppu sem Attachments getur lesið. Keðja getur líka tekið allar skrár í geymslumöppu, eina í
   einu.
2. **Lestu hana með gagnaskiptaskilgreiningunni.** Skráin verður að gagnaskiptafærslu með einni röð
   fyrir hverja línu. Ekkert er enn skrifað í viðskiptatöflur. Gagnaskiptafærsla er aðeins sýnileg
   notandanum sem stofnaði hana.
3. **Forskoðaðu afritunina.** Forskoðunin keyrir vörpunina fyrir þessa einu gagnaskiptafærslu og skrifar
   ekkert. Hún telur upp frávikin með línunúmeri og dálki skráarinnar, aldrei með gildunum.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu innflutning skrárinnar prices.csv með vörpuninni GUIDE-PRICES. Sýndu frávikin eftir línum. Ekki skrifa neitt.“

   :::

4. **Afritaðu línurnar.** Afritunin athugar fyrst hverja línu og skrifar síðan þær allar, eða enga. Ef
   einhver lína bregst er Business Central óbreytt.
5. **Fjarlægðu gagnaskiptafærsluna.** Hennar er ekki lengur þörf eftir afritunina.
6. **Fjarlægðu eða færðu skrána.** Gerðu þetta síðast, svo að skráin sé á sínum stað ef innflutningurinn
   bregst.

Settu skref 2, 4, 5 og 6 í einn hóp sem er vistaður saman. Þá skilur villa hvar sem er bæði Business
Central og skrána eftir óbreytt. Sjá
[Keðjuskref: vista samhæf skref saman](/help/orchestrator/playbook-steps/#commit-after-step).

:::tip[Dæmi um fyrirmæli]

„Keyrðu innflutningskeðjuna fyrir prices.csv og segðu mér hve margar línur voru skrifaðar. Ef eitthvað brást, sýndu mér línurnar.“

:::

## Gott að vita

- **Stórar skrár.** Innflutningur skráar skrifar alltaf allar línur eða enga, og slíkri afritun er
  hafnað yfir gildinu í **Hámarksfjöldi færslna í heildarkeyrslu** á síðunni [Uppsetning Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/), sjálfgefið
  100.000 línur. 5.000 lína mörkin á afritun í forgrunni gilda ekki um keðjuskref. Settu langar keyrslur
  í vinnsluröð, því sá sem kallar getur hætt að bíða. Afritun í vinnsluröð hefur engan uppsetningarham,
  svo hún virkar fyrir töflur sem eru ekki varðar.
- **Gildi með gagnagerð.** Texti úr skránni verður að dagsetningu, tölu eða já/nei-gildi eftir reglunni
  á reitavörpuninni. Tilgreindu snið skráarinnar þar, svo niðurstaðan ráðist ekki af tungumáli eða
  svæði notandans sem keyrir.
- **Ein undantekning.** Þegar síðasta skref hópsins breytir einhverju utan Business Central, til dæmis
  eyðir skránni í geymslunni, og vistun hópsins bregst síðan, stendur ytri breytingin. Athugaðu skrána
  þegar keyrsla tilkynnir villu eftir síðasta skref sitt.
- **Aðstoðarmaður getur smíðað hana.** Innbyggða hjálpin hefur uppskriftina að þessari keðju, og
  aðstoðarmaður sem er tengdur Bifröst les hana beint.

## Næstu skref

- [Flytja inn skjöl (XML, PDF og PNG)](./import-documents.md)
- [Afstemma yfirlit lánardrottins](./reconcile-vendor-statement.md)
- [Bókun með töfluafritun](./posting-with-copy-table.md)
- [Vinna með skrár í aðstoðarmanni eða verkferli](/attachments/usage/files-in-routines/)
