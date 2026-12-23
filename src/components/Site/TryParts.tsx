import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useT} from './lang';
import styles from './users.module.css';

/** Pieces of "Try it out" (docs/try-it-out/index.md), in English and Icelandic: getting a sandbox ready, and the first questions, level by level. */

export function TryPrep(): ReactNode {
  const t = useT();
  return (
    <div className={styles.prep}>
      <b>{t('Get a sandbox ready', 'Gerðu sandkassa tilbúinn')}</b>
      {t(
        <ol>
          <li><b style={{display: 'inline'}}>Create a sandbox</b> with demo data in the Business Central admin center, or use one you already have.</li>
          <li><b style={{display: 'inline'}}>Follow <Link to="/setup/">Set it up</Link> in that sandbox.</b> If your user has SUPER, it already has what Bifröst needs; otherwise give it <code>BIFROST API ori</code>, and <code>BIFROST GL Post ori</code> for posting previews. Restricting fields and setting retention (step 4) can wait while you use demo data; do it before real data.</li>
          <li><b style={{display: 'inline'}}>Point the assistant at the sandbox:</b> paste the <b style={{display: 'inline'}}>Connection Prompt</b> from Bifrost Setup into the chat, and ask <i>"Who am I in Business Central?"</i></li>
        </ol>,
        <ol>
          <li><b style={{display: 'inline'}}>Stofnaðu sandkassa</b> með sýnigögnum í Business Central admin center, eða notaðu einn sem þú átt þegar.</li>
          <li><b style={{display: 'inline'}}>Fylgdu <Link to="/setup/">Uppsetningu</Link> í þeim sandkassa.</b> Ef notandinn þinn hefur SUPER hefur hann þegar það sem Bifröst þarf; annars gefðu honum <code>BIFROST API ori</code>, og <code>BIFROST GL Post ori</code> fyrir forskoðun bókana. Takmörkun reita og varðveisla (skref 4) mega bíða á meðan þú notar sýnigögn; gerðu það áður en raunveruleg gögn koma.</li>
          <li><b style={{display: 'inline'}}>Beindu aðstoðarmanninum að sandkassanum:</b> límdu <b style={{display: 'inline'}}>Biðja um Tengingu</b> úr Uppsetningu Bifröst inn í spjallið, og spurðu <i>„Hver er ég í Business Central?“</i></li>
        </ol>,
      )}
    </div>
  );
}

type Level = {name: string; tag: string; ask: string[]; see: string; img?: string; alt?: string};

