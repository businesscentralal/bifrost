---
id: expense-cards
title: "Færslur fyrirtækjakorta"
sidebar_position: 12
---

**Færslur fyrirtækjakorta** er yfirferðarlisti innlesinna kortaútgjalda. Veldu **Upplýsingar færslu**
til að opna eina færslu. Spjaldið og hlutinn **Víddir þjónustuveitu** eru skrifvarin; notaðu aðgerðir
listans til að færa færslu í gegnum yfirferð og bókun.

## Yfirfara færsluna {#check-the-transaction}

| Reitir | Hvað þeir segja |
| --- | --- |
| **Uppruni**, **Færsluauðkenni þjónustuveitu** | Þjónustuveitan og auðkenni hennar á færslunni; notaðu bæði til að aðgreina færslur. |
| **Staða**, **Einkanotkun** | Vinnslustaða (**Ný**, **Skjal stofnað**, **Bókarlína stofnuð**, **Reikningur stofnaður**, **Bókuð** eða **Hunsuð**) og hvort útgjöldin séu einkanotkun. |
| **Dagsetning færslu**, **Söluaðili**, **Heildarupphæð**, **Gjaldmiðill heildar** | Hvenær, hvar og hve mikið var greitt, í gjaldmiðli þjónustuveitu. |
| **Kortakóði**, **Notandakóði**, **Flokkunarkóði**, **Teymiskóði** | Kóðar þjónustuveitu sem notaðir eru við bókunarvarpanir. |
| **Færslunr. móttekins skjals**, **Bókað fylgiskjalsnr.** | Skjal sem var stofnað eða bókað út frá færslunni. |
| **Tilkynnt þjónustuveitu** | Hvort bókuð niðurstaða hafi verið send til baka. |
| **Tilvísanir í kvittanir**, **Athugasemdir**, **Innflutt**, **Innflutt af** | Fylgigögn, athugasemdir og innlestrarsaga á spjaldinu. |
| **Víddarkóði þjónustuveitu**, **Gildiskóði þjónustuveitu** | Upprunaleg víddargildi í skrifvörðum hluta. Varpaðu þeim á víddir Business Central áður en þú stofnar skjalið. |

## Innflutningsvalkostir {#import-options}

Flokkurinn **Innflutningsvalkostir** efst á listanum stýrir aðgerðinni **Flytja inn** og því hvernig skjöl eru stofnuð.

| Reitur | Tilgangur |
| --- | --- |
| **Uppruni**, **Frá dagsetningu**, **Til dagsetningar** | Þjónustuveitan og tímabilið sem **Flytja inn** sækir færslur fyrir. |
| **Stofna skjöl fyrir valdar færslur** | Þegar kveikt er á reitnum sækir **Flytja inn** ekkert heldur stofnar skjöl fyrir valdar línur. |
| **Bóka sem** | Hvort skjal er stofnað sem færslubókarlína eða innkaupareikningur. |
| **Heiti bókarsniðmáts**, **Heiti bókarkeyrslu** | Færslubókin sem færslubókarlína er stofnuð í. |

## Aðgerðir {#actions}

- **Flytja inn** sækir færslur fyrir **Uppruna**, **Frá dagsetningu** og **Til dagsetningar** undir
  **Innflutningsvalkostir**. Athugaðu uppruna og tímabil fyrst; aðgerðin hefur samband við veituna.
- **Varpanir** opnar [Varpanir fyrirtækjakorta](/help/iceland-treasury/expense-card-mappings/).
- **Breyta einkanotkun** og **Hunsa** virka á línur með stöðuna **Ný**. **Aftur í yfirferð** virkar á
  línur með stöðuna **Hunsuð** og gerir þær **Nýjar** aftur.
- **Stofna valin skjöl** undirbýr bókhaldsskjal án bókunar. Fyrir færslubókarlínu velur þú fyrst
  **Heiti bókarsniðmáts** og **Heiti bókarkeyrslu**. Athugaðu lánardrottin, reikninga, VSK og víddir skjalsins.
- **Bóka valin skjöl** bókar undirbúin skjöl valinna lína. Aðgerðin krefst heimildasamstæðunnar
  `BIFROST TCrdPost ori` og eigin bókunarheimilda í Business Central. Þegar um færslubókarlínur er að ræða
  þarf að velja allar línur keyrslunnar. Yfirfarðu valdar línur vandlega; bókun breytir bókhaldi.
- **Opna bók** opnar bókarkeyrslu valinnar línu til yfirferðar.
- **Tilkynna bókaðar færslur** sendir bókaðar niðurstöður til baka til þjónustuveitu, fyrir bókaðar línur frá
  einum uppruna í einu sem ekki hafa verið tilkynntar áður. Ekki styðja allar þjónustuveitur þetta. Athugaðu
  bókaða skjalið og **Tilkynnt þjónustuveitu** áður en þú reynir aftur.

Aðgerðirnar fylgja núverandi stöðu og uppsetningu færslunnar. Ef lína kemst ekki áfram skaltu lesa höfnunina,
leiðrétta vörpunina eða uppsetninguna sem vantar og keyra aðgerðina aftur. Upplýsingasíðan leyfir ekki stofnun,
eyðingu eða yfirskrift þjónustuveitufærslna. Sjá [leiðbeiningar um Bifröst Ísland Fjárstýringu](/iceland-treasury/) um almenna
uppsetningu og heimildir.
