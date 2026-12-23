import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {examples as examplesEn, examplesIs, kinds as kindsEn, kindsIs} from './playbookData';
import {useIs, pickFor} from './lang';
import styles from './styles.module.css';

/**
 * Build a playbook: five steps, with Origo's three examples (exchange rate, bank reconciliation,
 * month-end close). A simulation in the browser with made-up data from a demo company; nothing
 * connects to Business Central.
 */

type Trigger = 'click' | 'schedule' | 'ask';

export default function PlaybookBuilder(): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  const examples = is ? examplesIs : examplesEn;
  const kinds = is ? kindsIs : kindsEn;
  const stepNames = [t('See the steps', 'Sjá skrefin'), t('Set the guardrails', 'Setja varnir'), t('Choose when it runs', 'Velja hvenær hún keyrir'), t('Test and run', 'Prófa og keyra')];
  const tests = [
    t('Check: Bifröst checks the playbook for errors', 'Athugun: Bifröst athugar keðjuna fyrir villum'),
    t('Dry run: it runs without changing anything', 'Prufukeyrsla: hún keyrir án þess að breyta neinu'),
    t('One record: it runs on a single record', 'Ein færsla: hún keyrir á einni færslu'),
  ];
  const users = {queue: t('job queue user', 'notanda verkraðar'), me: t('me', 'mín')};
  const [step, setStep] = useState(0);
  const [id, setId] = useState(examples[0].id);
  const [runAs, setRunAs] = useState<'queue' | 'me'>('queue');
  const [preview, setPreview] = useState(true);
  const [trigger, setTrigger] = useState<Trigger>('schedule');
  const [tested, setTested] = useState(0);
  const [tick, setTick] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ex = examples.find((e) => e.id === id) ?? examples[0];
  const blocks = ex.stages.flatMap((s) => s.blocks);
  const running = tick >= 0;
  const done = running && tick >= blocks.length;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!running || done) return;
    timer.current = setTimeout(() => setTick((n) => n + 1), 600);
  }, [tick, running, done]);

  const pick = (next: string) => { setId(next); setTested(0); setTick(-1); setStep(0); clearTimeout(timer.current); };
  const run = () => { clearTimeout(timer.current); setTick(0); };
  const triggerText = {click: t('Run now, with one click', 'Keyra núna, með einum smelli'), schedule: ex.when, ask: t('When an assistant or another system asks', 'Þegar aðstoðarmaður eða annað kerfi biður um það')}[trigger];
  const logShown = running ? ex.log.slice(0, Math.max(1, Math.round(((Math.min(tick, blocks.length) + 1) / (blocks.length + 1)) * ex.log.length))) : [];

  return (
    <>
      <div className={styles.exPick} role="radiogroup" aria-label={t('Choose an example', 'Veldu dæmi')}>
        {examples.map((e, i) => (
          <button key={e.id} type="button" role="radio" aria-checked={e.id === id} className={e.id === id ? styles.on : undefined} onClick={() => pick(e.id)}>
            <span className={styles.exNum}>{i + 1}</span>
            <b>{e.name}</b>
            <small>{e.level} · {e.when}</small>
          </button>
        ))}
      </div>
      <p className={styles.exIntro}>{ex.intro}</p>
      <div className={styles.stepper}>
        {stepNames.map((n, i) => (
          <button key={n} type="button" className={i === step ? styles.on : i < step ? styles.done : undefined}
            aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)}>
            {i + 1}. {n}
          </button>
        ))}
      </div>
      <div className={styles.ab}>
        <div className={styles.box}>
          {step === 0 && (
            <>
              <h3>{t('The steps it chains', 'Skrefin sem hún tengir')}</h3>
              <p className={styles.small}>{t('Each step is one operation in Business Central, and the answer of one step goes to the next. Each says where to go if it succeeds and where if it fails.', 'Hvert skref er ein aðgerð í Business Central, og svar eins skrefs fer í það næsta. Hvert skref segir hvert á að fara ef það tekst og hvert ef það mistekst.')}</p>
              <div className={styles.opts}>
                {ex.gate && <div className={styles.opt}><b>{ex.gate}</b><small>{kinds.check.name}: {t('if not, the run ends and nothing is done', 'ef ekki lýkur keyrslunni og ekkert er gert')}</small></div>}
                {ex.stages.map((s, si) => (
                  <div key={si} className={styles.opts}>
                    {s.name && <span className={styles.stageLabel}>{s.name}</span>}
                    {s.blocks.map((b, bi) => (
                      <div key={b.title + bi} className={styles.opt}>
                        <b>{b.title}</b><small>{kinds[b.kind].name} · {b.text}{b.posts ? t(' · posts to the ledger', ' · bókar í fjárhag') : ''}</small>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h3>{t('Guardrails', 'Varnir')}</h3>
              <div className={styles.row}>
                <label htmlFor="pbRunAs">{t('Runs as', 'Keyrir sem')}<small>{t('It works within the limits the administrator sets for this user.', 'Hún vinnur innan þeirra marka sem kerfisstjórinn setur þessum notanda.')}</small></label>
                <select id="pbRunAs" value={runAs} onChange={(e) => setRunAs(e.target.value as 'queue' | 'me')}>
                  <option value="queue">{users.queue}</option><option value="me">{users.me}</option>
                </select>
              </div>
              <div className={styles.row}>
                <label htmlFor="pbPreview">{t('Preview before posting', 'Forskoðun fyrir bókun')}<small>{t('Postings are previewed first. Your Business Central approval rules decide what needs a person.', 'Bókanir eru forskoðaðar fyrst. Samþykktarreglur ykkar í Business Central ráða hvað þarf manneskju.')}</small></label>
                <input id="pbPreview" type="checkbox" className={styles.sw} checked={preview} onChange={(e) => setPreview(e.target.checked)} />
              </div>
              <p className={styles.small} style={{marginTop: 12}}>
                {ex.usesModel
                  ? t('This playbook uses a language model. What the model reads goes outside Business Central, to the service that runs the model, so your company must allow it. The exceptions go to a person.', 'Þessi keðja notar mállíkan. Það sem líkanið les fer út fyrir Business Central, til þjónustunnar sem keyrir líkanið, svo fyrirtækið þitt þarf að leyfa það. Frávikin fara til manneskju.')
                  : t('This playbook uses no language model, so it sends nothing outside Business Central.', 'Þessi keðja notar ekkert mállíkan, svo hún sendir ekkert út fyrir Business Central.')}
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <h3>{t('When does it run?', 'Hvenær keyrir hún?')}</h3>
              <div className={styles.opts}>
                {([['click', t('Run now', 'Keyra núna'), t('With one click, when you want.', 'Með einum smelli, þegar þú vilt.')], ['schedule', t('On a schedule', 'Samkvæmt tímaáætlun'), ex.when], ['ask', t('When asked', 'Þegar beðið er um það'), t('By an AI assistant or another system.', 'Af aðstoðarmanni eða öðru kerfi.')]] as Array<[Trigger, string, string]>).map(([tr, name, sub]) => (
                  <button key={tr} type="button" className={`${styles.opt} ${trigger === tr ? styles.on : ''}`} onClick={() => setTrigger(tr)}>
                    <b>{name}</b><small>{sub}</small>
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h3>{t('Test it, then run it', 'Prófaðu, keyrðu svo')}</h3>
              <p className={styles.small}>{t('A playbook is tested before it gets its time.', 'Keðja er prófuð áður en hún fær sinn tíma.')}</p>
              <div className={styles.opts}>
                {tests.map((x, i) => (
                  <div key={x} className={`${styles.opt} ${i < tested ? styles.on : ''}`}><b>{i < tested ? '✓ ' : ''}{x.split(':')[0]}</b><small>{x.split(': ')[1]}</small></div>
                ))}
              </div>
              <div className={styles.acts}>
                {tested < tests.length
                  ? <button type="button" className={styles.btn} onClick={() => setTested(tested + 1)}>{tested === 0 ? t('Start the test', 'Hefja prófun') : t('Next test', 'Næsta prófun')}</button>
                  : <button type="button" className={styles.btn} onClick={run}>{running ? t('Run again', 'Keyra aftur') : t('Run it now', 'Keyra núna')}</button>}
                <Link className={`${styles.btn} ${styles.ghost}`} to="/orchestrator/">{t('Playbooks in the docs', 'Keðjur í skjöluninni')}</Link>
              </div>
            </>
          )}
          <div className={styles.navb}>
            <button type="button" className={`${styles.btn} ${styles.ghost}`} disabled={step === 0} onClick={() => setStep((x) => Math.max(0, x - 1))}>{t('Back', 'Til baka')}</button>
            {step < 3 && <button type="button" className={styles.btn} onClick={() => setStep((x) => Math.min(3, x + 1))}>{t('Next', 'Áfram')}</button>}
          </div>
        </div>
        <aside className={styles.preview} aria-live="polite">
          <h3>{ex.name}</h3>
          <div className={styles.meta}>
            {[triggerText, t(`Runs as ${users[runAs]}`, `Keyrir sem ${runAs === 'me' ? 'ég' : 'notandi verkraðar'}`), preview ? t('Preview before posting', 'Forskoðun fyrir bókun') : t('Posts without preview', 'Bókar án forskoðunar'), ex.usesModel ? t('Uses a language model', 'Notar mállíkan') : t('No language model', 'Ekkert mállíkan')].map((m) => <span key={m}>{m}</span>)}
          </div>
          <div className={styles.pb}>
            {blocks.map((b, i) => {
              const cls = running ? (done || i < tick ? styles.ok : i === tick ? styles.live : '') : '';
              return <div key={b.title + i} className={cls}><span>{b.title}</span><em>{kinds[b.kind].name}</em></div>;
            })}
          </div>
          <div className={styles.log}>
            {!running && (step < 3 ? t('The preview follows your choices.', 'Forskoðunin fylgir vali þínu.') : tested < tests.length ? t('Test it first, then run it.', 'Prófaðu fyrst, keyrðu svo.') : t('Press "Run it now".', 'Ýttu á „Keyra núna“.'))}
            {logShown.map((l) => { const [time, ...rest] = l.split(' '); return <div key={l}><b>{time}</b> {rest.join(' ')}</div>; })}
            {done && <div className={styles.logResult}>{ex.result}</div>}
          </div>
          <p className={styles.winNote}>{t('Sample run from a demo company, with made-up data. Every real run is kept, step by step.', 'Sýniskeyrsla frá sýnifyrirtæki, með tilbúnum gögnum. Hver raunveruleg keyrsla er geymd, skref fyrir skref.')}</p>
        </aside>
      </div>
    </>
  );
}
