import {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {ais} from './AiPicker';
import {adminFrames as adminFramesEn, companySteps as companyStepsEn, connectFrames as connectFramesEn, firstQuestionFrames as firstQuestionFramesEn, pickFrames as pickFramesEn, SERVER, type Frame, type Step} from './setupSteps';
import {adminFramesIs, aiIs, companyStepsIs, connectFramesIs, firstQuestionFramesIs, pickFramesIs} from './setupStepsIs';
import {useIs, pickFor} from './lang';
import styles from './styles.module.css';

/**
 * Set it up as a checklist: choose your AI, filter by role, open a step to click through how it is
 * done (with screenshots), tick it off. Ticks and the chosen AI are kept in this browser only.
 */

const roles = ['All roles', 'BC admin', 'Entra admin', 'Data owner', 'AI admin', 'User'];
/** Role names in Icelandic; the English names stay the keys of the role filter. */
const roleIs: Record<string, string> = {'All roles': 'Öll hlutverk', 'BC admin': 'Kerfisstjóri BC', 'Entra admin': 'Entra-kerfisstjóri', 'Data owner': 'Eigandi gagna', 'AI admin': 'Kerfisstjóri gervigreindar', User: 'Notandi', 'Accepts the terms': 'Samþykkir skilmála'};
const KEY = 'bifrost-setup';

/** All parts of a step on one page, with large screenshots that open full size on click. */
function Walkthrough({frames}: {frames: Frame[]}): ReactNode {
  const t = pickFor(useIs());
  const [zoom, setZoom] = useState<Frame | null>(null);
  const base = useBaseUrl('/');
  const src = (p: string) => `${base}${p.replace(/^\//, '')}`;
  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoom(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);
  return (
    <div className={styles.wt}>
      <ol className={styles.wtList}>
        {frames.map((f) => (
          <li key={f.title}>
            <b>{f.title}</b>
            <div className={styles.wtText}>{f.body}</div>
            {f.img && (
              <button type="button" className={styles.wtShot} onClick={() => setZoom(f)} aria-label={`${t('Enlarge', 'Stækka')}: ${f.alt ?? f.title}`}>
                <img className={styles.wtImg} src={src(f.img)} alt={f.alt ?? ''} loading="lazy" />
                <span className={styles.wtZoom} aria-hidden="true">⤢ {t('Enlarge', 'Stækka')}</span>
              </button>
            )}
          </li>
        ))}
      </ol>
      {zoom?.img && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={zoom.alt ?? zoom.title} onClick={() => setZoom(null)}>
          <img src={src(zoom.img)} alt={zoom.alt ?? ''} />
          <button type="button" className={styles.lbClose} onClick={() => setZoom(null)}>{t('Close', 'Loka')}</button>
        </div>
      )}
    </div>
  );
}

