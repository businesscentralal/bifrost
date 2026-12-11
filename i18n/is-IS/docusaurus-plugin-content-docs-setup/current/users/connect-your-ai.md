---
id: connect-your-ai
slug: /connect-your-ai
title: "Tengdu aðstoðarmanninn"
sidebar_label: "2. Tengdu aðstoðarmanninn"
sidebar_position: 2
description: "Fyrir hvern notanda: bættu Bifröst við Claude, Copilot, ChatGPT eða annan aðstoðarmann, og skráðu þig inn sem þú sjálf(ur)."
---

# Tengdu aðstoðarmanninn

*Fyrir hvern notanda. Fyrir Claude, ChatGPT, Copilot Studio og aðra aðstoðarmenn sem tengjast beint þarftu slóð
Bifröst MCP-þjónsins:*

```text
https://bifrost.origo.is/mcp
```

*Sjá líka [Veldu aðstoðarmanninn](/setup/pick-your-assistant/#what-you-need-first).*

Þú tengist einu sinni og skráir þig inn sem þú sjálf(ur), svo aðstoðarmaðurinn vinnur með nákvæmlega
þínar heimildir í Business Central.

## Claude {#claude}

Fyrsta viðskiptabeiðnin gæti krafist samþykkis í Business Central. Fylgdu [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) ef það gerist; þetta er sérstakt skref til viðbótar við innskráningu og leyfi til að nota verkfæri.

Í Claude heitir tengingin **Bifröst Origo**. Skrefin eru þau sömu á vefnum og í
[Claude Desktop](https://claude.ai/download). Hjálp Claude lýsir þeim í
[Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
(á ensku).

<details className="setup-panel" id="claude-steps">
<summary><span className="setup-panel__title">Bættu Bifröst Origo við í Claude</span><span className="setup-panel__meta">Á vefnum eða í Claude Desktop · Customize › Connectors</span></summary>

1. **Bættu tengingunni við.** Í Claude opnarðu **Customize** og síðan **Connectors** (í eldri útgáfum af Claude
   Desktop: **Settings › Connectors**) og velur **+ Add**. Þar til Bifröst er komið í tengingaskrá Claude velurðu
   **Add custom connector**: gefðu tengingunni nafn og límdu inn slóð MCP-þjónsins:

   ```text
   https://bifrost.origo.is/mcp
   ```

   Láttu valkostina sem eru merktir *Detected* standa og veldu **Add**. Þeir þýða að hver og einn skráir sig inn
   sjálfur og að ekkert biðlarakenni eða leyndarmál þarf; finnist þeir ekki, athugaðu slóðina. Í Claude Team eða
   Enterprise bætir eigandi henni við einu sinni fyrir alla, og eigandinn gæti þurft að leyfa eigin tengingar fyrst.
   Þegar hún er komin á skrá opnar aðgerðin **Anthropic Claude** undir *Tengingar* á **Uppsetningu Bifröst** hana.
2. **Skráðu þig inn.** Veldu **Connect** og skráðu þig inn með aðganginum sem hefur aðgang að Business Central; sértu
   með fleiri en einn, veldu þann. Microsoft sýnir hvað tengingin biður um: hún vinnur í umboði þínu og kemst því
   aðeins í það sem þú kemst sjálf(ur) í. Veldu **Accept**. Láttu *Consent on behalf of your organization* eiga sig
   nema þú sért kerfisstjórinn sem veitir samþykki fyrir alla. Tengingin er komin á þegar **Disconnect** sést.

   ![Tengingalisti Claude, með Bifröst Origo tengt](/img/setup/claude-connector.png)

3. **Kveiktu á henni í spjalli.** Veldu **+**, síðan **Connectors**, og gættu þess að kveikt sé á Bifröst Origo.

   ![Kveikt á Bifröst Origo fyrir spjall](/img/setup/claude-connector-in-chat.png)

4. **Leyfðu verkfæri hennar.** Í fyrsta sinn sem Claude vill nota Bifröst-verkfæri spyr það. **Allow once** leyfir þér
   að skoða hvert kall; **Always allow** hættir að spyrja um það verkfæri. Byrjaðu á **Allow once** svo þú sjáir hvað
   er kallað á; í stillingum tengingarinnar geturðu síðar valið hvaða verkfæri spyrja alltaf.

   ![Claude spyr áður en það notar Bifröst-verkfæri í fyrsta sinn](/img/setup/claude-allow-tool.png)

5. **Spurðu fyrstu spurningarinnar**: sjá [Spurðu fyrstu spurningarinnar](/setup/first-question/).

</details>

## Microsoft 365 Copilot {#microsoft-copilot}

Fyrsta viðskiptabeiðnin gæti krafist samþykkis í Business Central. Fylgdu [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) ef það gerist; þetta er sérstakt skref til viðbótar við innskráningu og leyfi til að nota verkfæri.

Bifröst er fulltrúi (agent) í Microsoft 365 Copilot, í prófun: spurðu Origo hvort hann sé í boði fyrir fyrirtækið þitt. Kerfisstjóri birtir hann einu sinni fyrir fyrirtækið; eftir það bætir hver notandi honum við og skráir
sig inn sem hann sjálfur.

Hver notandi getur svo notað Bifröst á tvo vegu: sem **viðbót (plugin) í Copilot Cowork**, eða sem **fulltrúa (agent) í Copilot Chat**.

Aðgerðin **Microsoft Copilot** undir *Tengingar* á **Uppsetningu Bifröst** opnar enn opinbera verslun Microsoft, þar
sem Bifröst er ekki enn skráður. Fylgdu skrefunum hér fyrir neðan í staðinn.

**Copilot Studio:** til að tengja Bifröst við fulltrúa sem þú smíðar í Copilot Studio bætirðu honum við sem
MCP-þjóni með slóðinni hér fyrir neðan og skráir þig inn með vinnureikningnum þínum:

```text
https://bifrost.origo.is/mcp
```

### Fyrir kerfisstjórann {#copilot-administrator}

<details className="setup-panel" id="copilot-admin-steps">
<summary><span className="setup-panel__title">Birtu fulltrúann einu sinni</span><span className="setup-panel__meta">Kerfisstjóri Microsoft 365 · einu sinni fyrir fyrirtækið</span></summary>

*Hver þarf að koma að: kerfisstjóri Microsoft 365 sem má stýra fulltrúum í Microsoft 365-stjórnborðinu. Fyrirtækið
þarf líka að hafa gefið Bifröst [samþykki einu sinni](/setup/consent/).*

1. **Sæktu fulltrúapakkann.** Meðan á prófuninni stendur er fulltrúinn `.zip`-skrá. Smelltu á hnappinn til að sækja hana.

   <a className="button button--primary" href="https://origopublic.blob.core.windows.net/bifrost/appPackage_Bifrost_Copilot-20261119.zip">Sækja fulltrúapakkann (.zip)</a>

   Hafðu skrána eins og hún er. Ekki pakka henni upp: þú hleður `.zip`-skránni sjálfri upp í næsta skrefi.
2. **Hladdu honum upp.** Í Microsoft 365-stjórnborðinu skaltu opna **Agents › All agents**, velja **Add agent** og
   hlaða upp `.zip`-skránni sem þú sóttir í skrefi 1.

   ![Add agent í lista yfir alla fulltrúa í Microsoft 365-stjórnborðinu](/img/setup/copilot-add-agent.png)

3. **Veldu hverjir fá hann.** Undir **Publish** skaltu velja **All users**, eða **Specific users/groups**, til dæmis
   hóp þeirra sem eru með notanda í Business Central. Undir **Install (optional)** leyfir **None** hverjum notanda að
   bæta honum við sjálfur; veldu notendur eða hópa þar til að setja hann upp fyrir þá fyrirfram.

   ![Publish agent to selected users: hverjir mega setja Bifröst upp og hverjir fá hann uppsettan](/img/setup/copilot-publish-to-users.png)

4. **Farðu yfir og samþykktu.** Farðu í gegnum **Security policy** og **Accept permissions**, lestu hvað fulltrúinn
   biður um og samþykktu. Fulltrúinn skráir hvern notanda inn í Business Central sem hann sjálfan, svo hann nær aðeins
   til þess sem sá notandi nær til.
5. **Ljúktu við.** Farðu yfir samantektina á **Review & finish** og ljúktu upphleðslunni. Það getur tekið smá tíma
   þar til fulltrúinn birtist notendum.

</details>

### Fyrir hvern notanda {#copilot-user}

Opnaðu þá leið sem þú notar Bifröst í Copilot:

<details className="setup-panel" id="copilot-cowork">
<summary><span className="setup-panel__title">Viðbót fyrir Cowork</span><span className="setup-panel__meta">Í Copilot Cowork: Plugins › Cowork › Bifröst</span></summary>

1. **Opnaðu Plugins.** Í Microsoft 365 Copilot opnarðu **Plugins** og velur **Cowork**.
2. **Leitaðu að Bifröst.** Skrifaðu *Bifröst* í leitarreitinn.

   ![Plugins í Microsoft 365 Copilot, á flipanum Cowork, með leitarreitnum](/img/setup/copilot-cowork-plugins.png)

3. **Settu viðbótina upp.** Veldu **Bifröst** og settu hana upp.
4. **Tengdu viðbótina.** Þegar hún er uppsett sýnir Bifröst *Not connected* undir **Connections**: veldu
   **Connect**. Bifröst nær ekki í Business Central fyrr en viðbótin er tengd.

   ![Bifröst-viðbótin í Copilot Cowork, með Connect undir Connections](/img/setup/copilot-cowork-connect.png)

5. **Spurðu fyrstu spurningarinnar**: sjá [Spurðu fyrstu spurningarinnar](/setup/first-question/).

</details>

<details className="setup-panel" id="copilot-chat-agent">
<summary><span className="setup-panel__title">Fulltrúi í Copilot Chat</span><span className="setup-panel__meta">Í Copilot Chat: Agents › More agents › Bifröst</span></summary>

1. **Finndu fulltrúann.** Í Microsoft 365 Copilot skaltu opna **Agents** í vinstri dálkinum og velja **More agents**.
   Finndu **Bifröst** og bættu honum við. Ef kerfisstjórinn setti hann upp fyrirfram er hann þegar undir *Agents*.

   ![Agents-valmyndin í Microsoft 365 Copilot, með More agents](/img/setup/copilot-more-agents.png)

2. **Spurðu og skráðu þig inn.** Opnaðu Bifröst og spurðu, eða veldu eina af tillögum hans, til dæmis *Which Business
   Central companies can I use?* Í fyrsta skiptið biður Copilot þig að skrá þig inn: notaðu reikninginn sem hefur
   aðgang að Business Central. Bifröst vinnur sem þú, með nákvæmlega þín réttindi.
3. **Veldu fyrirtækið.** Ef þú getur notað fleiri en eitt fyrirtæki listar Bifröst þau og spyr hvert þeirra.
4. **Spurðu fyrstu spurningarinnar**: sjá [Spurðu fyrstu spurningarinnar](/setup/first-question/).

Ef innskráning eða fyrirtækjalistinn bregst hefur fyrirtækið líklega ekki lokið uppsetningunni sem gerð er einu
sinni: spurðu kerfisstjórann, og sjá [Fyrir fyrirtækið](/setup/).

</details>

## ChatGPT {#chatgpt}

Bifröst-tengingin er ekki enn komin í verslun OpenAI. Þangað til opnar aðgerðin **OpenAI ChatGPT** undir *Tengingar* á
**Uppsetningu Bifröst** opinberan vörulista verslunarinnar, án Bifröst.

Á meðan, ef ChatGPT-vinnusvæðið þitt leyfir að bæta við fjartengdum MCP-þjóni eða sérsniðinni tengingu, bættu Bifröst
við þannig: sjá [Aðrir aðstoðarmenn](#other-assistants). Hvort það er hægt fer eftir áskriftinni og stillingum
fyrirtækisins; spurðu kerfisstjórann.

## Aðrir aðstoðarmenn {#other-assistants}

Fyrsta viðskiptabeiðnin gæti krafist samþykkis í Business Central. Fylgdu [Samþykktu setu aðstoðarmannsins](/foundation/session-approval/) ef það gerist; þetta er sérstakt skref til viðbótar við innskráningu og leyfi til að nota verkfæri.

Skrefin fylgja sama mynstri og fyrir Claude: bættu tengingunni við, skráðu þig inn, kveiktu á henni, leyfðu verkfæri
hennar, spurðu.

Aðstoðarmaður sem styður fjartengda MCP-þjóna getur líka tengst: bættu slóð Bifröst MCP-þjónsins hér fyrir neðan við sem fjartengdum
MCP-þjóni eða sérsniðinni tengingu í stillingum hans, og skráðu þig inn með vinnureikningnum þínum. Hvar sú stilling
er kemur fram í hjálp aðstoðarmannsins sjálfs.

```text
https://bifrost.origo.is/mcp
```

Sjáðu nýjustu breytingar í [útgáfuskýringum MCP (á ensku)](/mcp/release-notes/).

**Næst:** [Spurðu fyrstu spurningarinnar](/setup/first-question/)
