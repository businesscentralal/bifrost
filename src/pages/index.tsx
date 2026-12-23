import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import RoleTabs from '../components/Site/RoleTabs';
import {BridgeLayers} from '../components/Site/AppsBridge';
import {DEMO_URL, MARKETPLACE_URL} from '../components/Site/links';
import {useT} from '../components/Site/lang';
import s from '../components/Site/styles.module.css';

/**
 * Product: the front page (redesign 21.12.2026, from the approved mock-up). What Bifröst is, what
 * sets it apart, what it changes for each role, the apps, control, and where to go next.
 * English and Icelandic side by side: t('English', 'Íslenska').
 */

function Hero(): ReactNode {
  const t = useT();
  const run: Array<[string, boolean]> = [
    [t('Signed in as you, with your Business Central permissions', 'Skráð inn sem þú, með þínum heimildum í Business Central'), false],
    [t('Found 7 open sales orders for today', 'Fann 7 opnar sölupantanir fyrir daginn'), false],
    [t('Credit check: 6 pass, 1 over the limit', 'Lánshæfisathugun: 6 standast, 1 yfir mörkum'), false],
    [t('Released 6 orders', 'Gaf út 6 pantanir'), false],
    [t('Order 101024 held: customer over the credit limit', 'Pöntun 101024 haldið: viðskiptavinur yfir lánamörkum'), true],
  ];
  return (
    <section className={`${s.band} ${s.hero}`}>
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div>
          <h1>{t('Business Central, in the AI assistant you already use.', 'Bifröst brúar kerfi, fjárhagsferla og gervigreind í einu vistkerfi')}</h1>
          <p className={s.lead}>
            {t('Bifröst connects your assistant to Business Central. It answers from live data, does real work and runs playbooks for you, always within your own permissions.',
              'Bifröst tengir aðstoðarmanninn þinn við Business Central. Það svarar út frá lifandi gögnum, vinnur raunveruleg verk og keyrir keðjur fyrir þig, alltaf innan þinna eigin heimilda.')}
          </p>
          <div className={s.acts}>
            <a className={s.btn} href={MARKETPLACE_URL}>{t('Get it on Marketplace', 'Sækja á Marketplace')}</a>
            <a className={`${s.btn} ${s.ghost}`} href={DEMO_URL}>{t('Book a demo', 'Bókaðu kynningu')}</a>
          </div>
          <div className={s.works}>
            <b>{t('Works with', 'Virkar með')}</b>
            {['Claude', 'ChatGPT', 'Microsoft Copilot', 'Copilot Studio', t('Any MCP client', 'Hvaða MCP-biðlara sem er')].map((n) => <span key={n} className={s.chip}>{n}</span>)}
          </div>
        </div>
        <div className={s.run} aria-label={t('An example run', 'Dæmi um keyrslu')}>
          <div className={s.runQ}><small>{t('You ask your assistant', 'Þú biður aðstoðarmanninn')}</small>{t("Release today's open orders, but only for customers within their credit limit.", 'Gefðu út opnar pantanir dagsins, en aðeins fyrir viðskiptavini innan lánamarka.')}</div>
          <ol className={s.runList}>
            {run.map(([text, warn], i) => (
              <li key={text} style={{animationDelay: `${0.3 + i * 0.6}s`}}>
                <i className={warn ? s.warn : undefined}>{warn ? '!' : '✓'}</i><span>{text}</span><em>{t('Foundation', 'Grunnur')}</em>
              </li>
            ))}
          </ol>
          <div className={s.runRes}>
            <div><b>6</b><span>{t('orders released', 'útgefnar pantanir')}</span></div>
            <div><b>1</b><span>{t('held for a person', 'haldið fyrir manneskju')}</span></div>
            <div><b>5</b><span>{t('calls logged', 'köll skráð')}</span></div>
          </div>
          <div className={s.runFoot}>{t('Every call is in Bifrost Messages. Sample run on demo data.', 'Hvert kall er í Bifröst skilaboðum. Sýniskeyrsla á sýnigögnum.')}</div>
        </div>
      </div>
    </section>
  );
}