export default function SetupChecklist(): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  const companySteps = is ? companyStepsIs : companyStepsEn;
  const adminFrames = is ? adminFramesIs : adminFramesEn;
  const connectFrames = is ? connectFramesIs : connectFramesEn;
  const pickFrames = is ? pickFramesIs : pickFramesEn;
  const firstQuestionFrames = is ? firstQuestionFramesIs : firstQuestionFramesEn;
  const aiText = (id: string) => (is ? {...ais[id], ...aiIs[id]} : ais[id]);
  const roleName = (r: string) => (is ? roleIs[r] ?? r : r);
  const [ai, setAi] = useState('claude');
  const [role, setRole] = useState('All roles');
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [openId, setOpenId] = useState<string | null>(companySteps[0].id);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
      if (saved.ai && ais[saved.ai]) setAi(saved.ai);
      if (saved.done) setDone(saved.done);
    } catch { /* storage may be off */ }
    // Old step pages send their readers here: /setup/?ai=m365#connect-your-ai opens that step.
    const params = new URLSearchParams(window.location.search);
    const fromAi = params.get('ai');
    if (fromAi && ais[fromAi]) setAi(fromAi);
    const open = () => {
      const h = window.location.hash.slice(1);
      if (!h) return;
      setOpenId(h);
      setTimeout(() => document.getElementById(h)?.scrollIntoView({block: 'start'}), 50);
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  const save = (next: {ai?: string; done?: Record<string, boolean>}) => {
    try { localStorage.setItem(KEY, JSON.stringify({ai: next.ai ?? ai, done: next.done ?? done})); } catch { /* storage may be off */ }
  };

  const a = aiText(ai);
  const aiSteps: Step[] = a.admin ? [{
    id: 'assistant-admin', title: a.admin.title, summary: a.admin.body, who: [a.admin.role], whoDetail: t(`${a.admin.role}, once for your organisation.`, `${a.admin.role}, einu sinni fyrir stofnunina.`), ai: true,
    frames: adminFrames[ai] ?? [{title: a.admin.title, body: a.admin.body}],
  }] : [];
  const userSteps: Step[] = [
    {id: 'pick-your-assistant', title: t('What you need first', 'Það sem þú þarft fyrst'), who: ['User'], whoDetail: t('Each person who will use Bifröst, for example in finance or sales.', 'Hver sá sem mun nota Bifröst, til dæmis í fjármálum eða sölu.'),
      summary: t(`An account with ${a.name}, and a Business Central user with the Bifröst permissions your administrator gave you.`, `Aðgang að ${a.name}, og Business Central-notanda með Bifröst-heimildunum sem kerfisstjórinn gaf þér.`),
      frames: pickFrames(a.name, a.usesUrl)},
    {id: 'connect-your-ai', title: t(`Connect ${a.name}`, `Tengdu ${a.name}`), who: ['User'], whoDetail: t('Each user, signed in as themselves.', 'Hver notandi, innskráður sem hann sjálfur.'),
      summary: a.who, frames: connectFrames[ai]},
    {id: 'first-question', title: t('Ask your first question', 'Spurðu fyrstu spurningarinnar'), who: ['User'], whoDetail: t('Each user, once the assistant is connected.', 'Hver notandi, þegar aðstoðarmaðurinn er tengdur.'),
      summary: t('Tell the assistant which company to work in, ask who you are, and check the answer.', 'Segðu aðstoðarmanninum í hvaða fyrirtæki hann á að vinna, spurðu hver þú ert og athugaðu svarið.'), frames: firstQuestionFrames},
  ];
  const parts = [
    {id: 'part-company', name: t('Your company', 'Fyrirtækið þitt'), note: t('In Business Central, once', 'Í Business Central, einu sinni'), steps: companySteps},
    {id: 'part-ai', name: t(`Your AI: ${a.name}`, `Gervigreindin þín: ${a.name}`), note: a.admin ? t(`Once, by your ${a.name} admin`, `Einu sinni, af kerfisstjóra ${a.name}`) : t('Nothing to do on your tenant', 'Ekkert að gera í ykkar umhverfi'), steps: aiSteps},
    {id: 'part-users', name: t('Each user', 'Hver notandi'), note: t('About ten minutes each', 'Um tíu mínútur hver'), steps: userSteps},
  ];
  const all = parts.flatMap((p) => p.steps);
  // Tell the build's link check which anchors this page has: docs link to /setup/#<step>.
  const {collectAnchor} = useBrokenLinks();
  [...parts, ...all].forEach((x) => collectAnchor(x.id));
  const count = all.filter((x) => done[x.id]).length;
  const matches = (x: Step) => role === 'All roles' || (role === 'AI admin' ? !!x.ai : x.who.includes(role));

  const toggle = (id: string, value: boolean) => {
    const next = {...done, [id]: value};
    setDone(next);
    save({done: next});
    if (value && openId === id) {
      const order = all.map((x) => x.id);
      setOpenId(order.slice(order.indexOf(id) + 1).find((x) => !next[x]) ?? null);
    }
  };
  const choose = (id: string) => { setAi(id); save({ai: id}); };
  const copy = () => navigator.clipboard?.writeText(SERVER).then(() => setCopied(t('Copied', 'Afritað')), () => setCopied(t('Select and copy the address', 'Veldu og afritaðu slóðina')));

  const card = (x: Step, n: number) => {
    const open = openId === x.id;
    return (
      <div key={x.id} id={x.id} className={`${styles.sstep} ${matches(x) ? '' : styles.dim} ${open ? styles.sstepOpenCard : ''} ${done[x.id] ? styles.sstepDone : ''}`}>
        <input type="checkbox" id={`setup-${x.id}`} checked={!!done[x.id]} onChange={(e) => toggle(x.id, e.target.checked)} aria-label={`${t('Done', 'Lokið')}: ${x.title}`} />
        <div>
          <button type="button" className={styles.sstepHead} aria-expanded={open} onClick={() => setOpenId(open ? null : x.id)}>
            <span className={styles.sstepNum}>{n}</span>
            <span className={styles.sstepTitle}>{x.title}</span>
            <svg className={styles.sstepCaret} viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
          </button>
          <p>{x.summary}</p>
          <div className={styles.sstepFoot}>{x.who.map((w) => <span key={w} className={styles.who}>{roleName(w)}</span>)}</div>
          {open && (
            <>
              <p className={styles.small} style={{marginTop: 8}}><b>{t('Who is needed:', 'Hver þarf:')}</b> {x.whoDetail}</p>
              {x.id === 'connect-your-ai' && a.usesUrl && (
                <div className={styles.aiurl} style={{marginTop: 8}}>
                  <span className={styles.small}>{t('Server address', 'Slóð þjónsins')}</span><code>{SERVER}</code>
                  <button type="button" onClick={copy}>{t('Copy', 'Afrita')}</button><span className={styles.small} aria-live="polite">{copied}</span>
                </div>
              )}
              <Walkthrough key={`${x.id}-${ai}`} frames={x.frames} />
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`${styles.part} ${styles.setupGrid}`}>
      <div className={styles.setupMain}>
        <section id="part-company" className={styles.setupPart}>
          <h2 className={styles.setupH}><span>1</span>{t('Your company', 'Fyrirtækið þitt')}</h2>
          <p className={styles.small}>{t('Setting up Bifröst itself, in Business Central: once per environment and company, in a sandbox first. The same whichever AI your people use.', 'Uppsetning Bifröst sjálfs, í Business Central: einu sinni fyrir hvert umhverfi og fyrirtæki, fyrst í sandkassa. Eins hvaða gervigreind sem fólkið þitt notar.')}</p>
          {companySteps.map((x, i) => card(x, i + 1))}
        </section>

        <section id="part-ai" className={styles.setupPart}>
          <h2 className={styles.setupH}><span>2</span>{t('Your AI', 'Gervigreindin þín')}</h2>
          <p className={styles.small}>{t("Which AI will your people use? Some need something done once on your organisation's tenant first; the steps for each user follow your choice too.", 'Hvaða gervigreind mun fólkið þitt nota? Sumar þurfa að eitthvað sé gert einu sinni í umhverfi stofnunarinnar fyrst; skref hvers notanda fylgja líka vali þínu.')}</p>
          <div className={styles.aipick} role="radiogroup" aria-label={t('Your AI', 'Gervigreindin þín')}>
            {Object.keys(ais).map((id) => { const x = aiText(id); return (
              <button key={id} type="button" role="radio" aria-checked={id === ai} className={id === ai ? styles.on : undefined} onClick={() => choose(id)}>
                {x.name}<small>{x.sub}</small>
              </button>
            ); })}
          </div>
          {aiSteps.length
            ? aiSteps.map((x, i) => card(x, i + 1))
            : <p className={styles.noAdmin}>✓ {t(`${a.name} needs nothing on your tenant. Go on to the users.`, `${a.name} þarf ekkert í ykkar umhverfi. Haltu áfram að notendunum.`)}</p>}
        </section>

        <section id="part-users" className={styles.setupPart}>
          <h2 className={styles.setupH}><span>3</span>{t(`Each user, in ${a.name}`, `Hver notandi, í ${a.name}`)}</h2>
          <p className={styles.small}>{t('Once per person, after the steps above. About ten minutes; your administrator sends the address you need.', 'Einu sinni fyrir hvern einstakling, á eftir skrefunum hér að ofan. Um tíu mínútur; kerfisstjórinn sendir slóðina sem þú þarft.')}</p>
          {userSteps.map((x, i) => card(x, i + 1))}
        </section>
      </div>

      <aside className={styles.setupSide}>
        <div className={styles.sideCard}>
          <b>{t('Overview', 'Yfirlit')}</b>
          <ol className={styles.sideParts}>
            {parts.map((p, i) => {
              const d = p.steps.filter((x) => done[x.id]).length;
              return (
                <li key={p.id}>
                  <a href={`#${p.id}`}><span className={d === p.steps.length && p.steps.length ? styles.sideOk : undefined}>{i + 1}</span>{p.name}</a>
                  <small>{p.note}{p.steps.length ? ` · ${d} ${t('of', 'af')} ${p.steps.length}` : ''}</small>
                </li>
              );
            })}
          </ol>
          <div className={styles.sideProg} aria-label={t(`${count} of ${all.length} steps done`, `${count} af ${all.length} skrefum lokið`)}><i style={{width: `${all.length ? (count / all.length) * 100 : 0}%`}} /></div>
          <small className={styles.small}>{t(`${count} of ${all.length} steps done. Ticks stay in this browser.`, `${count} af ${all.length} skrefum lokið. Hökin geymast í þessum vafra.`)}</small>
          <label className={styles.sideRole}>
            <span>{t('Show steps for', 'Sýna skref fyrir')}</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>{roles.map((r) => <option key={r} value={r}>{roleName(r)}</option>)}</select>
          </label>
        </div>
        <div className={styles.sideCard}>
          <b>{t('Before you start', 'Áður en þú byrjar')}</b>
          <ul className={styles.sideList}>
            <li>{t('A supported Business Central:', 'Studd útgáfa af Business Central:')} <Link to="/foundation/#get-it-and-set-it-up">{t('Requirements', 'Kröfur')}</Link></li>
            <li>{t('A sandbox first; then', 'Sandkassi fyrst; svo er í')} <Link to="/try-it-out/">{t('Try it out', 'Prófaðu')}</Link> {t('has the first questions to ask', 'fyrstu spurningarnar')}</li>
            <li>{t('A license for production:', 'Leyfi fyrir raunumhverfi:')} <Link to="/price/">{t('Pricing', 'Verð')}</Link></li>
            <li>{t('No partner needed; a partner can do the Business Central steps', 'Enginn samstarfsaðili nauðsynlegur; samstarfsaðili getur gert Business Central-skrefin')}</li>
            <li>{t('Does your security officer know?', 'Veit öryggisstjórinn af þessu?')}</li>
            <li>{t('Are Business Central permissions right? Bifröst sees what each user sees.', 'Eru heimildir í Business Central réttar? Bifröst sér það sem hver notandi sér.')}</li>
            <li>{t('Who gives the consent in Microsoft Entra?', 'Hver gefur samþykkið í Microsoft Entra?')}</li>
            <li>{t('Which fields must the AI never receive?', 'Hvaða reiti má gervigreindin aldrei fá?')}</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
