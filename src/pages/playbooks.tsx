import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import PlaybookBuilder from '../components/Site/PlaybookBuilder';
import s from '../components/Site/styles.module.css';
import PageCrumbs from '../components/Site/PageCrumbs';
import {useT} from '../components/Site/lang';

/** Playbooks: agents inside Business Central. How you do it, the agents in your AI, and the builder with three examples. */

export default function Playbooks(): ReactNode {
  const t = useT();
  const how: Array<[string, string]> = [
    [t('Pick a routine', 'Veldu verk'), t('A task someone does the same way every week or month, like the exchange rate or the bank.', 'Verk sem einhver vinnur eins í hverri viku eða mánuði, eins og gengið eða bankinn.')],
    [t('Chain the steps', 'Tengdu skrefin'), t('Read, check, judge, do and notify, each step feeding the next.', 'Lesa, athuga, meta, gera og láta vita, og hvert skref nærir það næsta.')],
    [t('Test it', 'Prófaðu'), t('Bifröst checks it, runs it without changing anything, then on one record.', 'Bifröst athugar keðjuna, keyrir hana án þess að breyta neinu, svo á einni færslu.')],
    [t('Let it run', 'Láttu hana keyra'), t('With one click, on a schedule, or when asked. The exceptions go to a person, and every run is logged.', 'Með einum smelli, samkvæmt tímaáætlun eða þegar beðið er um það. Frávikin fara til manneskju og hver keyrsla er skráð.')],
  ];
  return (
    <Layout
      title={t('Playbooks: agents inside Business Central', 'Playbooks (keðjur): erindrekar inni í Business Central')}
      description={t('A playbook is an agent inside Business Central: a chain of steps that reads, judges, decides, posts and tells you, while you do something else. See how you build one, with three examples.', 'Keðja er erindreki inni í Business Central: röð skrefa sem les, metur, ákveður, bókar og lætur þig vita, á meðan þú gerir eitthvað annað. Sjáðu hvernig þú smíðar keðju, með þremur dæmum.')}>
      <main className={s.page}>
        <section className={s.band}>
          <div className={s.wrap}>
            <PageCrumbs trail={[{label: 'Playbooks'}]} />
            <h1>{t('Playbooks: agents inside Business Central', 'Playbooks (keðjur): erindrekar inni í Business Central')}</h1>
            <p className={s.lead}>
              {t('A playbook takes care of the recurring work. It reads, judges, decides, posts and tells you, step by step, while you do something else. It runs the same whichever AI your people use, and many playbooks use no AI at all.',
                'Keðja sér um endurtekna vinnu. Hún les, metur, ákveður, bókar og lætur þig vita, skref fyrir skref, á meðan þú gerir eitthvað annað. Hún keyrir eins hvaða gervigreind sem fólkið þitt notar, og margar keðjur nota enga gervigreind.')}
            </p>
            <h2 style={{fontSize: 24, marginTop: 28}}>{t('How you do it', 'Svona gerirðu það')}</h2>
            <div className={s.how}>
              {how.map(([h, b], i) => (
                <div key={h}><span>{i + 1}</span><b>{h}</b><p>{b}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.band} style={{paddingTop: 0}}>
          <div className={s.wrap}>
            <div className={s.pva}>
              <div className={`${s.pv} ${s.pvMain}`}>
                <span className={`${s.tag} ${s.tagOk}`}>{t('In Business Central', 'Í Business Central')}</span>
                <h3>{t('Playbooks', 'Playbooks (keðjur)')}</h3>
                <p>{t('Chains of Bifröst operations that run inside Business Central, with the permissions of the user they run as. A playbook does what it is told, in the order it is told: if the rule is wrong, the playbook is wrong, only faster. That is why it is tested first, and why the exceptions go to a person.', 'Keðjur af Bifröst-aðgerðum sem keyra inni í Business Central, með heimildum notandans sem þær keyra sem. Keðja gerir það sem henni er sagt, í þeirri röð sem henni er sagt: ef reglan er röng er keðjan röng, bara hraðar. Þess vegna er hún prófuð fyrst og þess vegna fara frávikin til manneskju.')}</p>
                <small>{t('Built with the', 'Smíðaðar með')} <Link to="/orchestrator/">{t('Orchestrator app', 'Orchestrator-forritinu')}</Link>.</small>
              </div>
              <div className={s.pvx} aria-hidden="true">⇄</div>
              <div className={s.pv}>
                <span className={s.tag}>{t('In your AI', 'Í gervigreindinni þinni')}</span>
                <h3>{t('Agents in your AI', 'Erindrekar í gervigreindinni þinni')}</h3>
                <p>{t('The agents of the AI you choose, such as Claude, Copilot Studio, ChatGPT or Grok, work through Bifröst with the same permissions and the same log, and they can start your playbooks.', 'Erindrekar gervigreindarinnar sem þú velur, eins og Claude, Copilot Studio, ChatGPT eða Grok, vinna í gegnum Bifröst með sömu heimildum og sömu skrá, og þeir geta ræst keðjurnar þínar.')}</p>
                <small>{t('See', 'Sjá')} <Link to="/setup/">{t('Set it up', 'Uppsetningu')}</Link>.</small>
              </div>
            </div>
          </div>
        </section>
        <section className={`${s.band} ${s.sec}`} id="build">
          <div className={s.wrap}>
            <h2>{t('Build one: three examples', 'Smíðaðu keðju: þrjú dæmi')}</h2>
            <p className={s.lead}>{t('Pick a routine and go through the four steps. A simulation in your browser with made-up data from a demo company; nothing connects to Business Central.', 'Veldu verk og farðu í gegnum skrefin fjögur. Hermun í vafranum þínum með tilbúnum gögnum frá sýnifyrirtæki; ekkert tengist Business Central.')}</p>
            <PlaybookBuilder />
          </div>
        </section>

      </main>
    </Layout>
  );
}
