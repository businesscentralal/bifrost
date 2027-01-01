import Link from '@docusaurus/Link';
import {MARKETPLACE_URL} from './links';
import type {Frame, Step} from './setupSteps';

/**
 * Icelandic Set it up (uppsetning): the same steps as setupSteps.tsx, in the same order and with the
 * same ids, so links and ticks work in both languages. Change both files together.
 * `who` keeps the English role keys (they drive the role filter); SetupChecklist shows them in Icelandic.
 */

const g = (name: string) => `/img/guides/is-is/${name}`;
const s = (name: string) => `/img/setup/${name}`;
const AGENT_PACKAGE = 'https://origopublic.blob.core.windows.net/bifrost/appPackage_Bifrost_Copilot-20261119.zip';

const approvalNote: Frame = {
  title: 'Ef fyrsta beiðnin þarf samþykki',
  body: <>Fyrirtækið þitt kann að samþykkja hvern nýjan aðstoðarmann einu sinni í Business Central. Það er sérstakt skref, aðskilið frá innskráningu og því að leyfa verkfæri: fylgdu <Link to="/foundation/session-approval/">Samþykktu lotu aðstoðarmannsins</Link>, eða sendu samþykktartengilinn á kerfisstjórann þinn.</>,
};

export const companyStepsIs: Step[] = [
  {
    id: 'get-the-app', title: 'Sæktu forritið',
    summary: 'Settu upp Bifröst Grunn (Foundation) og forritin sem þú þarft úr AppSource, fyrst í sandkassa.',
    who: ['BC admin'], whoDetail: 'Business Central-notandi með D365 EXTENSION MGT eða SUPER, eða samstarfsaðilinn þinn.',
    frames: [
      {title: 'Veldu forritin', body: <>Bifröst Grunnur (Foundation) þarf alltaf: hann er hliðið sem hvert kall fer í gegnum, og hann kemur þegar með stöðluðu getu Business Central. Hvert annað Bifröst-forrit bætir við eigin aðgerðum; settu aðeins upp þau sem þú þarft. <Link to="/apps/">Hvaða forrit þarf ég?</Link></>},
      {title: 'Settu upp úr AppSource', body: <>Settu upp Bifrost Foundation úr <a href={MARKETPLACE_URL}>Microsoft Marketplace (AppSource)</a>, eða í Business Central: opnaðu <b>Viðbótastjórnun</b>, veldu <b>Myndasafn AppSource</b>, leitaðu að <i>Bifrost</i> og veldu <b>Bifrost Foundation</b>; útgefandinn er Origo. Hin forritin finnast á sama hátt. <Link to="/apps/">Forrit byggð á Bifröst</Link> telur upp öll forritin með AppSource-tengli, nýjustu útgáfu og útgáfuskýringum.</>},
      {title: 'Grunnurinn kemur fyrst', body: <>Öll forrit byggja á Grunninum, svo Business Central setur hann upp fyrst. Hvert umhverfi, sandkassi og raunumhverfi, fær forritin uppsett sér. Fyrir raunumhverfi þarftu leyfi: sjá <Link to="/price/">Verð</Link>.</>},
    ],
  },
  {
    id: 'business-central', title: 'Settu upp Business Central',
    summary: 'Keyrðu uppsetningarleiðsögnina einu sinni fyrir hvert fyrirtæki, gefðu fólki og forritum heimildir og ákveddu hvaða verkfæri mega vinna fyrir notanda.',
    who: ['BC admin', 'Accepts the terms'], whoDetail: 'Kerfisstjóri Business Central (SUPER fyrir HTTP út á við, SECURITY eða SUPER fyrir heimildir), og einhver sem má samþykkja skilmála fyrir hönd fyrirtækisins.',
    frames: [
      {title: 'Opnaðu Uppsetningu Bifröst', img: g('tell-me.png'), alt: 'Leitin finnur Uppsetningu Bifröst', body: <>Veldu leitartáknið (<i>Segðu mér</i>) og skrifaðu <i>Uppsetning Bifröst</i>. Í íslenska biðlaranum heita síðurnar <i>Uppsetning Bifröst</i> og <i>Bifröst skilaboð</i>.</>},
      {title: 'Ræstu uppsetningarleiðsögnina', img: g('setup-first-run.png'), alt: 'Uppsetning Bifröst áður en leiðsögnin hefur keyrt', body: <>Í fyrsta sinn segir tilkynning að leyfissamningurinn hafi ekki verið samþykktur fyrir fyrirtækið. Veldu <b>Hefja uppsetningarleiðsögn</b>. Leiðsögnin nær yfir öll Bifröst-forrit sem þú hefur sett upp. Hvert fyrirtæki keyrir hana einu sinni: þar til henni er lokið hafnar Bifröst köllum fyrir það fyrirtæki. Samningurinn er aðeins samþykktur þegar þú velur <b>Ljúka</b>, svo þú getur farið fram og til baka.</>},
      {title: 'Skref 1 í leiðsögninni: samþykktu samninginn', img: g('wizard-1.png'), alt: 'Skref 1 í leiðsögninni, samningurinn samþykktur', body: <>Síðan sýnir einstefnutætingu (hash) af auðkenni Microsoft Entra-umhverfisins ykkar sem Origo geymir vegna leyfa, og hvað annað er geymt: stillingar og notkunartölur, aldrei skilaboðin ykkar eða viðskiptagögn. Lestu samninginn og kveiktu á <b>Ég samþykki notendaleyfissamninginn</b>. Þar með eru <Link to="/licensing/eula/">notkunarskilmálarnir</Link> samþykktir fyrir fyrirtækið; sjá líka <Link to="/licensing/privacy/">Persónuvernd</Link>.</>},
      {title: 'Skref 2 í leiðsögninni: HTTP út á við', img: g('wizard-2.png'), alt: 'Skref 2: HTTP út á við fyrir hvert Bifröst-forrit', body: <>Veldu <b>Virkja HTTP fyrir öll forrit</b>; <b>Áfram</b> er óvirkt þar til kveikt er á því fyrir öll forrit. Þetta krefst SUPER, eða skrifheimildar á NAV App Setting. Leiðsögnin fer síðan beint í skref 4; skráðu auðkenni á <b>Uppsetning › Leyndarmál</b> í Uppsetningu Bifröst, bæði í skýinu og á staðnum.</>},
      {title: 'Skref 4 í leiðsögninni: leyfi', img: g('wizard-4.png'), alt: 'Skref 4: prufutíminn', body: <>Í skýinu fær fyrirtæki í raunumhverfi á leyfistegundinni Prufuleyfi prufu með 1.000 notendaskilaboðum og 1.000 skráningarskilaboðum forrita, einu sinni fyrir hvert Microsoft Entra-umhverfi; <b>Staða</b> segir hvort hún er þegar virk. Á áskrift þarf ekki að virkja neina prufu. Á staðnum gildir prufan í 90 daga eða fyrir 1.000 skilaboð alls, hvort sem kemur fyrr, og er sameiginleg öllum fyrirtækjum í umhverfinu: sjá <Link to="/licensing/license-types/#on-premises-installations">Uppsetningar á staðnum</Link>. Í sandkassa heitir skrefið <b>Sandkassaleyfi</b>. Skref 5 gefur slóð þjónsins og samþykktartengilinn fyrir næsta skref uppsetningarinnar: þú getur klárað fyrst og sent tengilinn á Entra-kerfisstjórann.</>},
      {title: 'Skref 6 í leiðsögninni: ljúktu', img: g('setup-after-wizard.png'), alt: 'Uppsetning Bifröst eftir leiðsögnina', body: <>Veldu <b>Ljúka</b>. Uppsetning Bifröst sýnir ekki lengur tilkynninguna, og <b>Leyfi</b>-svæðið sýnir leyfistegund og skilaboðin sem eftir eru. <b>Sjálfgefinn tungumálakóði</b> er merkt sem skylda, en Bifröst virkar án þess: tómt þýðir tungumál fyrirtækisins.</>},
      {title: 'Ratað um Uppsetningu Bifröst', img: g('menu-setup.png'), alt: 'Flokkurinn Uppsetning', body: <>Aðgerðastikan skiptist í hópa: <b>Skilaboð</b> (Bifröst skilaboð og Annáll beiðna), <b>Uppsetning</b> (Uppsetning notenda, Reitaaðgangur, Næmi reita, Undanþágur breytingaskrárverndar, Uppsetning breytingaskrár, Varðveislureglur, Leyndarmál), <b>Leyfi</b> (Uppsetningarleiðsögn, Samstilla, Tengingastaða, Afturkalla samþykki notendaleyfissamnings), <b>Tengingar</b> og <b>Forrit</b>.</>},
      {title: 'Gefðu fólki og forritum heimildir', body: <>Fólk notar Bifröst sem það sjálft; samþætting notar það sem Microsoft Entra-forrit. Bæði fá heimildir sínar á <b>Notendur</b> eða <b>Microsoft Entra forrit</b>. Venjulegur notandi þarf <code>BIFROST API ori</code>, sínar venjulegu heimildir fyrir gögnin sem hann vinnur með, og <b>bókunarhlið</b> fyrir hverja bók sem hann bókar í gegnum Bifröst, til dæmis <code>BIFROST GL Post ori</code> fyrir sölu- og innkaupaskjöl. Allar samstæður og hlið: <Link to="/documentation/end-customers/permissions/">Heimildasamstæður og hlið</Link>.</>},
      {title: 'Ákveddu hvaða verkfæri mega vinna fyrir notanda', img: g('user-setup-card.png'), alt: 'Bifröst-uppsetning notanda', body: <>Á síðunni <b>Uppsetning notenda</b> ræður <b>Tegund samþykktar</b> hvers notanda hvort nýir aðstoðarmenn eru samþykktir sjálfkrafa (sjálfgefið) eða samþykktir fyrst. Að krefjast samþykkis er öruggara þegar fólk getur tengt aðstoðarmenn sem þið hafið ekki valið. Hér geturðu líka stillt reitinn <b>Mánaðarlegur skilaboðakvóti notanda</b>. Sjá <Link to="/foundation/session-approval/">Samþykktu lotu aðstoðarmannsins</Link>.</>},
    ],
  },
  {
    id: 'consent', title: 'Samþykki einu sinni',
    summary: 'Gefðu Bifröst MCP-þjóninum samþykki einu sinni í Microsoft Entra ID, fyrir alla stofnunina.',
    who: ['Entra admin'], whoDetail: 'Global Administrator eða Application Administrator í Microsoft Entra ID, einu sinni fyrir alla stofnunina, eftir skref 2.',
    frames: [
      {title: 'Það sem þú færð úr leiðsögninni', img: s('wizard-5-mcp.png'), alt: 'Skref 5 í leiðsögninni: slóð MCP-þjónsins, samþykktarsíðan og tengiverslanirnar', body: <>Aðstoðarmenn tengjast í gegnum <b>MCP</b>, og Origo rekur Bifröst MCP-þjóninn: þú setur ekkert upp. Skref 5 í uppsetningarleiðsögninni gefur <b>slóð þjónsins</b> (notendurnir þurfa hana), samþykktartengilinn <b>Opna heimildasíðu</b> fyrir fyrirtækjaforritið <i>Origo Bifrost</i>, og tengla á tenginguna í verslunum aðstoðarmannanna. Ef skref 5 sýnir enga slóð eða tengil, hafðu samband við samstarfsaðila þinn í Business Central.</>},
      {title: 'Hvað samþykkið veitir', body: <>Samþykki kerfisstjóra fyrir allt umhverfið fyrir eitt fyrirtækjaforrit, <i>Origo Bifrost</i>. Það leyfir MCP-þjóninum að skrá notendurna ykkar inn og kalla á Business Central fyrir hönd hvers notanda; það hefur engan eigin aðgang og veitir engum aðgang eitt og sér. Entra sýnir nákvæmar heimildir áður en þú samþykkir; sjá <a href="https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent">Grant tenant-wide admin consent</a> hjá Microsoft. Þjónninn sendir beiðnir og svör áfram: <Link to="/licensing/privacy/">Persónuvernd</Link>.</>},
      {title: 'Gefðu samþykkið', body: <>Entra-kerfisstjórinn opnar samþykktartengilinn einu sinni, fer yfir heimildirnar og samþykkir. Upp frá því getur MCP-þjónninn skráð notendurna ykkar inn.</>},
      {title: 'Athugaðu að það virkaði', body: <>Í <a href="https://entra.microsoft.com">Microsoft Entra admin center</a> sýnir <b>Enterprise applications</b> <i>Origo Bifrost</i>. Notandi sem tengir aðstoðarmann og spyr <i>„Hver er ég í Business Central?“</i> sér fyrirtækin sín; ef engin birtast vantar samþykkið.</>},
      {title: 'Finndu það aftur, eða dragðu það til baka', img: g('menu-connectors.png'), alt: 'Flokkurinn Tengingar', body: <>Opnaðu leiðsögnina aftur úr <b>Leyfi › Uppsetningarleiðsögn</b> og farðu í skref 5 (lokaðu með <b>X</b>); <b>Tengingar</b>-hópurinn opnar tenginguna í hverri verslun. Til að draga til baka: í <b>Enterprise applications</b> opnarðu <i>Origo Bifrost</i>, svo <b>Properties</b>, og setur <b>Enabled for users to sign-in?</b> á <b>No</b>, eða velur <b>Delete</b>. Samþættingar sem kalla á Bifröst með eigin Entra-forriti verða ekki fyrir áhrifum.</>},
    ],
  },
  {
    id: 'data-setup', title: 'Settu upp gögnin',
    summary: 'Veldu hvaða reiti gervigreindarfulltrúar eiga ekki að fá, farðu yfir uppsetningarsíðuna og stilltu hve lengi skrár eru geymdar.',
    who: ['BC admin', 'Data owner'], whoDetail: 'Kerfisstjóri Business Central, með þeim sem á gögnin. Hver stilling tekur mínútu; hvað þarf að vega fyrst er í Fyrir kerfisstjóra.',
    frames: [
      {title: 'Takmarkaðu reiti sem gervigreindarfulltrúar eiga ekki að fá', img: g('field-access-overview.png'), alt: 'Yfirlit reitaaðgangs Bifröst', body: <>Á síðunni <b>Uppsetning Bifröst</b> velurðu <b>Uppsetning › Reitaaðgangur</b>, svo <b>Nýtt fyrir notanda...</b> til að bæta við línum fyrir notanda eða Entra-forrit. <Link to="/documentation/end-customers/data-access/#field-access">Hvers konar línu á að velja</Link>.</>},
      {title: 'Farðu yfir uppsetningarsíðuna', img: g('setup-general.png'), alt: 'Hlutinn Almennt á Uppsetningu Bifröst', body: <>Öllum reitum er lýst í <Link to="/help/foundation/bifrost-setup/">Uppsetning Bifröst</Link>. Ákveddu <b>Breytingaskrárvernd</b> af ásetningi, ásamt <b>Uppsetning › Uppsetning breytingaskrár</b>: <Link to="/documentation/end-customers/data-access/#the-changelog-write-guard">Breytingaskrárvernd</Link>.</>},
      {title: 'Stilltu hve lengi skrár eru geymdar', img: g('retention-policies.png'), alt: 'Varðveislureglur', body: <>Opnaðu <b>Uppsetning › Varðveislureglur</b> og stilltu tímabil fyrir Bifröst-skrárnar, fyrst <b>Bifröst skilaboð</b>. Áður en þú velur: <Link to="/documentation/end-customers/administrators/#logs-and-retention">Skrár og varðveisla</Link>.</>},
    ],
  },
  {
    id: 'first-call', title: 'Athugaðu og bjóddu notendum',
    summary: 'Athugaðu uppsetninguna með einni spurningu, sendu svo notendum þeirra hluta uppsetningarinnar.',
    who: ['BC admin'], whoDetail: 'Kerfisstjóri Business Central.',
    frames: [
      {title: 'Athugaðu uppsetninguna', body: <>Uppsetning Bifröst opnast án uppsetningartilkynningar, og hver sem kallar hefur heimildirnar úr skrefi 2, með aðeins þau bókunarhlið sem hann þarf.</>},
      {title: 'Tengdu þig fyrst', body: <>Farðu í gegnum <b>Hver notandi</b> hér fyrir neðan sem fyrsti notandinn, og spurðu <i>„Hver er ég í Business Central?“</i>. Kallið birtist á síðunni <b>Bifröst skilaboð</b>, með þig sem þann sem kallar. Svo <Link to="/try-it-out/">prófaðu eitthvað raunverulegt</Link>, frá einfaldri spurningu til breytingar sem þú forskoðar fyrst.</>},
      {title: 'Bjóddu notendunum', body: <>Sendu hverjum notanda hvaða aðstoðarmann fyrirtækið notar og <b>slóð MCP-þjónsins</b>; tengilinn á þessa síðu; <b>Tengingartextann</b> úr Uppsetningu Bifröst (<i>Umhverfi</i>-hlutanum) fyrir hvert fyrirtæki sem hann vinnur í, þar sem notendur með aðeins <code>BIFROST API ori</code> geta ekki opnað Uppsetningu Bifröst; og <Link to="/documentation/end-customers/users/">Notaðu Bifröst</Link>.</>},
      {title: 'Byrjaðu smátt', body: <>Bjóddu fáeinum notendum fyrst, aðeins með <code>BIFROST API ori</code>, svo aðstoðarmaðurinn geti svarað og undirbúið en ekki bókað. Skoðaðu <b>Bifröst skilaboð</b> eftir viku, gefðu svo bókunarhlið þeim fáu sem eiga að bóka, og bjóddu hinum. Héðan í frá: <Link to="/documentation/end-customers/administrators/">Fyrir kerfisstjóra</Link>.</>},
    ],
  },
];

