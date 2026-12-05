# Uppsetningarleiðbeiningar Foundation — UNCONFIRMED

**UNCONFIRMED — drög til staðfestingar hjá Gunnari. Ekki birta textann eða færa gildin í forritaskrána fyrr en þau hafa verið staðfest.**

Tillögur að viðbótum við [hjálp fyrir Uppsetningu Bifröst](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-foundation/current/bifrost-setup.md).
Drögin fjalla um hefðbundna tengingu Foundation við Business Central í skýinu. Fyrir staðbundna uppsetningu skaltu spyrja ráðgjafann þinn; [samþykkisleiðbeiningarnar](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/company/consent.md) lýsa þeirri leið sérstaklega.

## Það sem þú þarft — UNCONFIRMED (H1)

**UNCONFIRMED:** Kerfisstjóri Business Central setur upp fyrirtækið, Entra-stjórnandi veitir samþykki fyrir stofnunina og hver notandi skráir sig inn sem hann sjálfur. Við hefðbundna tengingu þarf viðskiptavinurinn ekki að útvega lykilorð eða lykil frá ytri þjónustuveitanda. Tengingarupplýsingarnar hér að neðan eru ekki beiðni um slík auðkenni. Ef eitthvað er óljóst skaltu spyrja ráðgjafann þinn.

Allir reitir í eftirfarandi tillögu eru **UNCONFIRMED**.

