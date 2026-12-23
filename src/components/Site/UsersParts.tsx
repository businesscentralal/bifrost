import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useT} from './lang';
import styles from './users.module.css';

/** Pieces of "Using Bifröst" (docs/documentation/users.md), in English and Icelandic. The words are the page's own. */

export function UserStart(): ReactNode {
  const t = useT();
  const cards: Array<[string, ReactNode]> = [
    [t('Where to ask', 'Hvar á að spyrja'), t(<>In the AI assistant your company connected, for example Microsoft Copilot or Claude. Your administrator tells you which one, and how to open it.</>,
      <>Í aðstoðarmanninum sem fyrirtækið þitt tengdi, til dæmis Microsoft Copilot eða Claude. Kerfisstjórinn segir þér hvern, og hvernig þú opnar hann.</>)],
    [t('Connect once', 'Tengdu einu sinni'), t(<>Add Bifröst to your assistant and sign in with your work account: <Link to="/setup/#part-users">For each user</Link>.</>,
      <>Bættu Bifröst við aðstoðarmanninn og skráðu þig inn með vinnuaðganginum: <Link to="/setup/#part-users">Hver notandi</Link>.</>)],
    [t('The first time', 'Í fyrsta sinn'), t(<>Bifröst may give you a link to approve the assistant: open it, or send it to your administrator. The assistant may also ask before it uses a Bifröst tool, as Claude does with <b>Allow once</b>: allow it when you recognise the request.</>,
      <>Bifröst gæti gefið þér tengil til að samþykkja aðstoðarmanninn: opnaðu hann, eða sendu hann á kerfisstjórann. Aðstoðarmaðurinn gæti líka spurt áður en hann notar Bifröst-verkfæri, eins og Claude gerir með <b>Allow once</b>: leyfðu það þegar þú þekkir beiðnina.</>)],
    [t('A first question', 'Fyrsta spurningin'), t(<><i>"Who am I in Business Central?"</i> The answer should be your own user and company. Wrong company: ask it to switch. Wrong user: stop and tell your administrator. More by role: <Link to="/try-it-out/use-cases/">What you can do with Bifröst</Link>.</>,
      <><i>„Hver er ég í Business Central?“</i> Svarið á að vera þinn eigin notandi og fyrirtæki. Rangt fyrirtæki: biddu hann að skipta. Rangur notandi: stoppaðu og láttu kerfisstjórann vita. Meira eftir hlutverkum: <Link to="/try-it-out/use-cases/">Hvað þú getur gert með Bifröst</Link>.</>)],
  ];
  return (
    <div className={styles.cards}>
      {cards.map(([h, b], i) => <div key={h} className={styles.card}><span>{i + 1}</span><b>{h}</b><p>{b}</p></div>)}
    </div>
  );
}

export function ChatExample(): ReactNode {
  const t = useT();
  const chat: Array<['you' | 'ai', string]> = [
    ['you', t('Post the sales order for Adatum from yesterday.', 'Bókaðu sölupöntunina fyrir Adatum frá því í gær.')],
    ['ai', t('I found sales order 1023 for Adatum Corporation, dated 17 September, 3 lines, ISK 412,500. Shall I show you what posting it would do first?', 'Ég fann sölupöntun 1023 fyrir Adatum Corporation, dagsetta 17. september, 3 línur, 412.500 kr. Á ég að sýna þér fyrst hvað bókunin myndi gera?')],
    ['you', t('Yes, show me.', 'Já, sýndu mér.')],
    ['ai', t('Posting would create invoice lines for the 3 items, a customer entry of ISK 412,500 and the matching G/L and VAT entries. Shall I post it?', 'Bókunin myndi stofna reikningslínur fyrir vörurnar 3, viðskiptamannafærslu upp á 412.500 kr. og tilheyrandi fjárhags- og VSK-færslur. Á ég að bóka hana?')],
    ['you', t('Yes.', 'Já.')],
    ['ai', t('Posted. Invoice 103045 was created.', 'Bókað. Reikningur 103045 var stofnaður.')],
  ];
  return (
    <div className={styles.chat} aria-label={t('An example conversation', 'Dæmi um samtal')}>
      {chat.map(([who, text], i) => (
        <div key={i} className={who === 'you' ? styles.you : styles.ai}><small>{who === 'you' ? t('You', 'Þú') : t('Assistant', 'Aðstoðarmaður')}</small>{text}</div>
      ))}
    </div>
  );
}

