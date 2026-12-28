---
title: "Mállíkön í keðjum og spjalli"
sidebar_position: 3
description: "Það sem keðja og Bifröst spjall þurfa frá Bifröst Language Models: hvaða líkan er notað, hvað keðjuskref getur beðið líkan um, heimildirnar, kostnaðurinn og hvert gögnin fara."
---

# Mállíkön í keðjum og spjalli

Bifröst sjálft þarf ekkert mállíkan: þinn eigin gervigreindaraðstoðarmaður tengist Bifröst og kemur með
sitt eigið líkan. Mállíkan sem er sett upp í Business Central þarf á tveimur stöðum:

- **Bifröst spjall**, spjallið við hlið síðnanna þinna í Business Central.
- **Keðjuskref sem spyr líkan**, til að lesa skjal eða gefa svar eða úrskurð.

Þessi síða sýnir hvað hvort um sig þarf. Um stofnun líkans, sjá [Setja upp mállíkön](./model-setup.md).
Um val á líkani, sjá [Mælt með: Microsoft Foundry í þínu eigin Azure](./microsoft-foundry.md).

## Það sem þú þarft {#what-you-need}

| Þú þarft | Fyrir spjall | Fyrir keðjuskref |
|---|---|---|
| Bifröst Foundation og Bifröst Language Models | Já | Já |
| Bifröst Orchestrator | Nei | Já |
| Bifröst Attachments | Nei | Þegar skrefið sendir vistaða skrá til líkansins |
| Mállíkan með veitanda og lykli | Já. Copilot þarf engan lykil | Já, frá öðrum veitanda en Copilot: sjá [Hvaða líkan er notað](#which-model-is-used) |
| Útsendar HTTP-beiðnir leyfðar fyrir Bifröst Language Models | Fyrir alla veitendur nema Copilot | Já |
| Heimildasamstæður | `BIFROST Chat ori`, `BIFROST LLM Rd ori`, og `BIFROST LLM Chat ori` fyrir alla veitendur nema Copilot | Sömu samstæður, fyrir notandann sem keðjan keyrir sem |

## Hvernig keðja notar líkan

```mermaid
flowchart LR
  A["Fyrri skref lesa gögnin eða skrána"] --> B["Skref spyr líkanið"]
  B --> C["Svarið kemur á föstu sniði"]
  C --> D["Athugunarskref ákveður leiðina"]
  D --> E["Seinni skref framkvæma, eða manneskja fer yfir"]
```

Keðjuskref getur spurt líkan á þrjá vegu:

| Skrefið biður um | Dæmi | Líkanið getur |
|---|---|---|
| **Eitt svar** út frá textanum eða gögnunum sem skrefið sendir | Flokka tölvupóst, draga saman skjal, skrifa lýsingu | Aðeins svarað. Það les ekkert sjálft |
| **Gildin úr skrá** | Lesa lánardrottin, dagsetningar, línur og samtölur úr PDF-skjali eða mynd af reikningi | Aðeins svarað, á sniðinu sem skrefið biður um |
| **Úrskurð eftir að hafa flett upp gögnum** | „Er þessi viðskiptamaður rétt settur upp fyrir bókun sölureikninga?“ | Lesið Business Central með lesaðgerðum Bifröst, sem notandinn sem keðjan keyrir sem. Það breytir aldrei gögnum |

Líkanið bókar aldrei, sendir aldrei og breytir engu. Svar þess er gögn fyrir næsta skref: athugunarskref
ákveður hvað gerist og seinna skref framkvæmir. Hafðu manneskju með í ferlinu þar sem svarið ræður
fjárhæðum: líkan getur mislesið skjal. Sjá
[Keðjuskref: biðja mállíkan um úrskurð](/help/orchestrator/playbook-steps/#ask-a-language-model-for-a-verdict)
og [Láttu sjálfvirkt ferli spyrja spurningar](/language-models/#ask).

:::tip[Dæmi um fyrirmæli]

„Bættu skrefi við keðjuna GUIDE-INVOICES sem les viðhengda PDF-reikninginn með mállíkaninu FINANCE og skilar lánardrottni, reikningsnúmeri, dagsetningum, línum og samtölu.“

:::

## Hvaða líkan er notað {#which-model-is-used}

1. Mállíkanið sem skrefið nefnir, eftir reitnum **Kóði**.
2. Annars líkanið í notandauppsetningu Bifröst hjá notandanum sem keðjan keyrir sem.
3. Annars líkan hóps þess notanda, og síðan líkan sjálfgefna hópsins.
4. Síðast líkanið sem er merkt **Sjálfgefið**.

Nefndu líkanið í skrefinu þegar niðurstaðan skiptir máli: þá hefur breyting á uppsetningu notanda
ekki áhrif á hvaða líkan les reikningana þína.

**Notaðu líkan frá öðrum veitanda en Copilot í keðjum.** Business Central keyrir Copilot aðeins fyrir
notanda sem er að vinna í biðlaranum: ekki í bakgrunni og ekki þegar ytri aðstoðarmaður eða kerfi ræsir
keðjuna. Copilot tekur heldur ekki við skrám og styður ekki uppflettingu gagna.

## Hvert gögnin fara {#where-the-data-goes}

Það sem skref sendir til líkans fer út úr Business Central til veitanda þess líkans: spurningin,
textinn eða skráin og, þegar beðið er um úrskurð, það sem uppflettingarnar skila. Sama gildir um Bifröst
spjall. Þess vegna:

- veldu veitanda og svæði sem fyrirtækið samþykkir fyrir þessi gögn;
- sendu aðeins það sem verkið þarf: takmarkaðu það sem fyrri skrefin lesa;
- mundu að skilmálar veitandans ráða því hvernig hann fer með það sem hann fær.

Bifröst geymir lykil veitandans í leyndarmálageymslu sinni, og notkunarskráin skráir hvert kall: hver
spurði, hvaða líkan, token og tímalengd. Spurningin, svarið og skrárnar eru ekki geymd í
notkunarskránni. Beiðni og svar keðjuskrefs eru geymd í skrefaskrá keðjunnar, eins og fyrir öll önnur
skref. Sjá [Notkun, mörk og skrár](./usage-and-limits.md).

## Kostnaður og mörk

- Veitandinn rukkar fyrir hvert kall til líkans, eftir fjölda token. Skref sem endurtekur sig fyrir hverja
  færslu gerir eitt kall fyrir hverja færslu, svo takmarkaðu það sem fyrra skrefið les.
- Hver uppfletting sem líkanið gerir er Bifröst-skilaboð, talin eins og öll önnur. Sjá
  [Notkun og reikningsfærsla](/licensing/usage-and-billing/).
- Skrár sem eru sendar með einni spurningu mega samtals mest vera **Stærðarmörk viðhengja í bætum** á
  spjaldi líkansins. Stærri spurningu er hafnað áður en kallað er á veitandann.
- Sá sem kallar og bíður eftir langri keðju getur hætt að bíða áður en hún klárast. Settu langar
  keyrslur í vinnsluröð.

## Næstu skref

- [Mælt með: Microsoft Foundry í þínu eigin Azure](./microsoft-foundry.md)
- [Setja upp mállíkön](./model-setup.md)
- [Flytja inn skjöl (XML, PDF og PNG) með keðju](/orchestrator/usage/import-documents/)
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
- [Keðjur í daglegri notkun: dæmi](/orchestrator/usage/playbooks-in-daily-use/)
- [Skýrslur í tölvupósti með keðju: dæmi](/orchestrator/usage/reports-by-email/)
