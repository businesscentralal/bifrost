import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useT} from './lang';

/** The same path as on docs pages, for the product pages (Playbooks, Demos, Control and safety, Docs). */
export default function PageCrumbs({trail}: {trail: Array<{label: string; to?: string}>}): ReactNode {
  const t = useT();
  return (
    <nav aria-label={t('Breadcrumbs', 'Brauðmolar')} style={{marginBottom: '1rem'}}>
      <ul className="breadcrumbs">
        <li className="breadcrumbs__item">
          <Link className="breadcrumbs__link" to="/" aria-label={t('Home', 'Forsíða')}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={{verticalAlign: '-3px'}}><path d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z" fill="currentColor" /></svg>
          </Link>
        </li>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.label} className={`breadcrumbs__item ${last ? 'breadcrumbs__item--active' : ''}`}>
              {c.to && !last ? <Link className="breadcrumbs__link" to={c.to}>{c.label}</Link> : <span className="breadcrumbs__link" aria-current={last ? 'page' : undefined}>{c.label}</span>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