| Gildi | Hver á það | Hver hjá viðskiptavininum | Hvað á að biðja um | Síða útgefanda / skráð heimild |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Slóð MCP-þjóns Bifröst | **UNCONFIRMED:** Bifröst-þjónustan sem tengir aðstoðarmann viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri Business Central | **UNCONFIRMED:** Slóð þjónsins sem birtist í skrefi 5 í uppsetningarleiðsögninni. Spyrðu ráðgjafann þinn ef hana vantar eða hún virðist röng. | **UNCONFIRMED:** [Tengingarleiðbeiningar Bifröst](https://docs.bifrost.origo.is/is-is/setup/consent/#what-you-get-from-the-setup-wizard) |
| **UNCONFIRMED:** Samþykki stofnunar fyrir Origo Bifrost | **UNCONFIRMED:** Microsoft Entra-stofnun viðskiptavinarins | **UNCONFIRMED:** Global Administrator eða Application Administrator | **UNCONFIRMED:** Fara yfir og samþykkja heimildir með Opna heimildasíðu í skrefi 5 í uppsetningarleiðsögninni. Biddu um að samþykkið sé veitt, ekki um auðkenni stjórnandans. | **UNCONFIRMED:** [Microsoft: grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) |
| **UNCONFIRMED:** Biðja um Tengingu (Heiti umhverfis, Kenni fyrirtækis og Entra leigjandakenni) | **UNCONFIRMED:** Valið Business Central-umhverfi og fyrirtæki viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri Business Central | **UNCONFIRMED:** Textann Biðja um Tengingu úr hlutanum Umhverfi á Uppsetningu Bifröst fyrir hvert fyrirtæki sem notandinn á að vinna í. Afritaðu tilbúna textann í stað þess að búa til kennin. | **UNCONFIRMED:** Búið til í Business Central; [hjálp fyrir Uppsetningu Bifröst](https://docs.bifrost.origo.is/is-is/help/foundation/bifrost-setup/) |

**UNCONFIRMED — leyndarmál:** Viðskiptavinurinn skráir hvert nauðsynlegt leyndarmál á síðunni í Business Central með **Leyndarmál** og **Skrá...**. Aldrei senda leyndarmál með tölvupósti eða í spjalli. Ekki bæta lykilorðum, lyklum eða aðgangstáknum við slóðina eða tilbúna tengitextann. Heimild: [Leyndarmál forrita Bifröst](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-foundation/current/bifrost-app-secrets.md) og AC08 í máli #242.

## Upphafsskilaboð — UNCONFIRMED (H2)

**UNCONFIRMED:** Tillaga að skilaboðum frá viðskiptavininum til þeirra sem aðstoða við uppsetninguna. Þau innihalda engin gildi eða leyndarmál viðskiptavinarins.

```text
UNCONFIRMED — tillaga að upphafsskilaboðum
Við viljum fyrst setja Bifröst Foundation upp í Business Central-sandkassa.
Kerfisstjóri Business Central: settu Foundation upp, ljúktu uppsetningarleiðsögninni fyrir fyrirtækið og úthlutaðu nauðsynlegum notendaheimildum.
Entra-stjórnandi: farðu yfir heimildirnar sem óskað er eftir með Opna heimildasíðu og samþykktu þær fyrir stofnunina okkar.
Kerfisstjóri Business Central: láttu hvern notanda fá slóð MCP-þjónsins, textann Biðja um Tengingu fyrir rétt fyrirtæki og tengil á uppsetningarleiðbeiningar notenda.
Hver notandi: tengdu aðstoðarmanninn þinn og skráðu þig inn sem þú sjálf(ur). Spurðu „Hver er ég í Business Central?“ og athugaðu notanda, umhverfi og fyrirtæki áður en þú heldur áfram.
Viðskiptavinurinn skráir hvert nauðsynlegt leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál með tölvupósti eða í spjalli.
Ef uppsetningargildi vantar eða er óljóst skaltu spyrja ráðgjafann þinn.
```

Heimildir: [hlutverk við uppsetningu](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/index.md), [samþykki](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/company/consent.md), [boð til notenda](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/company/first-call.md) og [fyrsta spurning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/first-question.md).

## Gildi í forritaskrá — UNCONFIRMED

Þetta eru tillögur að valkvæðu reitunum sem bætt var við í #273. Þær eru ekki færslur í birtri forritaskrá. Hvert gildi er ein lína; stöðumerkingin er ekki hluti af tillögunni.

| Reitur | Staða | Tillaga að gildi |
| --- | --- | --- |
| `tryFirst_is` | UNCONFIRMED | Hver er ég í Business Central? |
| `examples_is.everyday` | UNCONFIRMED | Hvaða viðskiptamenn eiga hæstu gjaldfallnu stöðuna? |
| `examples_is.advanced` | UNCONFIRMED | Hvaða sölupantanir eru komnar fram yfir afhendingardag? Flokkaðu þær eftir viðskiptamanni, með útistandandi upphæð. |
| `scenario_is` | UNCONFIRMED | Spurðu aðstoðarmanninn um gögn í Business Central og undirbúðu vinnu innan þinna eigin heimilda. |

Heimildir: [fyrsta spurning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/first-question.md), [birt dæmi](../../../i18n/is-IS/docusaurus-plugin-content-docs-try-it-out/current/index.md#what-to-ask-first) og [yfirlit Foundation](../../../i18n/is-IS/docusaurus-plugin-content-docs-foundation/current/index.md). Hámark: 120 stafir fyrir `tryFirst_is` og hvort dæmi, 160 fyrir `scenario_is`.

## Prófaðu þetta — UNCONFIRMED (H3)

**UNCONFIRMED:** Tengdu aðstoðarmanninn og veldu rétt fyrirtæki í sandkassa fyrst. Þessar þrjár tillögur að spurningum koma úr birtum leiðbeiningum og biðja um upplýsingar án þess að breyta gögnum. Svörin ráðast af heimildum þínum og gögnum fyrirtækisins.

1. **UNCONFIRMED:** „Hver er ég í Business Central?“ Athugaðu að svarið nefni þinn notanda og rétt fyrirtæki. Heimild: [fyrsta spurning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/first-question.md).
2. **UNCONFIRMED:** „Hvaða viðskiptamenn eiga hæstu gjaldfallnu stöðuna?“ Farðu yfir tölurnar fyrir fyrirtækið þitt. Heimild: [Hvað á að spyrja fyrst](../../../i18n/is-IS/docusaurus-plugin-content-docs-try-it-out/current/index.md#what-to-ask-first), línan Svara.
3. **UNCONFIRMED:** „Hvaða sölupantanir eru komnar fram yfir afhendingardag? Flokkaðu þær eftir viðskiptamanni, með útistandandi upphæð.“ Farðu yfir flokkaða svarið. Heimild: [Hvað á að spyrja fyrst](../../../i18n/is-IS/docusaurus-plugin-content-docs-try-it-out/current/index.md#what-to-ask-first), línan Tengja saman.