export function WhenItSaysNo(): ReactNode {
  const t = useT();
  const admin = t('Your administrator', 'Kerfisstjórinn þinn');
  const says: Array<{says: string; means: ReactNode; who: string}> = [
    {says: t('It has no Business Central tools', 'Hann hefur engin Business Central-verkfæri'), means: t(<>The Bifröst connector is not switched on in this chat. Switch it on (in Claude: <b>+</b>, then <b>Connectors</b>) and ask again.</>, <>Ekki er kveikt á Bifröst-tengingunni í þessu spjalli. Kveiktu á henni (í Claude: <b>+</b>, svo <b>Connectors</b>) og spurðu aftur.</>), who: t('You', 'Þú')},
    {says: t('The operation is not available', 'Aðgerðin er ekki í boði'), means: t('The app that provides it is not installed, it is not fully set up, or it needs a permission you do not have.', 'Forritið sem veitir hana er ekki uppsett, það er ekki fullstillt, eða það þarf heimild sem þú hefur ekki.'), who: admin},
    {says: t('It cannot do that yet', 'Hann getur það ekki enn'), means: t(<>There is no operation for that task in the apps you have. It is not a fault: another app may have it, or it can be built; see <Link to="/documentation/how-it-works/#what-it-covers-and-how-it-grows">Missing something?</Link></>, <>Engin aðgerð er til fyrir það verk í forritunum sem þið hafið. Það er ekki villa: annað forrit gæti haft hana, eða það má smíða hana; sjá <Link to="/documentation/how-it-works/#what-it-covers-and-how-it-grows">Vantar eitthvað?</Link></>), who: t('Your administrator or partner', 'Kerfisstjórinn eða samstarfsaðilinn')},
    {says: t('You do not have permission', 'Þú hefur ekki heimild'), means: t('You do not have that permission in Business Central, and the assistant has exactly your rights.', 'Þú hefur ekki þá heimild í Business Central, og aðstoðarmaðurinn hefur nákvæmlega þín réttindi.'), who: admin},
    {says: t('Posting is refused', 'Bókun er hafnað'), means: t('Posting through an assistant needs its own permission, which your administrator gives separately. Showing what posting would do needs it too. Until then, post it yourself in Business Central.', 'Bókun í gegnum aðstoðarmann þarf eigin heimild, sem kerfisstjórinn veitir sérstaklega. Að sýna hvað bókun myndi gera þarf hana líka. Þangað til bókarðu sjálf(ur) í Business Central.'), who: admin},
    {says: t('Part of the answer is missing', 'Hluta svarsins vantar'), means: t('Those fields are restricted for you.', 'Þeir reitir eru takmarkaðir fyrir þig.'), who: t('Your administrator, if you need them', 'Kerfisstjórinn, ef þú þarft þá')},
    {says: t('The tool must be approved first', 'Verkfærið þarf fyrst samþykki'), means: t('Your company requires new assistants to be approved once. Open the link, or send it to your administrator.', 'Fyrirtækið þitt krefst þess að nýir aðstoðarmenn séu samþykktir einu sinni. Opnaðu tengilinn, eða sendu hann á kerfisstjórann.'), who: t('You, or your administrator', 'Þú, eða kerfisstjórinn')},
    {says: t('The allowance is used up', 'Heimildin er uppurin'), means: t('A limit is reached: your own or the company’s monthly limit (it starts again on the 1st of next month), or the messages your company has bought.', 'Mörkum er náð: þínum eigin eða mánaðarmörkum fyrirtækisins (þau byrja aftur 1. næsta mánaðar), eða skilaboðunum sem fyrirtækið hefur keypt.'), who: admin},
    {says: t('Bifröst refuses calls for the company', 'Bifröst hafnar köllum fyrir fyrirtækið'), means: t('The setup wizard has not been finished in this company, or the trial is not active yet.', 'Uppsetningarálfurinn hefur ekki verið kláraður í þessu fyrirtæki, eða prufan er ekki enn virk.'), who: admin},
    {says: t('Something was posted that should not have been', 'Eitthvað var bókað sem átti ekki að bóka'), means: t('The assistant did what it was asked, with your rights. Reverse it in Business Central as you would any posting and tell your administrator; every request and answer is logged, so it can be traced.', 'Aðstoðarmaðurinn gerði það sem hann var beðinn um, með þínum réttindum. Bakfærðu í Business Central eins og hverja aðra bókun og láttu kerfisstjórann vita; hver beiðni og hvert svar er skráð, svo það má rekja.'), who: admin},
  ];
  const [i, setI] = useState(0);
  const x = says[i];
  return (
    <div className={styles.no}>
      <div className={styles.noList} role="tablist" aria-label={t('What the assistant says', 'Hvað aðstoðarmaðurinn segir')}>
        {says.map((s, n) => (
          <button key={s.says} type="button" role="tab" aria-selected={n === i} className={n === i ? styles.on : undefined} onClick={() => setI(n)}>{s.says}</button>
        ))}
      </div>
      <div className={styles.noAnswer} role="tabpanel">
        <small>{t('What it means', 'Hvað það þýðir')}</small>
        <p>{x.means}</p>
        <small>{t('Who to ask', 'Hvern á að spyrja')}</small>
        <p><b>{x.who}</b></p>
      </div>
    </div>
  );
}

export function GoodHabits(): ReactNode {
  const t = useT();
  const habits: Array<[string, string]> = [
    [t('Start with the Connection Prompt', 'Byrjaðu á Biðja um Tengingu'), t('Your administrator gives it to you. Check the company in the first answer.', 'Kerfisstjórinn lætur þig fá það. Athugaðu fyrirtækið í fyrsta svarinu.')],
    [t('Say "show me first"', 'Segðu „sýndu mér fyrst“'), t('Before anything that posts, sends or deletes.', 'Á undan öllu sem bókar, sendir eða eyðir.')],
    [t('Ask for links', 'Biddu um tengla'), t('Open the records when the answer matters.', 'Opnaðu færslurnar þegar svarið skiptir máli.')],
    [t('One task per chat', 'Eitt verk í hverju spjalli'), t('A long chat makes it easier for the assistant to mix things up.', 'Langt spjall auðveldar aðstoðarmanninum að rugla hlutum saman.')],
    [t('Tell your administrator', 'Láttu kerfisstjórann vita'), t('When the assistant does something unexpected. Bifrost Messages shows exactly what happened.', 'Þegar aðstoðarmaðurinn gerir eitthvað óvænt. Bifröst skilaboð sýna nákvæmlega hvað gerðist.')],
  ];
  return <div className={styles.habits}>{habits.map(([h, b]) => <div key={h}><b>{h}</b><span>{b}</span></div>)}</div>;
}