function MoreThanConnector(): ReactNode {
  const t = useT();
  return (
    <section className={`${s.band} ${s.uniq}`}>
      <div className={s.wrap}>
        <h2>{t('More than an AI connector.', 'Meira en tenging við gervigreind.')}</h2>
        <p className={s.lead}>{t("Four things Bifröst does that a chat in Business Central doesn't.", 'Fjórir hlutir sem Bifröst gerir en spjall í Business Central gerir ekki.')}</p>
        <div className={s.grid2} style={{gap: 20, marginTop: 8}}>
          <div className={s.uq}>
            <div className={s.vis} aria-hidden="true">
              <div className={s.hub}>
                <div className={s.hubSide}><span>{t('AI assistants', 'Aðstoðarmenn')}</span><span>{t('Web shop', 'Vefverslun')}</span><span>{t('Your own apps', 'Eigin forrit')}</span></div>
                <div className={s.hubCore}>Bifröst</div>
                <div className={s.hubSide}><span>{t('Banks', 'Bankar')}</span><span>{t('E-invoicing', 'Rafrænir reikningar')}</span><span>{t('Other systems', 'Önnur kerfi')}</span></div>
              </div>
            </div>
            <h3>{t('One integration layer for every system', 'Eitt samþættingarlag fyrir öll kerfi')}</h3>
            <p>{t('Bifröst is an integration platform, not only a link to AI. Any system can use the same operations in Business Central: one connection, one set of permissions and one log, instead of many separate integrations.', 'Bifröst er samþættingarvettvangur, ekki aðeins tenging við gervigreind. Hvaða kerfi sem er getur notað sömu aðgerðir í Business Central: ein tenging, eitt sett heimilda og ein skrá, í stað margra aðskildra samþættinga.')}</p>
            <div className={s.uqEx}>{t('Your web shop, your bank and your assistant all post through the same operations.', 'Vefverslunin, bankinn og aðstoðarmaðurinn bóka öll í gegnum sömu aðgerðir.')}</div>
          </div>
          <div className={s.uq}>
            <div className={s.vis} aria-hidden="true">
              <div className={s.ent}><span>{t('Company A', 'Félag A')}</span><span>{t('Company B', 'Félag B')}</span><span>{t('Company C', 'Félag C')}</span><span>{t('Company D', 'Félag D')}</span></div>
              <svg className={s.entLines} viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M12 0L50 30M37 0L50 30M63 0L50 30M88 0L50 30" stroke="#86DED5" strokeWidth=".6" fill="none" vectorEffect="non-scaling-stroke" /></svg>
              <div className={s.entSum}>{t('One answer for the whole group', 'Eitt svar fyrir alla samstæðuna')}</div>
            </div>
            <h3>{t('All your companies in one question', 'Öll félögin þín í einni spurningu')}</h3>
            <p>{t('One connection works across every company you have in Business Central, so you get one consolidated answer for the group, without exporting to Excel.', 'Ein tenging virkar þvert á öll félögin þín í Business Central, svo þú færð eitt samstætt svar fyrir samstæðuna, án þess að flytja út í Excel.')}</p>
            <div className={s.uqEx}>{t('"What is cash across all five companies, and which one is dragging it down?"', '„Hver er lausafjárstaðan í öllum fimm félögunum, og hvert þeirra dregur hana niður?“')}</div>
          </div>
          <div className={s.uq}>
            <div className={s.vis} aria-hidden="true">
              <div className={s.rep}>
                <div className={`${s.repOld} ${s.strike}`}><span>{t('Bank add-on', 'Bankalausn')}</span><span>{t('E-invoice add-on', 'Lausn fyrir rafræna reikninga')}</span><span>{t('Registry lookup', 'Uppfletting í þjóðskrá')}</span><span>{t('Tax filing tool', 'Skattskilatól')}</span></div>
                <div style={{fontSize: 20}}>→</div>
                <div className={s.repNew}>{t('Bifröst Iceland apps', 'Íslandsforrit Bifröst')}<br /><span>{t('one vendor, one log', 'einn birgir, ein skrá')}</span></div>
              </div>
            </div>
            <h3>{t("Replaces Iceland's special add-ons", 'Kemur í stað íslensku sérlausnanna')}</h3>
            <p>{t('Banks and collection, e-invoicing, VAT and tax returns, payroll, the national registry and island.is, all in the Bifröst Iceland apps. Fewer add-ons from different vendors, and your assistant can use all of it.', 'Bankar og innheimta, rafrænir reikningar, VSK- og skattskil, laun, þjóðskrá og island.is, allt í Íslandsforritum Bifröst. Færri sérlausnir frá ólíkum birgjum, og aðstoðarmaðurinn getur notað þetta allt.')}</p>
            <div className={s.uqEx}><Link to="/apps/">{t('See the Iceland apps →', 'Sjá Íslandsforritin →')}</Link></div>
          </div>
          <div className={s.uq}>
            <div className={s.vis} aria-hidden="true">
              <div className={s.rep}>
                <div className={s.repOld}><span>{t('Your partner', 'Þinn samstarfsaðili')}</span><span>{t('Their add-ons', 'Viðbætur hans')}</span><span>{t('Your setup', 'Þín uppsetning')}</span></div>
                <div style={{fontSize: 20}}>+</div>
                <div className={s.repNew}>Bifröst<br /><span>{t('added on top', 'bætt ofan á')}</span></div>
              </div>
            </div>
            <h3>{t('Keep your partner', 'Haltu þínum samstarfsaðila')}</h3>
            <p>{t("Bifröst doesn't belong to any one service partner. It works alongside the add-ons you already have, and you can buy it through your own partner. Nothing has to change before you start.", 'Bifröst tilheyrir engum einum þjónustuaðila. Það vinnur með viðbótunum sem þú ert þegar með, og þú getur keypt það í gegnum þinn eigin samstarfsaðila. Engu þarf að breyta áður en þú byrjar.')}</p>
            <div className={s.uqEx}>{t('Already with a partner? Ask them about Bifröst. See', 'Ertu með samstarfsaðila? Spurðu hann um Bifröst. Sjá')} <Link to="/price/">{t('Pricing', 'Verð')}</Link>.</div>
          </div>
        </div>
        <div className={s.nums}>
          <div><b className={s.numWord}>{t('All you need in BC', 'Allt sem þú þarft í BC')}</b><span>{t('the potential to cover your whole Business Central, app by app', 'getan til að ná yfir allt Business Central, forrit fyrir forrit')}</span></div>
          <div><b>{t('1,958', '1.958')}</b><span>{t('of 2,133 Business Central tables readable', 'af 2.133 töflum Business Central læsilegar')}</span></div>
          <div><b>171</b><span>{t('operations that change data in Business Central', 'aðgerðir sem breyta gögnum í Business Central')}</span></div>
          <div><b>602</b><span>{t('operations across the apps', 'aðgerðir þvert á forritin')}</span></div>
        </div>
        <p className={s.small} style={{marginTop: 8}}>{t('Measured in a Bifröst test environment: tables and data-changing operations in October 2026, operations across the apps in December 2026. The count depends on which apps are installed.', 'Mælt í prófunarumhverfi Bifröst: töflur og aðgerðir sem breyta gögnum í október 2026, aðgerðir þvert á forritin í desember 2026. Fjöldinn fer eftir því hvaða forrit eru uppsett.')}</p>
      </div>
    </section>
  );
}

