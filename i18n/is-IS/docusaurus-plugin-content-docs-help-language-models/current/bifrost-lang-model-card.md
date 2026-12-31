---
id: bifrost-lang-model-card
title: "Bifröst mállíkan"
---

Spjaldið **Bifröst mállíkan** setur upp eitt mállíkan: veitandann sem spjallið talar við, líkanið og mörk
þess, API-lykilinn og hæfnina, leiðbeiningarnar sem eru sendar með hverju spjalli. Fólk spjallar við
líkanið sem er valið í notandauppsetningu Bifröst hjá því.

## Notkun og verð {#usage-and-pricing}

Þessi hópur áætlar kostnað kallanna og sýnir áætlunina fyrir yfirstandandi mánuð. Verðin eru áætlun sem
þú heldur við, ekki reikningur veitandans. Kostnaður sem er þegar skráður helst óbreyttur þegar þú
breytir verðinu.

| Reitur | Lýsing |
| --- | --- |
| **Verð á milljón inntakstákna** | Áætlað verð fyrir hverja milljón token sem eru send inn. |
| **Verð á milljón úttakstákna** | Áætlað verð fyrir hverja milljón token sem berast. |
| **Gjaldmiðill notkunar** | Gjaldmiðillinn sem kostnaðurinn er reiknaður í. |
| **Inntakstákn þessa mánaðar** | Token sem voru send inn til þessa líkans í þessum mánuði, í völdum gjaldmiðli, úr nákvæmu skránni og dagsamtölunum. |
| **Úttakstákn þessa mánaðar** | Token sem bárust frá líkaninu, talin á sama hátt. |
| **Kostnaður þessa mánaðar** | Áætlaður kostnaður þessa líkans í þessum mánuði, í völdum gjaldmiðli. Upphæðir í öðrum gjaldmiðli eru ekki lagðar við. |

**Notkunarskrá** opnar lista yfir köllin: token inn og út, token úr skyndiminni og token í röksemdafærslu þegar veitandinn
skilar þeim, tímalengd, líkan, hvaðan kallið kom, hver spurði og hvort það tókst. Spurningin, svarið,
skrár og lyklar eru ekki geymd. Ef veitandinn skilar ekki fjölda token segir skráin það.

Á notkunarskránni:

| Aðgerð | Lýsing |
| --- | --- |
| **Leiðbeiningar um notkun** | Útskýrir verð, hvað er skráð, þjöppun og varðveislu, á ensku og íslensku. |
| **Dagsamtöl** | Opnar þjöppuðu söguna. |
| **Uppsetning þjöppunar** | **Þjappa eftir daga** (sjálfgefið 30) og **Geyma notanda í dagsamtölum** (sjálfgefið slökkt). |
| **Þjappa notkun** | Tekur daga sem eru eldri en mörkin, skráir þá sem dagsamtöl og fjarlægir aðeins þær nákvæmu færslur, fyrir allt fyrirtækið. Að keyra hana aftur lætur dag sem er þegar þjappaður óbreyttan. Hægt er að setja hana á áætlun. |
| **Varðveislureglur** | Opnar varðveislureglur Business Central. Forritið stingur upp á 90 dögum fyrir nákvæmu skrána og tveimur árum fyrir dagsamtöl, og skilur báðar reglur eftir óvirkar þar til kerfisstjóri kveikir á þeim. Þjappaðu fyrst ef dagsagan á að haldast. |

**Lesa mállíkananotkun Bifrastar** leyfir að skoða skrána og dagsamtölin. **Stýra mállíkananotkun**
leyfir að keyra þjöppun. Full heimild Bifrastar innifelur þá stjórnun.

