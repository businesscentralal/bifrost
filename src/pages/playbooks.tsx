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
    [t('Let it run', 'Láttu hana keyra'), t('With one click, on a schedule, when asked, or when something happens in Business Central. The exceptions go to a person, and every run is logged.', 'Með einum smelli, samkvæmt tímaáætlun, þegar beðið er um það eða þegar eitthvað gerist í Business Central. Frávikin fara til manneskju og hver keyrsla er skráð.')],
  ];
  const examples: Array<{to: string; label: string; about: string}> = [
    {to: '/orchestrator/usage/playbooks-in-daily-use/', label: t('Playbooks in daily use', 'Keðjur í daglegri notkun'), about: t('Six examples, simplest first, and the safety pattern they share.', 'Sex dæmi, það einfaldasta fyrst, og öryggismynstrið sem þau eiga sameiginlegt.')},
    {to: '/orchestrator/usage/reports-by-email/', label: t('Reports by e-mail', 'Skýrslur í tölvupósti'), about: t('A monthly statement to each customer, and yesterday\'s sales to yourself.', 'Mánaðarlegt yfirlit til hvers viðskiptamanns og sala gærdagsins til þín.')},
    {to: '/orchestrator/usage/playbook-events/', label: t('Start a playbook when something happens', 'Ræsa keðju þegar eitthvað gerist'), about: t('A posted document, a changed record or a webhook starts the playbook, and a check can stop a document before it is posted.', 'Bókað skjal, breytt færsla eða vefkrókur ræsir keðjuna, og athugun getur stöðvað skjal áður en það er bókað.')},
    {to: '/orchestrator/usage/transform-data/', label: t('Transform data in a playbook', 'Umbreyta gögnum í keðju'), about: t('Calculate, add up a list, look up values, and work with dates, text and XML between two steps, with examples.', 'Reiknaðu, leggðu saman lista, flettu upp gildum og vinndu með dagsetningar, texta og XML á milli tveggja skrefa, með dæmum.')},
    {to: '/orchestrator/usage/what-a-playbook-needs/', label: t('What a playbook needs to work', 'Það sem keðja þarf til að virka'), about: t('The apps, the permissions and the building blocks.', 'Forritin, heimildirnar og byggingareiningarnar.')},
    {to: '/orchestrator/usage/file-import/', label: t('Import a file', 'Flytja inn skrá'), about: t('A CSV or XML file into Business Central tables: preview, then everything or nothing.', 'CSV- eða XML-skrá inn í töflur Business Central: forskoðun, svo allt eða ekkert.')},
    {to: '/orchestrator/usage/import-documents/', label: t('Import documents', 'Flytja inn skjöl'), about: t('An XML e-document, a PDF or a picture becomes a Business Central document.', 'Rafrænt XML-skjal, PDF-skjal eða mynd verður að skjali í Business Central.')},
    {to: '/orchestrator/usage/reconcile-vendor-statement/', label: t('Reconcile a vendor statement', 'Afstemma yfirlit lánardrottins'), about: t('Compare each line of the statement with the vendor ledger entries. The playbook only reads and reports.', 'Berðu hverja línu yfirlitsins saman við lánardrottnafærslurnar. Keðjan les aðeins og gefur skýrslu.')},
    {to: '/orchestrator/usage/export-data-to-file/', label: t('Export data to a file', 'Flytja gögn út í skrá'), about: t('Write Business Central records to an XML, CSV or JSON file for the next step.', 'Skrifaðu færslur úr Business Central í XML-, CSV- eða JSON-skrá fyrir næsta skref.')},
    {to: '/iceland-treasury/usage/claims/', label: t('Claims', 'Kröfur'), about: t('From open invoices to posted payments.', 'Frá opnum reikningum til bókaðra greiðslna.')},
    {to: '/iceland-treasury/usage/card-charges/', label: t('Card charges', 'Kortaskuldfærslur'), about: t('From open invoices to the posted settlement.', 'Frá opnum reikningum til bókaðs uppgjörs.')},
    {to: '/iceland-treasury/usage/vendor-payments/', label: t('Vendor payments', 'Greiðslur til lánardrottna'), about: t('From the payment journal to the posted bank result.', 'Frá greiðslubók til bókaðrar niðurstöðu bankans.')},
    {to: '/iceland-treasury/usage/overview-dashboard/', label: t('The Treasury overview dashboard', 'Yfirlitsmælaborð Fjárstýringar'), about: t('What is ready to send, waiting for the bank, ready to post and needs attention.', 'Hvað er tilbúið til sendingar, bíður bankans, er tilbúið til bókunar og þarfnast athygli.')},
    {to: '/iceland-docex/usage/send-with-playbook/', label: t('Send e-invoices', 'Senda rafræna reikninga'), about: t('Send what is not sent yet and follow the delivery status.', 'Sendu það sem er ósent og fylgstu með afhendingarstöðunni.')},
    {to: '/language-models/usage/models-in-playbooks/', label: t('Language models in playbooks', 'Mállíkön í keðjum'), about: t('What a step can ask a model, the cost and where the data goes.', 'Hvað skref getur beðið líkan um, kostnaðurinn og hvert gögnin fara.')},
  ];
  return (
    <Layout
      title={t('Playbooks: agents inside Business Central', 'Playbooks (keðjur): fulltrúar inni í Business Central')}
      description={t('A playbook is an agent inside Business Central: a chain of steps that reads, judges, decides, posts and tells you, while you do something else. See how you build one, with three examples.', 'Keðja er fulltrúi inni í Business Central: röð skrefa sem les, metur, ákveður, bókar og lætur þig vita, á meðan þú gerir eitthvað annað. Sjáðu hvernig þú smíðar keðju, með þremur dæmum.')}>
      <main className={s.page}>
        <section className={s.band}>
          <div className={s.wrap}>
            <PageCrumbs trail={[{label: 'Playbooks'}]} />
            <h1>{t('Playbooks: agents inside Business Central', 'Playbooks (keðjur): fulltrúar inni í Business Central')}</h1>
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
                <p>{t('Chains of Bifröst operations that run inside Business Central, as the user they are set to run as. A playbook does what it is told, in the order it is told: if the rule is wrong, the playbook is wrong, only faster. That is why it is tested first, and why the exceptions go to a person.', 'Keðjur af Bifröst-aðgerðum sem keyra inni í Business Central, sem notandinn sem þær eru stilltar á. Keðja gerir það sem henni er sagt, í þeirri röð sem henni er sagt: ef reglan er röng er keðjan röng, bara hraðar. Þess vegna er hún prófuð fyrst og þess vegna fara frávikin til manneskju.')}</p>
                <small>{t('Built with the', 'Smíðaðar með')} <Link to="/orchestrator/">{t('Orchestrator app', 'Orchestrator-forritinu')}</Link>.</small>
              </div>
              <div className={s.pvx} aria-hidden="true">⇄</div>
              <div className={s.pv}>
                <span className={s.tag}>{t('In your AI', 'Í gervigreindinni þinni')}</span>
                <h3>{t('Agents in your AI', 'Fulltrúar í gervigreindinni þinni')}</h3>
                <p>{t('The agents of the AI you choose, such as Claude, Copilot Studio, ChatGPT or Grok, work through Bifröst with the same permissions and the same log, and they can start your playbooks.', 'Fulltrúar gervigreindarinnar sem þú velur, eins og Claude, Copilot Studio, ChatGPT eða Grok, vinna í gegnum Bifröst með sömu heimildum og sömu skrá, og þeir geta ræst keðjurnar þínar.')}</p>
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
        <section className={s.band} id="examples">
          <div className={s.wrap}>
            <h2>{t('Guides and examples with flow charts', 'Leiðbeiningar og dæmi með flæðiritum')}</h2>
            <p className={s.lead}>{t('Each page below has at least one flow chart and an example prompt for your assistant.', 'Á hverri síðu hér að neðan er að minnsta kosti eitt flæðirit og dæmi um fyrirmæli fyrir aðstoðarmanninn þinn.')}</p>
            <div className={s.cat} style={{marginTop: 20}}>
              {examples.map((e) => (
                <Link key={e.to} to={e.to} className={s.app}><span className={s.appTop}><b>{e.label}</b></span><p>{e.about}</p></Link>
              ))}
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}
