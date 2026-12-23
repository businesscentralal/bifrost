import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {apps} from '@site/apps';
import registry from '@site/data/apps.json';
import styles from './styles.module.css';
import {useIs, pickFor} from './lang';

/**
 * "One bridge, many apps": Foundation as the bridge, the apps grouped by area of work, each app a
 * link to its own section. The groups are for this picture only; the catalogue on /apps/ keeps its
 * own categories. With `catalogue`, a filterable list of every app follows the picture.
 */
export const appGroups: Array<{name: string; nameIs: string; ids: string[]}> = [
  {name: 'Finance and Iceland', nameIs: 'Fjármál og Ísland', ids: ['iceland', 'iceland-treasury', 'iceland-docex', 'dimensions', 'subscription-billing', 'sustainability']},
  {name: 'Inventory and production', nameIs: 'Birgðir og framleiðsla', ids: ['inventory', 'warehouse', 'manufacturing', 'subcontracting', 'quality-management']},
  {name: 'Sales, service, projects', nameIs: 'Sala, þjónusta, verk', ids: ['shopify', 'service-management', 'projects']},
  {name: 'Automation and AI', nameIs: 'Sjálfvirkni og gervigreind', ids: ['orchestrator', 'language-models']},
  {name: 'Files and data', nameIs: 'Skrár og gögn', ids: ['attachments', 'odbc']},
  {name: 'Support', nameIs: 'Þjónusta', ids: ['csp']},
];

const byName = Object.fromEntries(registry.apps.map((entry) => [entry.name, entry]));
const appInfo = (id: string, is = false) => {
  const app = apps.find((a) => a.id === id);
  const entry = app ? (byName[app.appName] as {summary?: string; summary_is?: string; status?: string} | undefined) : undefined;
  return {
    id,
    title: (is && app?.titleIs) || app?.title || id,
    summary: (is && entry?.summary_is) || entry?.summary || '',
    soon: entry?.status === 'coming-soon',
  };
};

export function BridgeLayers(): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  return (
    <div className={styles.layers}>
      <div className={styles.layer}>
        {t('Your AI assistant', 'Aðstoðarmaðurinn þinn')}
        <small>{t('Claude, ChatGPT, Copilot, Copilot Studio or your own agent', 'Claude, ChatGPT, Copilot, Copilot Studio eða þinn eigin erindreki')}</small>
      </div>
      <div className={styles.arrow} aria-hidden="true">↓</div>
      <Link className={`${styles.layer} ${styles.layerF}`} to="/foundation/">
        {t('Bifröst Foundation', 'Bifröst Grunnur')} <span className={`${styles.tag} ${styles.tagOk}`}>{t('Required', 'Nauðsynlegt')}</span>
        <small>{t('Signs in as you · one catalogue of operations · permissions checked · every call logged', 'Skráir sig inn sem þú · eitt aðgerðasafn · heimildir athugaðar · hvert kall skráð')}</small>
      </Link>
      <div className={styles.arrow} aria-hidden="true">↓</div>
      <div className={`${styles.layer} ${styles.layerA}`}>
        {t('Apps add their own operations', 'Forrit bæta við eigin aðgerðum')}
        <div className={styles.gg}>
          {appGroups.map((group) => (
            <div key={group.name} className={styles.ggItem}>
              <b>{is ? group.nameIs : group.name}</b>
              <span className={styles.an}>
                {group.ids.map((id) => {
                  const info = appInfo(id, is);
                  return (
                    <Link key={id} to={`/${id}/`} className={info.soon ? styles.soon : undefined}>
                      {info.title}
                    </Link>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.arrow} aria-hidden="true">↓</div>
      <div className={styles.layer}>
        Business Central
        <small>{t('Does the work and keeps the audit trail', 'Vinnur verkið og heldur endurskoðunarslóðinni')}</small>
      </div>
    </div>
  );
}

function Catalogue(): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  const all = t('All', 'Allt');
  const core = t('Core', 'Grunnur');
  const [filter, setFilter] = useState(all);
  const names = [all, core, ...appGroups.map((g) => (is ? g.nameIs : g.name))];
  const groupOf = (id: string) => {
    const g = appGroups.find((x) => x.ids.includes(id));
    return g ? (is ? g.nameIs : g.name) : core;
  };
  const shown = apps.filter((a) => filter === all || groupOf(a.id) === filter);
  return (
    <>
      <div className={styles.filters} role="group" aria-label={t('Filter apps by area of work', 'Sía forrit eftir starfssviði')}>
        {names.map((name) => (
          <button key={name} type="button" className={name === filter ? styles.on : undefined}
            aria-pressed={name === filter} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className={styles.cat}>
        {shown.map((a) => {
          const info = appInfo(a.id, is);
          return (
            <Link key={a.id} className={styles.app} to={`/${a.id}/`}>
              <span className={styles.appTop}>
                <b>{info.title}</b>
                {info.soon && <span className={styles.tag}>{t('Coming soon', 'Væntanlegt')}</span>}
                {a.id === 'foundation' && <span className={`${styles.tag} ${styles.tagOk}`}>{t('Required', 'Nauðsynlegt')}</span>}
              </span>
              <span className={styles.appGroup}>{groupOf(a.id)}</span>
              <p>{info.summary}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default function AppsBridge({catalogue = false}: {catalogue?: boolean}): ReactNode {
  const t = pickFor(useIs());
  return (
    <div className={styles.part}>
      <BridgeLayers />
      {catalogue && (
        <>
          <h2 style={{marginTop: '2.5rem'}}>{t('All apps', 'Öll forrit')}</h2>
          <Catalogue />
        </>
      )}
    </div>
  );
}
