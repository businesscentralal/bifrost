---
id: orchestrator-setup
title: "Uppsetning Bifröst stjórnanda"
sidebar_label: "Uppsetning Bifröst stjórnanda"
sidebar_position: 17
---

Opnaðu **Bifröst > Uppsetning > Uppsetning Bifröst stjórnanda** til að stilla stjórnandann (hnappurinn **Uppsetning** í valmyndastikunni, eða **Tengt > Uppsetning > Annað**). Aðgerðin er á eftir **Uppsetning Bifröst** og **Keðjuatburðir** koma þar á eftir. **Bifröst keðjur** eru í valmyndastikunni, við hliðina á **Mælaborð**. **Keyrsluskrá keðju** er hjá **Annál beiðna**: báðar skrárnar eru undir **Ferill** í valmyndastikunni. **Töflugögn** og **Töfluafritun - vörpun** eru í hópnum **Verkfæri** á síðunni **Bifröst**, við hliðina á **Finna forrit**; notaðu hnappinn **Verkfæri** í valmyndastikunni. **Minni fyrirtækis**, **Notandaminni**, **Þýðingar Bifröst** og **Samþætting Bifröst** eru undir **Fletta**. **Vinnublað töflugagna** er falið á síðunni Bifröst því **Töflugögn** koma í þess stað. Ef þú þarft vinnublaðið skaltu opna **Bifröst keðjur** og síðan **Tengt > Verkfæri > Vinnublað töflugagna**. **Uppsetning Bifröst > Forrit** heldur uppsetningaraðgerðinni.

**Uppsetning Bifröst stjórnanda** er uppsetningarsíða Bifröst stjórnanda, fyrir kerfisstjórann sem setur
forritið upp. Þar eru stillingar stjórnunarvinnsluraðafærslunnar sem fylgist með og endurræsir verkin
sem eru undir eftirliti, staða Telegram-vélmennislykilsins og listi yfir vinnsluraðarfærslurnar.
Keðjur, keyrsluskrá keðja og leyndarmál forritsins eru opnuð héðan.

Opnaðu síðuna með **Uppsetning Bifröst stjórnanda** í flokknum **Forrit** á
[Uppsetning Bifröst](/help/foundation/bifrost-setup/). Ein uppsetningarfærsla er fyrir hvert fyrirtæki;
hún er stofnuð þegar síðan er opnuð í fyrsta sinn. Síðan sýnir engar tilkynningar sjálf: það sem enn á
eftir að setja upp er sýnt á Uppsetning Bifröst.

## Almennt {#general}

| Reitur | Lýsing |
| --- | --- |
| **Flokkunarkóði vinnsluraða** | Vinnsluraðaflokkur stjórnunarvinnsluraðafærslunnar. Skyldureitur. |
| **Skrá virkni vinnsluraða** | Skráir í aðgerðaskrá hvað Bifröst stjórnandinn gerir við hverja færslu undir eftirliti; **Aðgerðaskrá** á færsluspjaldinu sýnir hana. |
| **Notendaauðkenni** | Notandinn sem á stjórnunarvinnsluraðafærsluna. Hann verður að hafa heimild til að keyra vinnsluraðafærslur. Sé reiturinn auður er núverandi notandi notaður. Aðeins sýnt í staðbundinni uppsetningu. Gervigreindarfulltrúi getur ekki breytt þessum reit í gegnum Bifröst; breyttu honum hér. |
| **Staða vinnsluraðara** | Hvort stjórnunarvinnsluraðafærslan sé í gangi. Veldu gildið til að opna þá vinnsluraðafærslu; sé hún ekki til býðst þér að tímasetja hana. Keyrslutími færslunnar er í reitunum **Upphafstími** og **Lokatími**. |
| **Hámarksfjöldi færslna í heildarkeyrslu** | Mesti fjöldi upprunafærslna sem ein töfluafritun í heildarkeyrslu (allt eða ekkert) má taka. Sjálfgefið gildi er 100.000. Afritun sem velur fleiri færslur er hafnað áður en nokkuð er skrifað. |
| **Senda fjarmælingar** | Sendir fjarmælingar fyrir hverja keyrslu. |

## Telegram {#telegram}

| Reitur | Lýsing |
| --- | --- |
| **Telegram-vélmennislykill** | **Skráð** þegar vélmennislykillinn sem sendir Telegram-tilkynningar hefur verið skráður, annars **Ekki skráð**. Gildið er geymt í leyndarmálageymslu Bifröst og er aldrei sýnt. |

## Vinnsluraðarfærslur {#orchestrator-entries}

