import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useActiveDocContext, useDocsVersion, useSidebarBreadcrumbs} from '@docusaurus/plugin-content-docs/client';
import {apps} from '@site/apps';
import {useIs, pickFor, type Tr} from '@site/src/components/Site/lang';

/**
 * The path at the top of every docs page (swizzled, redesign 21.12.2026): Home › where the page sits
 * in the menu (Apps › Foundation, Docs › Use Bifröst, Set it up) › the page's own sidebar path.
 */
type Crumb = {label: string; to?: string};

function sectionOf(path: string, t: Tr, is: boolean): Crumb[] {
  const title = (a: (typeof apps)[number]) => (is && a.titleIs) || a.title;
  const [seg, second] = path.split('/').filter(Boolean);
  const app = apps.find((a) => a.id === seg);
  const docs: Crumb = {label: t('Docs', 'Skjölun'), to: '/docs/'};
  const security: Crumb = {label: t('Security', 'Öryggi'), to: '/security/'};
  const appsCrumb: Crumb = {label: t('Apps', 'Forrit'), to: '/apps/'};
  if (app) return [appsCrumb, {label: title(app), to: `/${app.id}/`}];
  switch (seg) {
    case 'help': {
      const helpApp = apps.find((a) => a.id === second);
      return [appsCrumb, ...(helpApp ? [{label: title(helpApp), to: `/${helpApp.id}/`}] : []), {label: t('Help', 'Hjálp')}];
    }
    case 'apps': return [appsCrumb];
    case 'setup': return [{label: t('Set it up', 'Uppsetning'), to: '/setup/'}];
    case 'documentation': {
      const page = path.split('/').filter(Boolean)[2];
      if (page === 'permissions' || page === 'data-access') return [docs, security];
      return second === 'how-it-works' ? [docs, {label: t('Get started', 'Byrjaðu hér')}] : [docs, {label: t('Use Bifröst', 'Notaðu Bifröst')}];
    }
    case 'try-it-out': return [docs, {label: t('Get started', 'Byrjaðu hér')}];
    case 'price': case 'licensing': return second === 'privacy' ? [docs, security] : [docs, {label: t('Buying and terms', 'Kaup og skilmálar')}];
    default: return [docs];
  }
}

export default function DocBreadcrumbs(): ReactNode {
  const base = useBaseUrl('/');
  const {pathname} = useLocation();
  // Generated category indexes have version/sidebar context, but no DocProvider.
  const version = useDocsVersion();
  const {activeDoc} = useActiveDocContext(version.pluginId);
  const metadata = activeDoc ? version.docs[activeDoc.id] : undefined;
  const sidebar = useSidebarBreadcrumbs() ?? [];
  const path = `/${pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '')}`;
  const is = useIs();
  const t = pickFor(is);
  const section = sectionOf(path, t, is);
  const seen = new Set(section.map((c) => c.label));
  const tail: Crumb[] = sidebar
    .filter((item) => !seen.has(item.label))
    .map((item) => ({label: item.label, to: item.href}));
  if (!tail.length && metadata && !seen.has(metadata.title)) tail.push({label: metadata.title});
  const crumbs = [...section, ...tail];
  return (
    <nav className="theme-doc-breadcrumbs" aria-label={t('Breadcrumbs', 'Brauðmolar')} style={{marginBottom: '0.8rem'}}>
      <ul className="breadcrumbs">
        <li className="breadcrumbs__item">
          <Link className="breadcrumbs__link" to="/" aria-label={t('Home', 'Forsíða')}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={{verticalAlign: '-3px'}}><path d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z" fill="currentColor" /></svg>
          </Link>
        </li>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={`${c.label}-${i}`} className={`breadcrumbs__item ${last ? 'breadcrumbs__item--active' : ''}`}>
              {c.to && !last
                ? <Link className="breadcrumbs__link" to={c.to}>{c.label}</Link>
                : <span className="breadcrumbs__link" aria-current={last ? 'page' : undefined}>{c.label}</span>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