## Almennt {#general}

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Einkvæmur kóði mállíkansins, til dæmis `SALES` eða `FINANCE`. Það er hann sem þú velur í **Kóði mállíkans** í notandauppsetningu Bifröst. |
| **Lýsing** | Til hvers mállíkanið er. |
| **Sjálfgefið** | Líkanið sem sjálfvirkt ferli notar þegar það biður um svar án þess að nefna líkan og sá sem keyrir það hefur ekkert líkan í notandauppsetningu sinni. Aðeins eitt mállíkan getur verið sjálfgefið. Spjallið notar það ekki. |
| **Spjallveitandi** | Hver svarar: **Copilot**, **OpenAI**, **Azure OpenAI**, **Sérsniðið LLM** (líkan sem þú hýsir, með viðmóti sem er samhæft OpenAI), **Anthropic**, **xAI (Grok)** eða **Google (Gemini)**. Með **Enginn** getur líkanið ekki svarað. Þegar þú velur veitanda eru auðu reitirnir hér fyrir neðan fylltir með sjálfgildum hans. |

## Stillingar veitanda {#provider-configuration}

Copilot keyrir á auðlindum sem Microsoft rekur, svo þessir reitir eru ekki notaðir fyrir það.

| Reitur | Lýsing |
| --- | --- |
| **Grunnslóð** | Slóð API-veitandans. Fyllt út fyrir veitendur með fasta slóð; fyrir Azure OpenAI og sérsniðið LLM skráirðu þína eigin. |
| **Tímamörk (sekúndur)** | Hve lengi er beðið eftir svari, í sekúndum. `0` notar sjálfgildi veitandans. |
| **Hámarksfjöldi tákna** | Lengsta svar sem líkanið má gefa; talið í token. `0` notar sjálfgildi veitandans. |
| **Samhengistákn** | Hversu mikið samtal líkanið getur tekið við í einu, samhengisgluggi þess; talið í token. Bifröst notar það til að ákveða hversu mikið af fyrra samtali er sent með hverri spurningu; núverandi spurning er alltaf send. Autt (`0`) notar sjálfgildi veitandans: 32.000 token fyrir sérsniðið LLM, 128.000 fyrir OpenAI, Azure OpenAI, xAI og Google Gemini, og 200.000 fyrir Anthropic. Stilltu það á samhengisglugga líkansins þegar þú notar líkan með minni eða stærri glugga en það, til dæmis líkan sem þú keyrir sjálf(ur). |
| **Stærðarmörk viðhengja í bætum** | Mesta magn gagna, í bætum, sem skrárnar sem fylgja einni spurningu mega samtals vera. Autt (`0`) leyfir 100 MB. Spurningu með stærri skrár er hafnað áður en kallað er á veitandann, svo ekkert er rukkað. |
| **Spjallslóð** | Fyrir Azure OpenAI: slóð spjallendapunktsins. Hún er valfrjáls. Hafðu hana auða til að kalla á chat completions-endapunkt uppsetningarinnar sem er nefnd í **Líkan**; fyrir líkan á Responses API skráirðu `/openai/v1/responses`. Reiturinn er lokaður fyrir aðra veitendur; kallað er á sérsniðið LLM á `/v1/chat/completions`. |
| **Líkanaslóð** | Fyrir Azure OpenAI: slóðin sem telur upp líkön auðlindarinnar, fyrir uppflettinguna í **Líkan**. Hún er valfrjáls. Þegar hún er auð hefur uppflettingin engin líkön að sýna og þú slærð heiti uppsetningarinnar inn í **Líkan**. |
| **Líkan** | Líkan veitandans sem á að nota. Skildu það eftir autt fyrir sjálfgefið líkan veitandans. Fyrir Azure OpenAI skráirðu heiti uppsetningarinnar. Fyrir veitendur sem geta talið upp líkön sín opnar uppflettingin **Tiltæk líkön**, líkönin sem veitandinn býður; veldu eitt til að fylla reitinn út. |

Grunnslóð, spjallslóð og líkanaslóð ráða því hvert beiðnir, og API-lykillinn, eru sendar. Þeim er
aðeins hægt að breyta hér á spjaldinu, eða af einhverjum sem vinnur í Business Central.
Gervigreindarfulltrúi sem vinnur í gegnum Bifröst getur ekki breytt þeim.

## Auðkenning {#authentication}

Sýnd fyrir veitendur sem þurfa API-lykil, það er alla veitendur nema Copilot. Lykillinn er aldrei reitur á
þessari síðu: hann er geymdur í leyndarmálageymslu Bifröst og spjaldið sýnir aðeins hvort gildi hafi
verið skráð.