function Does(): ReactNode {
  const t = useT();
  const doesCards: Array<[string, string, string, ReactNode]> = [
    [t('Answers from live data', 'Svarar út frá lifandi gögnum'), t('Ask about customers, cash, stock or projects and get figures straight from Business Central.', 'Spurðu um viðskiptavini, lausafé, birgðir eða verk og fáðu tölur beint úr Business Central.'), t('"Which customers are over 60 days and getting worse?"', '„Hvaða viðskiptavinir eru komnir yfir 60 daga og versnandi?“'), <path key="a" d="M4 5h16v11H8l-4 4z" />],
    [t('Takes real actions', 'Vinnur raunveruleg verk'), t('Release orders, run a credit check or post a journal, with a preview before anything is posted.', 'Gefur út pantanir, keyrir lánshæfisathugun eða bókar færslubók, með forskoðun áður en nokkuð er bókað.'), t('"Release order 101018 if the credit check passes."', '„Gefðu út pöntun 101018 ef lánshæfisathugunin stenst.“'), <path key="b" d="M5 12l4 4 10-10" />],
    [t('Reports from plain words', 'Skýrslur úr venjulegu máli'), t('Dashboards and reports made from a sentence, and changed the same way.', 'Mælaborð og skýrslur búnar til úr einni setningu, og breytt á sama hátt.'), t('"A 13-week cash forecast, by bank."', '„13 vikna sjóðstreymisspá, eftir bönkum.“'), <path key="c" d="M4 19V9M10 19V5M16 19v-7M22 19H2" />],
    [t('Playbooks on a schedule', 'Keðjur á tímaáætlun'), t('Chain operations into a playbook that runs every morning, with no one opening Business Central.', 'Tengdu aðgerðir í keðju sem keyrir á hverjum morgni, án þess að nokkur opni Business Central.'), t('"Every weekday at 07:00, release open orders."', '„Alla virka daga kl. 07:00, gefðu út opnar pantanir.“'), <g key="d"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></g>],
  ];
  return (
    <section className={`${s.band} ${s.does}`}>
      <div className={s.wrap}>
        <h2>{t("It answers, it acts, and it works while you don't.", 'Það svarar, það framkvæmir, og það vinnur á meðan þú gerir það ekki.')}</h2>
        <p className={s.lead}>{t('Bifröst goes past reading data. Your assistant gets the same actions you have in Business Central, and nothing more.', 'Bifröst gerir meira en að lesa gögn. Aðstoðarmaðurinn fær sömu aðgerðir og þú hefur í Business Central, og ekkert meira.')}</p>
        <div className={s.grid4}>
          {doesCards.map(([h, b, ex, icon]) => (
            <div key={h} className={s.box}>
              <div className={s.ico}><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></div>
              <h3>{h}</h3><p>{b}</p><div className={s.doesEx}>{ex}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Teaser(): ReactNode {
  const t = useT();
  const steps = [t('Pick a job', 'Veldu verk'), t('See the steps', 'Sjáðu skrefin'), t('Set the guardrails', 'Settu varnir'), t('Choose when it runs', 'Veldu hvenær hún keyrir'), t('Watch a run', 'Fylgstu með keyrslu')];
  return (
    <section className={`${s.band} ${s.teaser}`}>
      <div className={`${s.wrap} ${s.teaserGrid}`}>
        <div>
          <h2>{t('Build a playbook in five clicks.', 'Smíðaðu keðju í fimm smellum.')}</h2>
          <p className={s.lead}>{t('A playbook is an agent inside Business Central: a chain of operations that runs by itself. Pick a job, see the steps, set the guardrails, choose when it runs, and watch it work. A simulation with made-up data.', 'Keðja (playbook) er erindreki inni í Business Central: röð aðgerða sem keyrir sjálf. Veldu verk, sjáðu skrefin, settu varnir, veldu hvenær hún keyrir og fylgstu með henni vinna. Hermun með tilbúnum gögnum.')}</p>
          <Link className={`${s.btn} ${s.light}`} to="/playbooks/">{t('Try the playbook builder', 'Prófaðu keðjusmiðinn')}</Link>
        </div>
        <div className={s.steps5}>{steps.map((x) => <div key={x}>{x}</div>)}</div>
      </div>
    </section>
  );
}

function Bridge(): ReactNode {
  const t = useT();
  return (
    <section className={s.band}>
      <div className={`${s.wrap} ${s.bridgeGrid}`}>
        <div>
          <h2>{t('One bridge, many apps.', 'Ein brú, mörg forrit.')}</h2>
          <p className={s.lead}>{t('Foundation is the bridge between your assistant and Business Central. Each app teaches it a new area of work, from Icelandic banks to warehouses. Your assistant sees it all as one set of operations, under your permissions and in one log.', 'Grunnurinn (Foundation) er brúin milli aðstoðarmannsins og Business Central. Hvert forrit kennir henni nýtt starfssvið, frá íslenskum bönkum til vöruhúsa. Aðstoðarmaðurinn sér þetta allt sem eitt safn aðgerða, undir þínum heimildum og í einni skrá.')}</p>
          <Link className={`${s.btn} ${s.ghost}`} to="/apps/">{t('See all apps', 'Sjá öll forrit')}</Link>
        </div>
        <BridgeLayers />
      </div>
    </section>
  );
}

function Trust(): ReactNode {
  const t = useT();
  return (
    <section className={s.band}>
      <div className={`${s.wrap} ${s.trustGrid}`}>
        <div>
          <h2>{t('As safe as Business Central itself.', 'Jafn öruggt og Business Central sjálft.')}</h2>
          <p className={s.lead}>{t('Bifröst cannot go around Business Central. It acts as you, and you can see everything it did.', 'Bifröst kemst ekki fram hjá Business Central. Það vinnur sem þú, og þú sérð allt sem það gerði.')}</p>
          <Link className={`${s.btn} ${s.ghost}`} to="/security/">{t('Security', 'Öryggi')}</Link>
        </div>
        <div className={s.trustList}>
          <div><span className={s.trustN}>{t('You', 'Þú')}</span><p><b>{t('It acts as you', 'Það vinnur sem þú')}</b><span>{t("Signs in with your Microsoft account and uses your Business Central permissions. What you can't do, it can't do.", 'Skráir sig inn með Microsoft-aðganginum þínum og notar heimildir þínar í Business Central. Það sem þú getur ekki gert, getur það ekki gert.')}</span></p></div>
          <div><span className={s.trustN}>{t('Log', 'Skrá')}</span><p><b>{t('Everything is logged', 'Allt er skráð')}</b><span>{t('Every call is kept in Bifrost Messages. Postings can be previewed first, and your Business Central approval rules still apply.', 'Hvert kall er geymt í Bifröst skilaboðum. Bókanir má forskoða fyrst, og samþykktarreglur ykkar í Business Central gilda áfram.')}</span></p></div>
          <div><span className={s.trustN}>{t('Data', 'Gögn')}</span><p><b>{t('Your data stays yours', 'Gögnin þín eru áfram þín')}</b><span>{t('Bifröst does not store the data it passes on, your data is not used to train AI, and you choose fields the AI never receives.', 'Bifröst geymir ekki gögnin sem það sendir áfram, gögnin þín eru ekki notuð til að þjálfa gervigreind, og þú velur reiti sem gervigreindin fær aldrei.')}</span></p></div>
        </div>
      </div>
    </section>
  );
}

function Roles(): ReactNode {
  const t = useT();
  return (
    <section className={`${s.band} ${s.roles3}`}>
      <div className={s.wrap}>
        <h2>{t('What it changes for your team', 'Hverju það breytir fyrir teymið þitt')}</h2>
        <p className={s.lead}>{t('The same Bifröst, three kinds of value. Pick your role.', 'Sama Bifröst, þrenns konar ávinningur. Veldu þitt hlutverk.')}</p>
        <RoleTabs />
      </div>
    </section>
  );
}

function Price(): ReactNode {
  const t = useT();
  return (
    <section className={s.band}>
      <div className={s.wrap}>
        <h2>{t('A price that fits your company.', 'Verð sem hentar þínu fyrirtæki.')}</h2>
        <p className={s.lead}>{t('Bifröst is sold through Business Central partners.', 'Bifröst er selt í gegnum samstarfsaðila Business Central.')}</p>
        <div className={s.grid3}>
          <div className={s.box}><b>{t('Your AI assistant', 'Aðstoðarmaðurinn þinn')}</b><p className={s.small}>{t('Stays with your AI vendor, as today.', 'Áfram hjá þínum gervigreindarbirgi, eins og í dag.')}</p></div>
          <div className={`${s.box} ${s.priceMe}`}><b>Bifröst</b><p className={s.small}>{t('From your Business Central partner.', 'Frá þínum samstarfsaðila í Business Central.')}</p></div>
          <div className={s.box}><b>Business Central</b><p className={s.small}>{t('Your license stays the same.', 'Leyfið þitt helst óbreytt.')}</p></div>
        </div>
        <div className={s.acts}>
          <Link className={s.btn} to="/price/">{t('How to buy', 'Hvernig á að kaupa')}</Link>
          <a className={`${s.btn} ${s.ghost}`} href={DEMO_URL}>{t('Book a demo', 'Bókaðu kynningu')}</a>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const t = useT();
  return (
    <Layout
      title={t('Bifröst: Business Central in your AI assistant', 'Bifröst: Business Central í aðstoðarmanninum þínum')}
      description={t('Use Business Central from the AI assistant you already use: Copilot, ChatGPT, Claude or another system. Answers from live data, real work and playbooks, within your permissions. Bifröst by Origo.',
        'Notaðu Business Central úr aðstoðarmanninum sem þú notar nú þegar: Copilot, ChatGPT, Claude eða öðru kerfi. Svör úr lifandi gögnum, raunveruleg verk og keðjur, innan þinna heimilda. Bifröst frá Origo.')}>
      <main className={s.page}>
        <Hero />
        <MoreThanConnector />
        <Does />
        <Teaser />
        <Roles />
        <Bridge />
        <Trust />
        <Price />
      </main>
    </Layout>
  );
}