/** Skref kerfisstjóra fyrir aðstoðarmann, einu sinni (aðeins þar sem aðstoðarmaðurinn þarf þau). */
export const adminFramesIs: Record<string, Frame[]> = {
  claude: [
    {title: 'Leyfðu sérsniðnar tengingar', body: <>Í Claude Team eða Enterprise gæti eigandi fyrst þurft að leyfa sérsniðnar tengingar (custom connectors), og getur þá bætt Bifröst við einu sinni fyrir alla, eftir notendaskrefunum hér fyrir neðan.</>},
  ],
  m365: [
    {title: 'Sæktu pakka fulltrúans', body: <>Á meðan á prufunni stendur er fulltrúinn <code>.zip</code>-skrá. <a href={AGENT_PACKAGE}>Sæktu pakkann</a> og hafðu hann eins og hann er: ekki afþjappa hann. Stofnunin þín þarf að hafa gefið samþykki (skref 3).</>},
    {title: 'Hladdu honum upp', img: s('copilot-add-agent.png'), alt: 'Add agent í lista yfir alla fulltrúa í Microsoft 365 admin center', body: <>Í Microsoft 365 admin center opnarðu <b>Agents › All agents</b>, velur <b>Add agent</b> og hleður <code>.zip</code>-skránni upp.</>},
    {title: 'Veldu hver fær hann', img: s('copilot-publish-to-users.png'), alt: 'Gefa fulltrúann út til valinna notenda', body: <>Undir <b>Publish</b> velurðu <b>All users</b> eða <b>Specific users/groups</b>, til dæmis fólkið sem er með Business Central-notanda. Undir <b>Install (optional)</b> leyfir <b>None</b> hverjum notanda að bæta honum við; veldu notendur eða hópa til að forsetja hann upp.</>},
    {title: 'Yfirfarðu og ljúktu', body: <>Farðu í gegnum <b>Security policy</b> og <b>Accept permissions</b>, svo <b>Review &amp; finish</b>. Fulltrúinn skráir hvern notanda inn sem hann sjálfan. Það getur tekið smá tíma áður en hann birtist notendum.</>},
  ],
  chatgpt: [
    {title: 'Leyfðu sérsniðnar tengingar', body: <>Hvort notendur geta bætt við fjarlægum MCP-þjóni eða sérsniðinni tengingu fer eftir ChatGPT-áskriftinni og stillingum stofnunarinnar; kerfisstjóri vinnusvæðisins ræður.</>},
  ],
  other: [
    {title: 'Athugaðu hvort kerfisstjóra þarf', body: <>Sumir aðstoðarmenn leyfa notendum að bæta við MCP-þjónum sjálfir, aðrir þurfa kerfisstjóra. Sjá eigin hjálp aðstoðarmannsins.</>},
  ],
};

