import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useT} from './lang';
import styles from './styles.module.css';

/** "What it changes for your team": one tab per role, each with three values and a sample answer. */

type Role = 'mgr' | 'fin' | 'dev';

const icons: Record<Role, ReactNode> = {
  mgr: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  fin: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  dev: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13 5l-2 14" />,
};

function Values({items}: {items: Array<[string, string]>}): ReactNode {
  return (
    <ul className={styles.vals}>
      {items.map(([title, body], i) => (
        <li key={title}>
          <span className={styles.n2}>{i + 1}</span>
          <p><b>{title}</b><span>{body}</span></p>
        </li>
      ))}
    </ul>
  );
}

function Asks({label, items}: {label: string; items: string[]}): ReactNode {
  return (
    <div className={styles.asks}>
      <p>{label}</p>
      {items.map((q) => <span key={q}>{q}</span>)}
    </div>
  );
}

function WinBar({title, badge}: {title: string; badge: string}): ReactNode {
  return (
    <div className={styles.winBar}>
      <i /><i /><i />&nbsp;{title}<em>{badge}</em>
    </div>
  );
}

const cash = [34, 31, 29, 27, 24, 18, 21, 26, 30, 33, 35, 38, 40];
const cashMax = 45;
const alertAt = 20;

export default function RoleTabs(): ReactNode {
  const t = useT();
  const [role, setRole] = useState<Role>('mgr');
  const tabs: Array<{id: Role; name: string; sub: string}> = [
    {id: 'mgr', name: t('Managers', 'Stjórnendur'), sub: t('Answers without waiting', 'Svör án biðar')},
    {id: 'fin', name: t('Finance', 'Fjármál'), sub: t('Less handwork, faster close', 'Minni handavinna, hraðara uppgjör')},
    {id: 'dev', name: t('Developers', 'Forritarar'), sub: t('One connection instead of many', 'Ein tenging í stað margra')},
  ];
  const assistant = t('Your AI assistant', 'Aðstoðarmaðurinn þinn');
  const connected = t('Bifröst connected', 'Bifröst tengt');
  const mio = t('m ISK', 'm.kr.');
  return (
    <>
      <div className={styles.rtabs} role="tablist" aria-label={t('Roles', 'Hlutverk')}>
        {tabs.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={role === x.id}
            className={`${styles.rtab} ${role === x.id ? styles.rtabOn : ''}`} onClick={() => setRole(x.id)}>
            <span className={styles.rtabIc}><svg viewBox="0 0 24 24" aria-hidden="true">{icons[x.id]}</svg></span>
            <b>{x.name}</b>
            <small>{x.sub}</small>
          </button>
        ))}
      </div>
      <div className={styles.rbox} role="tabpanel">
        {role === 'mgr' && (
          <div className={styles.rpanel}>
            <div>
              <h3>{t('Answers in minutes, not at month end.', 'Svör á mínútum, ekki í lok mánaðar.')}</h3>
              <Values items={[
                [t('No waiting for reports', 'Engin bið eftir skýrslum'), t('Ask in plain words and get figures from live data, across all your companies.', 'Spurðu á venjulegu máli og fáðu tölur úr lifandi gögnum, þvert á öll félögin.')],
                [t('The why, not only the what', 'Af hverju, ekki bara hvað'), t('Every variance comes with what moved it: customers, products or costs.', 'Hverju fráviki fylgir það sem olli því: viðskiptavinir, vörur eða kostnaður.')],
                [t('Early warnings', 'Snemmbúnar viðvaranir'), t('Playbooks watch the numbers you care about and tell you first.', 'Keðjur fylgjast með tölunum sem skipta þig máli og láta þig vita fyrst.')],
              ]} />
              <Asks label={t('Try asking', 'Prófaðu að spyrja')} items={[
                t('How did we do last month against budget?', 'Hvernig gekk í síðasta mánuði miðað við áætlun?'),
                t('Which customers are buying less than last year?', 'Hvaða viðskiptavinir kaupa minna en í fyrra?'),
                t('Warn me if any company goes over budget.', 'Láttu mig vita ef eitthvert félag fer fram úr áætlun.'),
              ]} />
            </div>
            <div className={styles.win}>
              <WinBar title={assistant} badge={connected} />
              <div className={styles.winBody}>
                <div className={styles.bub}><small>{t('CEO', 'Forstjóri')}</small>{t('Why is the margin lower in September?', 'Af hverju er framlegðin lægri í september?')}</div>
                <div className={styles.kpis}>
                  <div><b>{t('26.1%', '26,1%')}</b><span>{t('Gross margin', 'Framlegð')}</span><em className={styles.dn}>{t('−2.4 pts vs Aug', '−2,4 prósentustig miðað við ágúst')}</em></div>
                  <div><b>{t('412 m ISK', '412 m.kr.')}</b><span>{t('Net sales', 'Nettósala')}</span><em className={styles.up}>{t('+6.8% vs last year', '+6,8% miðað við fyrra ár')}</em></div>
                  <div><b>3</b><span>{t('Companies', 'Félög')}</span><em style={{color: '#a8b0b6'}}>{t('group total', 'samstæðan í heild')}</em></div>
                </div>
                <div className={styles.vbars}>
                  <p>{t('What moved the margin', 'Hvað hreyfði framlegðina')}</p>
                  {([
                    [t('Discounts to two large customers', 'Afslættir til tveggja stórra viðskiptavina'), t('−1.3 pts', '−1,3 stig'), 100],
                    [t('Higher purchase prices, group B', 'Hærra innkaupsverð, flokkur B'), t('−0.8 pts', '−0,8 stig'), 62],
                    [t('More low-margin service hours', 'Fleiri þjónustutímar með lága framlegð'), t('−0.3 pts', '−0,3 stig'), 23],
                  ] as Array<[string, string, number]>).map(([label, v, w]) => (
                    <div key={label} className={styles.vbar}>
                      <span>{label}</span><em>{v}</em><i><span style={{width: `${w}%`}} /></i>
                    </div>
                  ))}
                </div>
                <div className={styles.winNote}>{t('Sample answer, made-up figures.', 'Sýnisvar, tilbúnar tölur.')}</div>
              </div>
            </div>
          </div>
        )}
        {role === 'fin' && (
          <div className={styles.rpanel}>
            <div>
              <h3>{t('Less handwork, a faster close.', 'Minni handavinna, hraðara uppgjör.')}</h3>
              <Values items={[
                [t('Forecasts and dashboards from a sentence', 'Spár og mælaborð úr einni setningu'), t('A 13-week cash forecast or a margin report, built and kept up to date in plain words.', '13 vikna sjóðstreymisspá eða framlegðarskýrsla, búin til og haldið við á venjulegu máli.')],
                [t('Real work, within set limits', 'Raunveruleg verk, innan settra marka'), t('Post journals, run credit checks and prepare payment batches, with a preview first.', 'Bókaðu færslubækur, keyrðu lánshæfisathuganir og undirbúðu greiðslubunka, með forskoðun fyrst.')],
                [t('Icelandic finance built in', 'Íslensk fjármál innbyggð'), t('Banks, e-invoices, VAT and tax returns and the national registry, through the Iceland apps.', 'Bankar, rafrænir reikningar, VSK- og skattskil og þjóðskrá, í gegnum Íslandsforritin.')],
              ]} />
              <Asks label={t('Try asking', 'Prófaðu að spyrja')} items={[
                t('Make a 13-week cash forecast dashboard.', 'Búðu til mælaborð með 13 vikna sjóðstreymisspá.'),
                t('Prepare a payment batch for Friday.', 'Undirbúðu greiðslubunka fyrir föstudag.'),
                t('Alert me if cash drops below 20 m ISK in the next four weeks.', 'Láttu mig vita ef lausafé fer undir 20 m.kr. næstu fjórar vikur.'),
              ]} />
            </div>
            <div className={styles.win}>
              <WinBar title={assistant} badge={connected} />
              <div className={styles.winBody}>
                <div className={styles.bub}><small>{t('CFO', 'Fjármálastjóri')}</small>{t('Show me cash for the next 13 weeks, all banks.', 'Sýndu mér lausafé næstu 13 vikur, allir bankar.')}</div>
                <div className={styles.cbars}>
                  {cash.map((v, i) => (
                    <i key={i} className={v < alertAt ? styles.low : undefined} style={{height: `${(v / cashMax) * 100}%`}}
                      title={`${t('Week', 'Vika')} ${i + 1}: ${v} ${mio}`} />
                  ))}
                  <div className={styles.cline} style={{bottom: 8 + (alertAt / cashMax) * 130}} />
                  <span className={styles.clt} style={{bottom: 8 + (alertAt / cashMax) * 130}}>20 {mio}</span>
                </div>
                <div className={styles.wk}><span>{t('Week 1', 'Vika 1')}</span><span>{t('Week 7', 'Vika 7')}</span><span>{t('Week 13', 'Vika 13')}</span></div>
                <div className={styles.winNote}>{t('Week 6 dips below the 20 m ISK alert line. Sample forecast, made-up figures.', 'Vika 6 fer undir 20 m.kr. viðvörunarlínuna. Sýnispá, tilbúnar tölur.')}</div>
              </div>
            </div>
          </div>
        )}
        {role === 'dev' && (
          <div className={styles.rpanel}>
            <div>
              <h3>{t('One connection instead of many.', 'Ein tenging í stað margra.')}</h3>
              <Values items={[
                [t('One API for all of Business Central', 'Eitt API fyrir allt Business Central'), t('AI assistants, web shops, banks and your own apps use the same catalogue of operations.', 'Aðstoðarmenn, vefverslanir, bankar og eigin forrit nota sama aðgerðasafnið.')],
                [t("Security you don't have to build", 'Öryggi sem þú þarft ekki að smíða'), t('Each call runs as a real user, with permissions checked, and is logged in Bifrost Messages.', 'Hvert kall keyrir sem raunverulegur notandi, með heimildaathugun, og er skráð í Bifröst skilaboðum.')],
                [t('Extend it with your own app', 'Bættu við með eigin forriti'), t('App makers can add their operations to the catalogue for every Bifröst customer.', 'Forritasmiðir geta bætt eigin aðgerðum í safnið fyrir alla viðskiptavini Bifröst.')],
              ]} />
              <Asks label={t('What you get', 'Það sem þú færð')} items={[
                t('MCP for AI clients', 'MCP fyrir gervigreindarbiðlara'),
                t('Playbooks other systems can start', 'Keðjur sem önnur kerfi geta ræst'),
                t('Documented Icelandic business processes', 'Skjöluð íslensk viðskiptaferli'),
              ]} />
              <p style={{marginTop: 16}}><Link to="/documentation/end-customers/developers/">{t('Developer docs →', 'Skjölun fyrir forritara →')}</Link></p>
            </div>
            <div className={styles.win}>
              <WinBar title={t('Bifrost Messages', 'Bifröst skilaboð')} badge={t('one log', 'ein skrá')} />
              <div className={styles.winBody}>
                <div className={styles.dev}>
                  {[t('AI assistant', 'Aðstoðarmaður'), t('Web shop', 'Vefverslun'), t('Bank', 'Banki'), t('Your own app', 'Eigið forrit')].map((src) => (
                    <div key={src}><span>{src}</span><em>→</em><span className={styles.c}>Bifröst</span></div>
                  ))}
                </div>
                <div className={styles.logl}>
                  <div><b>07:00:02</b> {t('webshop · create sales order · ok', 'vefverslun · stofna sölupöntun · í lagi')}</div>
                  <div><b>07:00:05</b> {t('assistant · credit check · ok', 'aðstoðarmaður · lánshæfisathugun · í lagi')}</div>
                  <div><b>07:00:09</b> {t('bank · import statement · ok', 'banki · lesa inn yfirlit · í lagi')}</div>
                </div>
                <div className={styles.winNote}>{t('Every system, one log. Sample log lines.', 'Öll kerfi, ein skrá. Sýnislínur úr skrá.')}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
