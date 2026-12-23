import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {apps} from '@site/apps';
import registry from '@site/data/apps.json';
import styles from './styles.module.css';
import {useIs, pickFor} from './lang';

/**
 * "Which apps do I need?": pick the main topics of your business and get the apps to start with.
 * Foundation is always first. Names, status and "What you need" come from apps.ts and data/apps.json.
 */

type Topic = {id: string; name: string; nameIs: string; icon: ReactNode; apps: string[]; group: 'market' | 'function' | 'capability'};

const topics: Topic[] = [
  {id: 'iceland', group: 'market', name: 'Iceland', nameIs: 'Ísland', apps: ['iceland', 'iceland-treasury', 'iceland-docex'], icon: <path d="M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />},
  {id: 'stock', group: 'function', name: 'Stock and warehouse', nameIs: 'Birgðir og vöruhús', apps: ['inventory', 'warehouse'], icon: <path d="M3 9l9-5 9 5v10H3zM8 19v-6h8v6" />},
  {id: 'make', group: 'function', name: 'Manufacturing', nameIs: 'Framleiðsla', apps: ['inventory', 'manufacturing', 'quality-management', 'subcontracting'], icon: <path d="M3 20V10l5 3V10l5 3V6h8v14z" />},
  {id: 'sales', group: 'function', name: 'Sales and service', nameIs: 'Sala og þjónusta', apps: ['shopify', 'service-management', 'subscription-billing'], icon: <path d="M4 5h2l2 11h10l2-8H7M9 20h.01M17 20h.01" />},
  {id: 'projects', group: 'capability', name: 'Projects and time', nameIs: 'Verk og tímar', apps: ['projects'], icon: <path d="M4 6h16M4 12h10M4 18h6" />},
  {id: 'auto', group: 'capability', name: 'Automation and AI', nameIs: 'Sjálfvirkni og gervigreind', apps: ['orchestrator', 'language-models'], icon: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />},
  {id: 'files', group: 'capability', name: 'Files and data', nameIs: 'Skrár og gögn', apps: ['attachments', 'odbc'], icon: <path d="M6 3h8l4 4v14H6zM14 3v4h4" />},
  {id: 'finance', group: 'capability', name: 'Finance extras', nameIs: 'Viðbætur í fjármálum', apps: ['dimensions', 'sustainability'], icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />},
];

const groups: Array<{id: Topic['group']; name: [string, string]; hint: [string, string]}> = [
  {id: 'market', name: ['Your market', 'Þinn markaður'], hint: ['Local apps for where you trade', 'Staðbundin forrit fyrir þann markað sem þú starfar á']},
  {id: 'function', name: ['What your business does', 'Hvað fyrirtækið gerir'], hint: ['Pick every one that fits', 'Veldu allt sem á við']},
  {id: 'capability', name: ['What you want on top', 'Hverju þú vilt bæta við'], hint: ['Optional extras, for any business', 'Valfrjálsar viðbætur, fyrir hvaða fyrirtæki sem er']},
];

/** What an app needs from outside, in one short line (the app's page has the full list). */
const shortNeeds: Record<string, [string, string]> = {
  'language-models': ['nothing for Copilot; for another model, its API key', 'ekkert fyrir Copilot; fyrir annað líkan, API-lykil þess'],
  orchestrator: ['optional: a Telegram bot, for notifications', 'valfrjálst: Telegram-þjarkur, fyrir tilkynningar'],
  attachments: ['a file account, such as SharePoint', 'skráaaðgang, eins og SharePoint'],
  iceland: ['an Umsjá license, for the national registry', 'Umsjár-leyfi, fyrir þjóðskrá'],
};

const byName = Object.fromEntries(registry.apps.map((a) => [a.name, a]));
const info = (id: string, is = false) => {
  const app = apps.find((a) => a.id === id);
  const entry = app ? (byName[app.appName] as (typeof registry.apps)[number] | undefined) : undefined;
  return {
    title: (is && app?.titleIs) || app?.title || id,
    summary: (is && (entry as {summary_is?: string} | undefined)?.summary_is) || entry?.summary || '',
    soon: entry?.status === 'coming-soon',
    outside: shortNeeds[id]?.[is ? 1 : 0] ?? (entry?.whatYouNeed ?? [])[0]?.value[is ? 'is' : 'en'] ?? '',
  };
};

export default function AppGuide(): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const ids = ['foundation', ...Array.from(new Set(topics.filter((tp) => picked.includes(tp.id)).flatMap((tp) => tp.apps)))];
  const needs = ids.map((id) => ({id, ...info(id, is)})).filter((a) => a.id !== 'foundation' && a.outside);

  return (
    <div className={`${styles.part} ${styles.guide}`}>
      {groups.map((g, i) => (
        <div key={g.id} className={`${styles.topicRow} ${styles[`topic_${g.id}`]}`}>
          <div className={styles.topicHead} id={`guide-${g.id}`}>
            <span className={styles.topicNum} aria-hidden="true">{i + 1}</span>
            <b>{g.name[is ? 1 : 0]}</b>
            <span>{g.hint[is ? 1 : 0]}</span>
          </div>
          <div className={styles.topics} role="group" aria-labelledby={`guide-${g.id}`}>
            {topics.filter((tp) => tp.group === g.id).map((tp) => (
              <button key={tp.id} type="button" aria-pressed={picked.includes(tp.id)} className={picked.includes(tp.id) ? styles.on : undefined} onClick={() => toggle(tp.id)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{tp.icon}</svg>
                <span>{is ? tp.nameIs : tp.name}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className={styles.guideOut} aria-live="polite">
        <span className={styles.guideLabel}>{picked.length ? t('Start with', 'Byrjaðu á') : t('Pick what you do. Everyone starts with', 'Veldu hvað þú gerir. Allir byrja á')}</span>
        <div className={styles.pickRow}>
          {ids.map((id) => {
            const a = info(id, is);
            return (
              <Link key={id} to={`/${id}/`} className={id === 'foundation' ? styles.pickBase : undefined} title={a.summary}>
                {a.title}{a.soon && <em> {t('soon', 'væntanlegt')}</em>}
              </Link>
            );
          })}
        </div>
        {needs.length > 0 && (
          <p className={styles.guideNeeds}>
            <b>{t('You will need:', 'Þú þarft:')}</b> {needs.map((n) => `${n.title}: ${n.outside}`).join(' · ')}
          </p>
        )}
      </div>
    </div>
  );
}
