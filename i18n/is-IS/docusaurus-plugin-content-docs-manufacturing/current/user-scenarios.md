---
id: user-scenarios
title: "AppSource user scenarios"
sidebar_label: "Notkunarsviðsmyndir"
sidebar_position: 8
description: "The scenarios Microsoft's validation team executes to certify this extension for AppSource."
---

**Útgefandi:** Origo
**App:** Bifrost Manufacturing (`bd08a710-8845-4316-a53b-afd28f21f75a`)
**Prófunarumhverfi:** Sandkassi í Business Central Premium með **Bifrost Foundation** uppsettu, sýnifyrirtækinu og gervigreindaraðstoðarmanni sem er tengdur við Bifröst. Sjá „Prófunarauðkenni“ og „Forsendur“ hér fyrir neðan.

---

## Prófunarauðkenni

| Reitur | Gildi |
| --- | --- |
| Umhverfi | Premium-sandkassi |
| Fyrirtæki | Sýnifyrirtækið, eða hvaða fyrirtæki sem er með uppsetta framleiðslu |
| Notandi | Notandi með SUPER, eða með `BIFROST Mfg ori` og `BIFROST MfgPost ori` auk heimildasamstæðu Bifröst Foundation |

Þessi viðbót geymir engin eigin leyndarmál og kallar ekki á neina ytri þjónustu. Allt sem hún gerir keyrir inni í Business Central.

---

## Forsendur