/** Tenging hvers aðstoðarmanns (skref 2 hjá notanda). */
export const connectFramesIs: Record<string, Frame[]> = {
  claude: [
    {title: 'Bættu tengingunni við', body: <>Í Claude, á vefnum eða í <a href="https://claude.ai/download">Claude Desktop</a>, opnarðu <b>Customize › Connectors</b> (eldri útgáfur: <b>Settings › Connectors</b>), velur <b>+ Add</b>, svo <b>Add custom connector</b>. Gefðu henni nafnið <b>Bifröst Origo</b> og límdu slóð þjónsins inn. Láttu valkostina merkta <i>Detected</i> vera eins og þeir eru: þeir þýða að hver og einn skráir sig inn sem hann sjálfur, án client ID eða leyndarmáls; ef þeir finnast ekki, athugaðu slóðina.</>},
    {title: 'Skráðu þig inn', img: s('claude-connector.png'), alt: 'Tengingalisti Claude, með Bifröst Origo tengda', body: <>Veldu <b>Connect</b> og skráðu þig inn með aðganginum sem hefur aðgang að Business Central. Microsoft sýnir hvað tengingin biður um; veldu <b>Accept</b>. Láttu <i>Consent on behalf of your organization</i> vera nema þú sért kerfisstjórinn. Hún er tengd þegar hún sýnir <b>Disconnect</b>.</>},
    {title: 'Kveiktu á henni í spjalli', img: s('claude-connector-in-chat.png'), alt: 'Kveikt á Bifröst Origo fyrir spjall', body: <>Veldu <b>+</b>, svo <b>Connectors</b>, og gættu þess að kveikt sé á Bifröst Origo.</>},
    {title: 'Samþykktu verkfærin', img: s('claude-allow-tool.png'), alt: 'Claude spyr áður en það notar Bifröst-verkfæri í fyrsta sinn', body: <>Í fyrsta sinn sem Claude vill nota Bifröst-verkfæri spyr það. <b>Allow once</b> leyfir þér að athuga hvert kall; <b>Always allow</b> hættir að spyrja fyrir það verkfæri. Byrjaðu á <b>Allow once</b>.</>},
    approvalNote,
  ],
  m365: [
    {title: 'Viðbót í Copilot Cowork', img: s('copilot-cowork-plugins.png'), alt: 'Plugins í Microsoft 365 Copilot, á Cowork-flipanum, með leitinni', body: <>Í Microsoft 365 Copilot opnarðu <b>Plugins</b>, velur <b>Cowork</b>, leitar að <i>Bifröst</i> og setur upp.</>},
    {title: 'Tengdu viðbótina', img: s('copilot-cowork-connect.png'), alt: 'Bifröst-viðbótin í Copilot Cowork, með Connect undir Connections', body: <>Þegar hún er uppsett sýnir Bifröst <i>Not connected</i> undir <b>Connections</b>: veldu <b>Connect</b>. Hún nær ekki í Business Central fyrr en hún er tengd.</>},
    {title: 'Eða fulltrúinn í Copilot Chat', img: s('copilot-more-agents.png'), alt: 'Agents-valmyndin í Microsoft 365 Copilot, með More agents', body: <>Opnaðu <b>Agents › More agents</b> og bættu <b>Bifröst</b> við (ef hann var forsettur upp er hann þegar þar). Spurðu spurningar eða veldu upphafsspurningu; í fyrsta sinn skráirðu þig inn með vinnuaðganginum. Ef þú getur notað fleiri en eitt fyrirtæki spyr Bifröst hvert. Ef innskráning eða fyrirtækjalistinn bregst, spurðu kerfisstjórann. Engin slóð þjóns er nauðsynleg hér.</>},
    approvalNote,
  ],
  studio: [
    {title: 'Bættu Bifröst við fulltrúann þinn', body: <>Í Copilot Studio bætirðu Bifröst við fulltrúann sem þú smíðar sem MCP-þjóni, með slóð þjónsins, og skráir þig inn með vinnuaðganginum.</>},
    approvalNote,
  ],
  chatgpt: [
    {title: 'Bættu henni við sem fjarlægum MCP-þjóni', body: <>Bifröst-tengingin er ekki enn í verslun OpenAI; <b>OpenAI ChatGPT</b>-aðgerðin á síðunni Uppsetning Bifröst opnar verslunina án hennar. Þangað til, ef vinnusvæðið leyfir það, bætirðu slóð þjónsins við sem fjarlægum MCP-þjóni eða sérsniðinni tengingu, skráir þig inn með vinnuaðganginum, kveikir á henni í spjalli og samþykkir verkfærin.</>},
    approvalNote,
  ],
  other: [
    {title: 'Bættu þjóninum við', body: <>Í stillingum aðstoðarmannsins bætirðu slóð þjónsins við sem fjarlægum MCP-þjóni eða sérsniðinni tengingu; hjálp hans segir hvar. Svo sama mynstur og í Claude: skráðu þig inn með vinnuaðganginum, kveiktu á henni, samþykktu verkfærin. Breytingar á því hvernig Bifröst vinnur með aðstoðarmönnum: <Link to="/mcp/release-notes/">Útgáfuskýringar MCP</Link>.</>},
    approvalNote,
  ],
};