Hlutinn **Vinnsluraðarfærslur** sýnir vinnsluraðarfærslur fyrirtækisins: hvert verk sem Bifröst
stjórnandi hefur eftirlit með, ásamt hlut, áætlun, tilkynningu og stöðu. Opnaðu línu til að vinna á
[Spjald vinnsluraðarafærslu](/help/orchestrator/scheduled-entry-card/). Sjá
[Vinnsluraðarfærslur](/help/orchestrator/scheduled-entry-subform/) um dálka og aðgerðir hlutans.

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Endurræsa vinnsluröð** | Endurræsir stjórnunarvinnsluraðafærsluna. Notaðu hana þegar **Staða vinnsluraðara** sýnir að hún sé ekki í gangi. Færslan heldur **Upphafstíma** og **Lokatíma** sínum. Ný færsla hefur hvorugt og keyrir allan sólarhringinn. |
| **Skrá Telegram-vélmennislykil** | Opnar gluggann [Skrá leyndarmál](/help/foundation/set-secret-dialog/) þar sem þú slærð inn vélmennislykilinn. |
| **Hreinsa Telegram-vélmennislykil** | Fjarlægir geymda vélmennislykilinn þegar þú hefur staðfest. |
| **Uppsetningarleiðsögn** | Opnar [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/), sem leyfir HTTP-beiðnir fyrir öll Bifröst-forrit og fer yfir uppsetningu hvers forrits. |
| **Bifröst keðjur** | Opnar [Bifröst keðjur](/help/orchestrator/playbooks/). |
| **Keðjuatburðir** | Opnar [Keðjuatburðir Bifrastar](/help/orchestrator/playbooks/#playbook-events), atburðina sem ræsa keðju. Birtist notendum sem hafa heimild til að opna síðuna. |
| **Keyrsluskrá keðju** | Opnar [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/). |
| **Leyndarmál forrits** | Opnar [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/) síað á Bifröst stjórnanda: öll leyndarmál sem forritið þarf og hvort gildi hafi verið skráð. |
| **Vinnsluraðafærslur** | Opnar staðlaða listann [Vinnsluraðafærslur](/help/orchestrator/job-queue-entries/). |
| **Endurtekningarsniðmát** | Opnar [Endurtekningarsniðmát vinnsluraða](/help/orchestrator/recurring-templates/), endurnýtanlegar áætlanir. |

## Leyndarmál {#secrets}

Bifröst stjórnandi geymir Telegram-vélmennislykilinn í leyndarmálageymslu Bifröst fyrir þetta fyrirtæki,
aldrei á síðu eða í töflu. Skráðu hann hér eða á **Uppsetning › Leyndarmál** í Uppsetningu Bifröst; gildið er aldrei sýnt aftur.

## Fyrstu skref {#getting-started}

1. Á **Uppsetning Bifröst** skaltu keyra uppsetningarleiðsögnina ef tilkynning biður þig um það. Hún
   leyfir Bifröst-forritunum að senda HTTP-beiðnir, sem Telegram-tilkynningar og köll í ytri þjónustur
   þurfa.
2. Keyrðu aðstoðuðu uppsetninguna [Uppsetning Bifröst stjórnanda](/help/orchestrator/scheduler-setup-wizard/)
   til að ræsa stjórnunarvinnsluröðina.
3. Opnaðu þessa síðu og athugaðu að **Staða vinnsluraðara** sýni vinnsluröðina í gangi.
4. Ef þú vilt Telegram-tilkynningar skaltu velja **Skrá Telegram-vélmennislykil**. Hver sem fær þær þarf
   **Telegram-spjallauðkenni** í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/).
5. Settu vinnsluraðafærslurnar sem á að fylgjast með undir Bifröst stjórnanda með **Bæta við Bifröst stjórnandann** á
   [Vinnsluraðafærslur](/help/orchestrator/job-queue-entries/).

## Ábendingar {#tips}

- Ef staðan sýnir að vinnsluröðin sé ekki í gangi skaltu velja **Endurræsa vinnsluröð** eða keyra
  [aðstoðuðu uppsetninguna](/help/orchestrator/scheduler-setup-wizard/) aftur.
- Telegram-vélmennislykilinn þarf aðeins þegar vinnsluraðarfærsla eða tímasett keðja notar
  tilkynningagerðina _Telegram_, eða þegar aðstoðarmaður sendir Telegram-skilaboð.

Aðeins Telegram. Tölvupóstur og önnur uppsetning stjórnanda eru utan þessara leiðbeininga.

::what-you-need{app="orchestrator"}

Birt heimild nefnir @BotFather en enga útgefandasíðu eða síðu til að sækja spjallauðkenni; spurðu ráðgjafann þinn. Ekki giska á viðtakanda.

Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð

```text
Við viljum Telegram-tilkynningar fyrir Bifröst stjórnanda með Foundation.
Kerfisstjóri með BIFROST OrchSet ori: fáið vélmennislykil fyrirtækisins frá @BotFather og skráið með Skrá Telegram-vélmennislykil á Uppsetning Bifröst stjórnanda.
Skráið Telegram-spjallauðkenni í Bifröst-notandauppsetningu hvers viðtakanda og staðfestið að hann megi fá upplýsingar um verkið.
Notið Uppsetningarleiðsögn Bifröst til að leyfa nauðsynlegar HTTP-beiðnir.
Á hverri fyrirhugaðri færslu veljið Telegram í Gerð tilkynningar og yfirfarið Viðtakandi tilkynningar; ekki gera ráð fyrir að sjálfgefinn viðtakandi sé ábyrgðaraðili verksins.
Aðstoðaraðgerð viðtakandans sendir raunverulega prufutilkynningu; semjið um viðtakanda og prófun áður en hún er notuð.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Prófaðu þetta

Spurning 2 sendir raunverulega tilkynningu: staðfestið réttan viðtakanda og heimild áður en nokkuð er keyrt.

1. „Er Telegram-vélmennið sett upp fyrir þetta fyrirtæki?“
2. „Sendu mér Telegram-skilaboð sem segja: Halló frá Business Central!“
3. „Sýndu tilkynningastillingar þessa verks undir eftirliti.“
