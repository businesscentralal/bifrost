import type {ReactNode} from 'react';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './menu.module.css';

/**
 * The language switch in the top right corner (navbar type 'custom-langSwitch'): EN | IS.
 * Each language is its own build (/en-us/ and /is-is/), so the other language is a full link to the
 * same page in the other build. The site root comes from customFields.siteRoot in docusaurus.config.ts.
 */
const LANGS = [
  {dir: 'en-us', short: 'EN', name: 'English', locale: 'en-US'},
  {dir: 'is-is', short: 'IS', name: 'Íslenska', locale: 'is-IS'},
];

export default function LangSwitch({mobile}: {mobile?: boolean}): ReactNode {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {pathname, hash} = useLocation();
  const base = useBaseUrl('/');
  const siteRoot = String(siteConfig.customFields?.siteRoot ?? '/');
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  const current = i18n.currentLocale;
  // On your own computer each language runs on its own port: `npm start` (English, port 3000, no
  // /en-us/ prefix) and `npm run start:is` (Icelandic, port 3001, /is-is/).
  const local = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const href = (dir: string) => (local
    ? (dir === 'is-is' ? `http://localhost:3001/is-is/${rest}${hash}` : `http://localhost:3000/${rest}${hash}`)
    : `${siteRoot}${dir}/${rest}${hash}`);

  if (mobile) {
    const other = LANGS.find((l) => l.locale !== current) ?? LANGS[0];
    return <li className="menu__list-item"><a className="menu__link" target="_self" href={href(other.dir)} lang={other.locale}>{other.name}</a></li>;
  }
  return (
    <div className={styles.lang} role="group" aria-label="Language">
      {LANGS.map((l) => (l.locale === current
        ? <span key={l.dir} className={styles.langOn} aria-current="true" title={l.name}>{l.short}</span>
        : <a key={l.dir} className="dropdown__link" target="_self" href={href(l.dir)} lang={l.locale} hrefLang={l.locale} title={l.name} aria-label={l.name}>{l.short}</a>))}
    </div>
  );
}
