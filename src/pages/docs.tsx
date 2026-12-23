import {useState, type ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {docsLinks} from '../components/Site/docsLinks';
import {useT} from '../components/Site/lang';
import s from '../components/Site/styles.module.css';
import PageCrumbs from '../components/Site/PageCrumbs';

/** Docs: every part of the documentation in one place, the target of "Docs" in the navbar. */
export default function Docs(): ReactNode {
  const t = useT();
  const {docsTop, docsSecurity, docsGroups} = docsLinks(t);
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const groups = docsGroups
    .map((g) => ({...g, links: g.links.filter((l) => !term || `${g.name} ${l.label} ${l.about}`.toLowerCase().includes(term))}))
    .filter((g) => g.links.length);
  const security = docsSecurity.links.filter((l) => !term || `${docsSecurity.name} ${l.label} ${l.about}`.toLowerCase().includes(term));
  return (
    <Layout title={t('Documentation', 'Skjölun')} description={t('All Bifröst documentation: setting it up, guides for each role, every app, release notes, FAQ, support and licensing.', 'Öll skjölun Bifröst: uppsetning, leiðbeiningar fyrir hvert hlutverk, öll forrit, útgáfuskýringar, spurt og svarað, aðstoð og leyfi.')}>
      <main className={s.page}>
        <section className={s.band}>
          <div className={s.wrap}>
            <PageCrumbs trail={[{label: t('Docs', 'Skjölun')}]} />
            <h1>{t('Documentation', 'Skjölun')}</h1>
            <p className={s.lead}>{t('Guides for each role, every app, release notes, FAQ and support, in one place.', 'Leiðbeiningar fyrir hvert hlutverk, öll forrit, útgáfuskýringar, spurt og svarað og aðstoð, á einum stað.')}</p>
            <div className={s.grid3} style={{marginTop: 20}}>
              {docsTop.map((d) => (
                <Link key={d.to} to={d.to} className={`${s.app} ${s.docTop}`}><span className={s.appTop}><b>{d.label}</b></span><p>{d.about}</p></Link>
              ))}
            </div>
            <label htmlFor="docsFilter" className={s.small} style={{display: 'block', marginTop: 28}}>{t('Filter this page', 'Sía þessa síðu')}</label>
            <input id="docsFilter" type="search" className={s.search} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('For example consent, permissions, release notes', 'Til dæmis samþykki, heimildir, útgáfuskýringar')} />
            <p className={s.small} style={{marginTop: 6}}>{t('To search inside every page, use the search box at the top.', 'Til að leita í öllum síðum skaltu nota leitina efst.')}</p>
          </div>
        </section>
        <section className={`${s.band} ${s.sec}`}>
          <div className={s.wrap}>
            {security.length > 0 && (
              <div id="security" className={s.secBlock}>
                <div className={s.secHead}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>
                  <div><h2>{docsSecurity.name}</h2><p>{t('It acts as each user, within the limits your administrator sets. Everything about sign-in, data, testing and certification is here.', 'Það vinnur sem hver notandi, innan þeirra marka sem kerfisstjórinn setur. Allt um innskráningu, gögn, prófanir og vottun er hér.')}</p>
                    <Link to="/security/" className={s.secOpen}>{t('Security, all on one page', 'Öryggi, allt á einni síðu')} →</Link></div>
                </div>
                <div className={s.cat}>
                  {security.map((l) => <Link key={l.to} to={l.to} className={`${s.app} ${s.secCard}`}><span className={s.appTop}><b>{l.label}</b></span><p>{l.about}</p></Link>)}
                </div>
              </div>
            )}
            {groups.length === 0 && security.length === 0 && <p>{t('Nothing here matches. Try another word, or the search at the top.', 'Ekkert passar hér. Prófaðu annað orð, eða leitina efst.')}</p>}
            {groups.map((g) => (
              <div key={g.name} style={{marginBottom: 32}}>
                <h2 style={{fontSize: 22}}>{g.name}</h2>
                <div className={s.cat}>
                  {g.links.map((l) => l.out
                    ? <a key={l.to} href={l.to} className={s.app}><span className={s.appTop}><b>{l.label} ↗</b></span><p>{l.about}</p></a>
                    : <Link key={l.to} to={l.to} className={s.app}><span className={s.appTop}><b>{l.label}</b></span><p>{l.about}</p></Link>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