export function TryLadder(): ReactNode {
  const t = useT();
  const levels: Level[] = [
    {name: t('Answer', 'Svar'), tag: t('It reads', 'Það les'), ask: [t('Which customers have the highest balance due?', 'Hvaða viðskiptavinir eiga mest gjaldfallið?')], see: t('Figures from live data.', 'Tölur úr lifandi gögnum.')},
    {name: t('Find out', 'Kynntu þér'), tag: t('It explains', 'Það útskýrir'), ask: [t('Which domains can you work in here?', 'Í hvaða lénum geturðu unnið hér?'), t('What can you do with sales quotes?', 'Hvað geturðu gert með sölutilboð?')], see: t('The domains you have, then what you can do in one of them.', 'Lénin sem þú hefur, svo hvað þú getur gert í einu þeirra.'),
      img: '/img/setup/claude-what-can-you-do.png', alt: t('Claude’s answer to "What can you do for me in this Business Central?", grouped by area', 'Svar Claude við „Hvað geturðu gert fyrir mig í þessu Business Central?“, flokkað eftir lénum')},
    {name: t('Act, safely', 'Framkvæmdu, örugglega'), tag: t('It prepares', 'Það undirbýr'), ask: [t('Release the newest open sales order and show me what posting it would do.', 'Gefðu út nýjustu opnu sölupöntunina og sýndu mér hvað bókun hennar myndi gera.')], see: t('A released order, and a posting preview. Nothing posted.', 'Útgefin pöntun, og forskoðun bókunar. Ekkert bókað.'),
      img: '/img/setup/claude-posting-preview.png', alt: t('Claude’s preview of posting a sales order: the entries it would create, and nothing posted', 'Forskoðun Claude á bókun sölupöntunar: færslurnar sem hún myndi stofna, og ekkert bókað')},
    {name: t('Chain', 'Tengdu saman'), tag: t('It combines', 'Það sameinar'), ask: [t('Which sales orders are past their shipment date? Group them by customer, with the amount outstanding.', 'Hvaða sölupantanir eru komnar fram yfir afhendingardag? Flokkaðu þær eftir viðskiptavinum, með útistandandi upphæð.')], see: t('Several operations, one answer.', 'Nokkrar aðgerðir, eitt svar.')},
  ];
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState('');
  const base = useBaseUrl('/');
  const l = levels[i];
  const copy = (q: string) => navigator.clipboard?.writeText(q).then(() => setCopied(q), () => setCopied(''));
  return (
    <div className={styles.ladder}>
      <div className={styles.levels} role="tablist" aria-label={t('Levels', 'Stig')}>
        {levels.map((x, n) => (
          <button key={x.name} type="button" role="tab" aria-selected={n === i} className={n === i ? styles.on : undefined} onClick={() => { setI(n); setCopied(''); }}>
            <small>{t('Level', 'Stig')} {n + 1} · {x.tag}</small><b>{x.name}</b>
          </button>
        ))}
      </div>
      <div className={`${styles.levelBox} ${l.img ? '' : styles.noImg}`} role="tabpanel">
        <div>
          {l.ask.map((q) => (
            <div key={q}>
              <div className={styles.ask}><small>{t('Try asking', 'Prófaðu að spyrja')}</small>{q}</div>
              <button type="button" className={styles.copy} onClick={() => copy(q)}>{copied === q ? t('Copied', 'Afritað') : t('Copy', 'Afrita')}</button>
            </div>
          ))}
          <p className={styles.see}><b>{t('What you should see:', 'Það sem þú ættir að sjá:')}</b> {l.see}</p>
        </div>
        {l.img && <img src={`${base}${l.img.slice(1)}`} alt={l.alt ?? ''} loading="lazy" />}
      </div>
    </div>
  );
}

export function TryLook(): ReactNode {
  const t = useT();
  return (
    <div className={styles.look}>
      <div><b>{t('Bifrost Messages', 'Bifröst skilaboð')}</b><p>{t('Every call the assistant made, with the request and the answer: the quickest way to see how it worked out your question.', 'Hvert kall sem aðstoðarmaðurinn gerði, með beiðninni og svarinu: fljótlegasta leiðin til að sjá hvernig hann leysti spurninguna.')}</p></div>
      <div><b>{t('The record itself', 'Færslan sjálf')}</b><p>{t('Ask for a link and open it in Business Central; see', 'Biddu um tengil og opnaðu hann í Business Central; sjá')} <Link to="/documentation/end-customers/users/#what-a-conversation-looks-like">{t('Check it yourself', 'Athugaðu sjálf(ur)')}</Link>.</p></div>
      <div><b>{t('Where it stops', 'Hvar það stoppar')}</b><p>{t('Some tasks have no operation yet, and the assistant should say so: the edge of what is installed.', 'Sum verk hafa enga aðgerð enn, og aðstoðarmaðurinn á að segja það: mörk þess sem er uppsett.')} <Link to="/documentation/how-it-works/#what-it-covers-and-how-it-grows">{t('What it covers', 'Hvað það nær yfir')}</Link>.</p></div>
      <div><b>{t('When it says no', 'Þegar það segir nei')}</b><p>{t('The answer says why.', 'Svarið segir hvers vegna.')} <Link to="/documentation/end-customers/users/#when-it-says-no">{t('The common answers', 'Algengu svörin')}</Link>.</p></div>
    </div>
  );
}