export const pickFramesIs = (name: string, usesUrl: boolean): Frame[] => [
  {title: 'Það sem þú þarft fyrst', body: <>Aðgang að {name}, og á vinnusvæði fyrirtækis, heimild til að bæta við tengingu; sum fyrirtæki leyfa aðeins eiganda vinnusvæðisins að bæta við tengingum. Þinn Business Central-notandi, með Bifröst-heimildunum sem kerfisstjórinn gaf þér: aðstoðarmaðurinn vinnur sem þú, innan þeirra marka sem kerfisstjórinn setur.{usesUrl ? ' Og slóð þjónsins, sem þú límir inn þegar þú bætir tengingunni við.' : ''}</>},
  {title: 'Tvennt sem gott er að vita', body: <>Aðstoðarmaðurinn þarf eigið leyfi frá sínum veitanda, eins og í dag. Og það sem hann les úr Business Central fer til þess veitanda, samkvæmt samningi fyrirtækisins við hann: <Link to="/documentation/how-it-works/#where-your-data-goes">Hvert gögnin fara</Link>.</>},
];

export const firstQuestionFramesIs: Frame[] = [
  {title: 'Segðu aðstoðarmanninum hvar hann á að vinna', body: <>Límdu inn <b>Tengingartextann</b> sem kerfisstjórinn sendi þér, svo aðstoðarmaðurinn viti umhverfi og fyrirtæki. Ef þú getur opnað Uppsetningu Bifröst, afritaðu hann úr <i>Umhverfi</i>-hlutanum. Hvert fyrirtæki hefur sinn eigin tengingartexta; til að skipta, límdu hinn inn, eða biddu aðstoðarmanninn að telja upp fyrirtækin þín.</>},
  {title: 'Spurðu hver þú ert', img: s('claude-answer-whoami.png'), alt: 'Svarið við „Hver er ég í Business Central?“ í Claude', body: <>Spurðu <i>„Hver er ég í Business Central?“</i>. Í fyrsta sinn spyr aðstoðarmaðurinn áður en hann notar Bifröst-verkfæri: veldu <b>Allow once</b>. Svarið á að nefna þinn eigin notanda og fyrirtækið sem þú áttir við. Ef þetta er raunumhverfið, farðu varlega með allt sem breytir gögnum.</>},
  {title: 'Ef svarið er ekki rétt', body: <ul style={{margin: 0, paddingLeft: 18}}>
    <li><b>Rangt fyrirtæki:</b> biddu aðstoðarmanninn að skipta um fyrirtæki.</li>
    <li><b>Rangur notandi:</b> stoppaðu, og láttu kerfisstjórann vita.</li>
    <li><b>Engin Business Central-verkfæri:</b> ekki er kveikt á tengingunni í þessu spjalli.</li>
    <li><b>Samþykktartengill:</b> opnaðu hann, eða sendu hann á kerfisstjórann; sjá <Link to="/documentation/end-customers/users/#approving-a-new-assistant">Samþykki nýs aðstoðarmanns</Link>.</li>
    <li><b>Engin umhverfi eða fyrirtæki:</b> samþykki stofnunarinnar vantar.</li>
    <li><b>Köllum hafnað fyrir fyrirtækið:</b> uppsetningarleiðsögninni er ekki lokið þar.</li>
  </ul>},
  {title: 'Hvað næst', body: <><Link to="/documentation/end-customers/users/">Notaðu Bifröst</Link>: hvað þú getur beðið um, hvað það gerir ekki, og hvað gera á þegar það segir nei. Þú ert að vinna í raunverulegum gögnum fyrirtækisins: segðu <i>„sýndu mér fyrst“</i> á undan öllu sem breytir þeim.</>},
];