1. Setjið **Bifrost Foundation** upp og virkjið það — sjá uppsetningarleiðbeiningar Foundation-appsins.
2. Notið fyrirtæki með uppsetta framleiðslu: vöru með áfyllingaraðferðina Framleiðslupöntun, vottaðan framleiðsluefnislista og vinnsluleið, og númeraröð framleiðslupantana. Sýnifyrirtækið hefur þetta.
3. Setjið **Bifrost Manufacturing** upp.
4. Úthlutið prófunarnotandanum heimildasamstæðunum **Bifröst - framleiðsla** (`BIFROST Mfg ori`) og **Bifröst - framleiðslubókun** (`BIFROST MfgPost ori`), auk heimilda hans í Bifröst Foundation.
5. Tengið gervigreindaraðstoðarmann (til dæmis Copilot, ChatGPT eða Claude) við sandkassann í gegnum Bifröst MCP-þjóninn, eins og lýst er í [Tengdu gervigreindaraðstoðarmanninn þinn](/setup/#connect-your-ai). Hver beiðni aðstoðarmannsins er skráð á síðunni **Bifröst skilaboð** í Business Central.

---

## Sviðsmynd 1: Uppsetning og virkjun

**Svið:** Uppsetning og virkjun

### Skref
1. Opnið **Extension Management**.
2. Staðfestið að **Bifrost Manufacturing** sé á listanum og uppsett.
3. Staðfestið að **Bifrost Foundation** sé uppsett.
4. Opnið **Users**, veljið prófunarnotandann og staðfestið að hægt sé að úthluta heimildasamstæðunum **Bifröst - framleiðsla** og **Bifröst - framleiðslubókun**.

### Væntar niðurstöður
- Viðbótin setur sig upp án villna.
- Heimildasamstæðum hennar er hægt að úthluta notanda.

---

## Sviðsmynd 2: Finna aðgerðirnar

**Svið:** Kjarnavirkni

### Skref
1. Opnið síðuna **Bifröst-skilaboðagerðir** í Business Central.
2. Spyrjið aðstoðarmanninn: „Hvað getur þú gert í framleiðslu?“

### Væntar niðurstöður
- Síðan sýnir framleiðsluaðgerðir þessa forrits, hverja með lýsingu, sem innkomandi og virkar.
- Aðstoðarmaðurinn lýsir sömu aðgerðum — framleiðslupantanir, stöður, framleiðsluefnislistar og vinnsluleiðir, hvar notað, framboð, framleiðslubók og leiðréttingar — lesnum úr Business Central sjálfu.

---

## Sviðsmynd 3: Stofna og endurnýja framleiðslupöntun

**Svið:** Kjarnavirkni

### Skref
1. Biðjið aðstoðarmanninn: „Stofnaðu áætlaða framleiðslupöntun fyrir 10 stykki af framleiðsluvöru í sýnifyrirtækinu og endurnýjaðu hana svo.“
2. Opnið **Planned Production Orders** í biðlaranum og opnið nýju pöntunina.

### Væntar niðurstöður
- Aðstoðarmaðurinn tilkynnir númer nýju pöntunarinnar og að endurnýjunin tókst.
- Pöntunin er á síðunni með línu fyrir vöruna og með íhluti og vinnsluleiðarlínur reiknaðar út frá vottuðum efnislista og vinnsluleið.

---

## Sviðsmynd 4: Votta útgáfu framleiðsluefnislista

**Svið:** Kjarnavirkni

### Skref
1. Búið til nýja útgáfu framleiðsluefnislista með línu í biðlaranum og látið hana vera í vinnslu.
2. Biðjið aðstoðarmanninn: „Vottaðu þessa útgáfu framleiðsluefnislistans.“
3. Opnið útgáfuna í biðlaranum.

### Væntar niðurstöður
- Aðstoðarmaðurinn tilkynnir að útgáfan sé vottuð.
- Útgáfan sýnir stöðuna Vottað.
- Útgáfu sem ekki er hægt að votta, til dæmis með auðum íhlut, er hafnað með skýrri ástæðu á tungumáli lotunnar og staða hennar breytist ekki.

---

## Sviðsmynd 5: Athuga framboð og tölfræði

**Svið:** Kjarnavirkni

### Skref
1. Spyrjið aðstoðarmanninn: „Eigum við alla íhlutina fyrir framleiðslupöntunina sem þú stofnaðir?“
2. Spyrjið: „Sýndu mér kostnaðar- og magntölfræði þeirrar pöntunar.“

### Væntar niðurstöður
- Aðstoðarmaðurinn telur upp hvern íhlut með magni sem þarf, magni sem er til og skorti.
- Tölfræðin stemmir við tölurnar á tölfræðisíðu pöntunarinnar í biðlaranum.
- Engu er breytt.

---

## Sviðsmynd 6: Forskoða og bóka framleiðslubókina

**Svið:** Kjarnavirkni

### Skref
1. Gefið út pöntunina úr sviðsmynd 3 (biðjið aðstoðarmanninn að breyta stöðu hennar í Útgefin og staðfestið fjöldann sem hann tilkynnir).
2. Biðjið aðstoðarmanninn: „Forskoðaðu bókun afkasta og notkunar fyrir þá pöntun.“
3. Skoðið síðuna **Item Ledger Entries**. Biðjið síðan aðstoðarmanninn að bóka sömu bók og staðfestið fjöldann sem hann tilkynnir.
4. Skoðið síðuna **Item Ledger Entries** aftur.

### Væntar niðurstöður
- Forskoðunin sýnir færslurnar sem bókun myndi búa til og birgðafærslur eru óbreyttar eftir hana.
- Án staðfests fjölda er bókuninni hafnað og ekkert er bókað.
- Eftir staðfesta bókun eru birgðafærslurnar fyrir afköst og notkun á síðunni.

---

## Sviðsmynd 7: Ljúka pöntun og opna aftur

**Svið:** Kjarnavirkni

### Skref
1. Spyrjið aðstoðarmanninn: „Er hægt að ljúka þessari framleiðslupöntun?“
2. Biðjið aðstoðarmanninn að ljúka henni og staðfestið fjöldann sem hann tilkynnir.
3. Biðjið aðstoðarmanninn að opna hana aftur.

### Væntar niðurstöður
- Athugunin tilkynnir allt sem hún finnur, til dæmis vantandi afköst, og breytir engu.
- Lokna pöntunin er á síðunni **Finished Production Orders**.
- Opnun aftur færir hana til baka, einu sinni. Seinni opnun er hafnað.

---

## Sviðsmynd 8: Bakfæra bókun

**Svið:** Kjarnavirkni

### Skref
1. Biðjið aðstoðarmanninn: „Bakfærðu birgðafærsluna fyrir afköstin sem við bókuðum.“ Staðfestið fjöldann sem hann tilkynnir.
2. Skoðið síðuna **Item Ledger Entries**.

### Væntar niðurstöður
- Leiðréttingarfærsla á móti allri birgðafærslunni fyrir afköstin birtist og upprunalega færslan er merkt sem bakfærð.
- Án staðfests fjölda er ekkert bakfært.

---

## Sviðsmynd 9: Heimildir

**Svið:** Öryggi

### Skref
1. Skráið inn notanda sem hefur `BIFROST Mfg ori` en ekki `BIFROST MfgPost ori`.
2. Biðjið aðstoðarmanninn að breyta stöðu framleiðslupöntunar.

### Væntar niðurstöður
- Aðgerðin er ekki í boði, eða henni er hafnað með skilaboðum sem nefna heimildina sem vantar.
- Engri pöntun er breytt.

---

## Sviðsmynd 10: Íslenska

**Svið:** Staðfærsla

### Skref
1. Stillið tungumál lotunnar á íslensku.
2. Biðjið aðstoðarmanninn að votta útgáfu framleiðsluefnislista sem er með auðan íhlut.

### Væntar niðurstöður
- Höfnunin kemur á íslensku og staða útgáfunnar breytist ekki.