| Reitur | Lýsing |
| --- | --- |
| **Persónulegur lykill geymdur** | Hvort þú hafir persónulegan lykil fyrir þetta líkan. Persónulegur lykill hefur forgang yfir sameiginlega lykilinn. Hann gildir aðeins fyrir þig, í þessu fyrirtæki. |
| **Sameiginlegur lykill geymdur** | Hvort sameiginlegur lykill sé geymdur fyrir allt fyrirtækið. Allir sem hafa engan persónulegan lykil nota hann. |
| **Athugasemd** | Sýnd aðeins meðan enginn lykill er geymdur. Ekki er hægt að flytja lykla frá annarri viðbót, svo hver lykill er skráður einu sinni. |

Þú getur líka séð og skráð báða lykla hvers mállíkans á [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/).

## Hæfni {#skill}

Hæfnin, skrifuð á Markdown-sniði í ritlinum neðst á spjaldinu, er send líkaninu með hverju spjalli þegar
þetta mállíkan er notað. Notaðu hana til að segja til hvers aðstoðarmaðurinn er og hvernig hann á að
svara. Hún bætist við það sem Bifröst segir líkaninu alltaf, og hver notandi getur bætt við eigin
leiðbeiningum í kerfisleiðbeiningum [notandauppsetningar Bifröst](/help/foundation/bifrost-user-setup-editor/).

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Notkunarskrá** | Opnar skráð köll þessa mállíkans, með leiðbeiningum um notkun, dagsamtölum, þjöppun og varðveislu. |
| **Flytja inn sjálfgildi** | Fyllir hæfnina með sjálfgefinni hæfni veitandans, og spyr áður en hún skrifar yfir hæfni sem er fyrir. Í boði fyrir veitendur sem hafa slíka. |
| **Prófa tengingu** | Athugar veitandann með lyklinum sem gildir fyrir þig og segir þér niðurstöðuna. Fyrir Azure OpenAI eru ein stutt skilaboð send til uppsetningarinnar, sem notar fáein tákn, og sagt er hvað þarf að athuga ef það mistekst. Fyrir Copilot er athugað hvort getan sé virk. |
| **Prófa** | Opnar spjall við þetta mállíkan, svo þú getir prófað það áður en þú úthlutar því nokkrum. |
| **Sækja API-lykil** | Opnar síðu veitandans þar sem þú færð API-lykil. |
| **Setja inn persónulegan API-lykil** | Skráðu þinn eigin lykil fyrir þetta líkan, í glugga sem felur innsláttinn. |
| **Hreinsa persónulegan API-lykil** | Fjarlægir þinn eigin lykil. Sameiginlegi lykillinn, ef hann er til, gildir þá aftur. |
| **Setja inn sameiginlegan API-lykil** | Skráðu lykilinn fyrir allt fyrirtækið. Krefst heimildasamstæðunnar `BIFROST ChatSvc ori`. |
| **Hreinsa sameiginlegan API-lykil** | Fjarlægir lykil fyrirtækisins; allir sem hafa engan persónulegan lykil missa aðgang. Krefst heimildasamstæðunnar `BIFROST ChatSvc ori`. |

Ef mállíkan fær nýtt heiti halda lyklarnir sér. Ef því er eytt eru báðir lyklar þess fjarlægðir.

## Algeng verk {#common-tasks}

- **Setja upp líkan sem þú hýsir sjálf(ur):** veldu **Sérsniðið LLM**, skráðu **Grunnslóð** og **Líkan**, stilltu **Samhengistákn** á samhengisglugga líkansins, skráðu lykilinn og
  veldu síðan **Prófa tengingu**.
- **Gefa teymi eigin aðstoðarmann:** búðu til líkan með hæfni fyrir vinnu teymisins og veldu það síðan í
  **Kóði mállíkans** í notandauppsetningu Bifröst hjá hverjum í teyminu.

## Sjá einnig {#see-also}

- [Bifröst mállíkön](/help/language-models/bifrost-lang-model-list/): öll mállíkön
- [Spjalla með Bifröst](/help/language-models/bifrost-chat/): að nota spjallið