export const aiIs: Record<string, {name: string; sub: string; who: string; admin?: {title: string; body: string; role: string}}> = {
  claude: {name: 'Claude', sub: 'Vefur eða skjáborð', who: 'Hver notandi bætir tengingunni við. Eigendur Team og Enterprise geta bætt henni við einu sinni fyrir alla.',
    admin: {title: 'Leyfðu sérsniðnar tengingar', body: 'Claude Team eða Enterprise: eigandinn gæti fyrst þurft að leyfa sérsniðnar tengingar, og getur bætt Bifröst við einu sinni fyrir alla.', role: 'Eigandi Claude'}},
  m365: {name: 'Microsoft 365 Copilot', sub: 'Cowork eða Copilot Chat', who: 'Kerfisstjóri gefur Bifröst út einu sinni, svo bætir hver notandi honum við. Engin slóð þjóns er nauðsynleg. Fulltrúinn í Copilot Chat er í prufu: spurðu Origo.',
    admin: {title: 'Gefðu Bifröst út í Microsoft 365', body: 'Microsoft 365-kerfisstjóri sem má sýsla með fulltrúa hleður upp pakka Bifröst-fulltrúans (.zip, ekki afþjappa) undir Agents, All agents, Add agent, velur hver fær hann og fer yfir heimildirnar.', role: 'Microsoft 365-kerfisstjóri'}},
  studio: {name: 'Copilot Studio', sub: 'Þínir eigin fulltrúar', who: 'Sá sem smíðar fulltrúann bætir Bifröst við sem MCP-þjóni.'},
  chatgpt: {name: 'ChatGPT', sub: 'Ekki enn í versluninni', who: 'Hver notandi, ef ChatGPT-vinnusvæðið leyfir fjarlæga MCP-þjóna eða sérsniðnar tengingar.',
    admin: {title: 'Leyfðu sérsniðnar tengingar', body: 'Kerfisstjóri ChatGPT-vinnusvæðisins athugar að fjarlægir MCP-þjónar eða sérsniðnar tengingar séu leyfðar. Það fer eftir áskrift og stillingum.', role: 'ChatGPT-kerfisstjóri'}},
  other: {name: 'Önnur gervigreind', sub: 'Grok og hvaða MCP-biðlari sem er', who: 'Hvaða aðstoðarmaður sem styður fjarlæga MCP-þjóna, til dæmis Grok ef uppsetningin styður það.',
    admin: {title: 'Athugaðu hvort kerfisstjóra þarf', body: 'Sumir aðstoðarmenn leyfa notendum að bæta við MCP-þjónum sjálfir, aðrir þurfa kerfisstjóra. Sjá eigin hjálp aðstoðarmannsins.', role: 'Kerfisstjóri gervigreindarinnar'}},
};

