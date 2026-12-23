import {useState, type ReactNode} from 'react';
import Layout from '@theme/Layout';
import s from '../components/Site/styles.module.css';
import PageCrumbs from '../components/Site/PageCrumbs';
import {useT} from '../components/Site/lang';

/**
 * Demos: short videos of real runs on demo data. Add a video by giving its entry a `url`; an entry
 * without a url shows as "Coming soon". `lang` is the language spoken or shown in the video.
 */
type Demo = {title: string; titleIs: string; role: 'Finance' | 'Management'; app?: string; lang: 'English' | 'Icelandic'; url?: string; thumb?: string; length?: string};

const demos: Demo[] = [
  {title: 'Month-end close', titleIs: 'Mánaðarlok', role: 'Finance', lang: 'Icelandic', length: '2:27', url: 'https://vimeo.com/1255860736',
    thumb: 'https://i.vimeocdn.com/video/2238339544-c6d995f1087ca8653845c873b0dc0ea6bf2f7a989d3fb79df55ac72373f36adf-d_640x360'},
  {title: 'Stop revenue leaking', titleIs: 'Stöðvaðu tekjuleka', role: 'Management', lang: 'Icelandic', length: '1:39', url: 'https://vimeo.com/1255860739',
    thumb: 'https://i.vimeocdn.com/video/2238339569-e6d40644457d50e8e8e678da908a8e7d454b257dd2eafcb1463e4b4ced3715ad-d_640x360'},
  {title: 'Build the budget', titleIs: 'Gerðu fjárhagsáætlunina', role: 'Finance', lang: 'Icelandic', length: '2:04', url: 'https://vimeo.com/1255860738',
    thumb: 'https://i.vimeocdn.com/video/2238339524-46c9f8d946d2878641a118482614b0f624ca75d626acdeea2730ea5e5e17ce3a-d_640x360'},
];

export default function Demos(): ReactNode {
  const t = useT();
  const roleName = (r: string) => ({All: t('All', 'Allt'), Finance: t('Finance', 'Fjármál'), Management: t('Management', 'Stjórnendur')} as Record<string, string>)[r] ?? r;
  const langName = (l: Demo['lang']) => (l === 'Icelandic' ? t('Icelandic', 'Íslenska') : t('English', 'Enska'));
  const [role, setRole] = useState('All');
  const roles = ['All', ...Array.from(new Set(demos.map((d) => d.role)))];
  const shown = demos.filter((d) => role === 'All' || d.role === role);
  return (
    <Layout title={t('Demos', 'Sýnidæmi')} description={t('Short videos of Bifröst at work on demo data, by role and by app.', 'Stutt myndbönd af Bifröst að störfum á sýnigögnum, eftir hlutverkum og forritum.')}>
      <main className={s.page}>
        <section className={s.band}>
          <div className={s.wrap}>
            <PageCrumbs trail={[{label: t('Demos', 'Sýnidæmi')}]} />
            <h1>{t('See it run', 'Sjáðu hvernig þetta virkar')}</h1>
            <p className={s.lead}>{t('Short videos of real runs on demo data. The first videos are in Icelandic.', 'Stutt myndbönd af raunverulegum keyrslum á sýnigögnum. Fyrstu myndböndin eru á íslensku.')}</p>
            <div className={s.filters} role="group" aria-label={t('Filter by role', 'Sía eftir hlutverki')}>
              {roles.map((r) => <button key={r} type="button" aria-pressed={r === role} className={r === role ? s.on : undefined} onClick={() => setRole(r)}>{roleName(r)}</button>)}
            </div>
            <div className={s.vids}>
              {shown.map((d) => {
                const body = (
                  <>
                    <div className={s.th}>
                      {d.thumb && <img className={s.thumb} src={d.thumb} alt="" loading="lazy" />}
                      <span className={s.lang}>{d.lang === 'Icelandic' ? 'IS' : 'EN'}</span>
                      {d.length && <span className={s.len}>{d.length}</span>}
                      <span className={s.play} />
                    </div>
                    <div className={s.vidB}>
                      <b>{t(d.title, d.titleIs)}</b>
                      <p>{roleName(d.role)}{d.app ? ` · ${d.app}` : ''} · {langName(d.lang)}</p>
                      <span className={`${s.tag} ${d.url ? s.tagOk : ''}`}>{d.url ? t('Watch on Vimeo ↗', 'Horfa á Vimeo ↗') : t('Coming soon', 'Væntanlegt')}</span>
                    </div>
                  </>
                );
                return d.url
                  ? <a key={d.title} className={s.vid} href={d.url} target="_blank" rel="noopener noreferrer">{body}</a>
                  : <div key={d.title} className={s.vid}>{body}</div>;
              })}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
