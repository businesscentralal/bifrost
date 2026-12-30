import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import s from '../components/Site/styles.module.css';
import x from '../components/Site/security.module.css';
import PageCrumbs from '../components/Site/PageCrumbs';
import {useT} from '../components/Site/lang';

/**
 * Security: one landing page for anyone checking Bifröst for security, in four pillars that don't
 * overlap: who can act (access), what it can reach (data), how you stay in control (oversight) and
 * how it is verified (assurance). For now it repeats content from the pages that own each topic
 * (Control and safety, Permissions, Data access, the FAQ and Privacy) and links to them for the full
 * detail. When one of those pages changes, change this page too.
 */

type Pillar = {id: string; n: string; name: string; principle: string; points: string[]};

/** One control: what it is, and who sets it. */
const Control = ({title, who, children}: {title: string; who: string; children: ReactNode}): ReactNode => (
  <div className={x.control}>
    <h4>{title}</h4>
    <p>{children}</p>
    <span>{who}</span>
  </div>
);

/** The heading of a pillar: number, name and the principle it stands for. */
const PillarHead = ({p, lead}: {p: Pillar; lead: string}): ReactNode => (
  <header className={x.pHead}>
    <p className={x.kicker}><span className={x.kNum}>{p.n}</span>{p.name}</p>
    <h2>{p.principle}</h2>
    <p className={x.pLead}>{lead}</p>
  </header>
);

export default function Security(): ReactNode {
  const t = useT();
  // A static file is not a route: give it the base URL, or it points outside /en-us/ and is not found.
  const certificate = useBaseUrl('/certificates/Origo-ISO-27001-IS-80473.pdf');

  const pillars: Pillar[] = [
    {id: 'access', n: '1', name: t('Access', 'Aðgangur'), principle: t('It acts as the signed-in user, within the limits your administrator sets.', 'Það vinnur sem innskráði notandinn, innan þeirra marka sem kerfisstjórinn setur.'),
      points: [t('Microsoft sign-in, no passwords', 'Microsoft-innskráning, engin lykilorð'), t('Business Central permissions on every call', 'Heimildir Business Central í hverju kalli'), t('Gates for posting and other actions', 'Hlið fyrir bókun og aðrar aðgerðir')]},
    {id: 'data', n: '2', name: t('Data', 'Gögn'), principle: t('Your data stays under your control.', 'Gögnin þín eru undir þinni stjórn.'),
      points: [t('Passed on, not stored by Origo', 'Send áfram, ekki geymd hjá Origo'), t('Fields you hide are never sent', 'Reitir sem þú felur eru aldrei sendir'), t('Secrets and settings always protected', 'Leyndarmál og stillingar alltaf varin')]},
    {id: 'oversight', n: '3', name: t('Oversight', 'Yfirsýn'), principle: t('You see what it does, and can stop it.', 'Þú sérð hvað það gerir, og getur stöðvað það.'),
      points: [t('Preview before posting', 'Forskoðun fyrir bókun'), t('Every call logged in your own system', 'Hvert kall skráð í þínu eigin kerfi'), t('Switched off in one step', 'Slökkt á því í einu skrefi')]},
    {id: 'assurance', n: '4', name: t('Assurance', 'Staðfesting'), principle: t('Independently tested and certified.', 'Prófað og vottað af óháðum aðilum.'),
      points: [t('Penetration tested by Syndis', 'Innbrotsprófað af Syndis'), t('Origo certified to ISO/IEC 27001', 'Origo vottað samkvæmt ISO/IEC 27001'), t('Clear controller and processor roles', 'Skýr hlutverk ábyrgðaraðila og vinnsluaðila')]},
  ];
  const [access, data, oversight, assurance] = pillars;

  // The side panel, like the one on Set it up: the four parts with their principle under each.
  const toc: Array<[string, string, string?]> = [
    ['request', t('How a request is checked', 'Hvernig beiðni er athuguð'), t('Five checks', 'Fimm athuganir')],
    ...pillars.map((p): [string, string, string] => [p.id, p.name, p.principle]),
    ['review', t('Documents and contacts', 'Skjöl og tengiliðir')],
  ];

  const More = ({links}: {links: Array<[string, string]>}): ReactNode => (
    <p className={x.more}>{t('Full detail:', 'Nánar:')} {links.map(([to, label], i) => <span key={to}>{i > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</p>
  );

  return (
    <Layout title={t('Security', 'Öryggi')} description={t('Bifröst security in one place: access, data, oversight and assurance. How every request is checked, permissions and gates, where data goes, the log, penetration testing, ISO/IEC 27001 and privacy.', 'Öryggi Bifröst á einum stað: aðgangur, gögn, yfirsýn og staðfesting. Hvernig hver beiðni er athuguð, heimildir og hlið, hvert gögnin fara, skráin, innbrotsprófun, ISO/IEC 27001 og persónuvernd.')}>
      <main className={s.page}>
        <section className={x.hero}>
          <div className={x.inner}>
            <PageCrumbs trail={[{label: t('Docs', 'Skjölun'), to: '/docs/'}, {label: t('Security', 'Öryggi')}]} />
            <p className={x.heroKicker}>{t('Security at Bifröst', 'Öryggi í Bifröst')}</p>
            <h1>{t('Your AI works in Business Central within the limits your administrator sets.', 'Gervigreindin þín vinnur í Business Central innan þeirra marka sem kerfisstjórinn setur.')}</h1>
            <p className={x.lead}>{t('Bifröst acts as each signed-in user. Your administrator decides what it may do, with permission sets, gates and field access. It passes data on without storing it, and every call is logged in your own Business Central.', 'Bifröst vinnur sem hver innskráður notandi. Kerfisstjórinn ræður hvað það má gera, með heimildasamstæðum, hliðum og reitaaðgangi. Það sendir gögn áfram án þess að geyma þau, og hvert kall er skráð í þínu eigin Business Central.')}</p>
            <div className={x.facts}>
              <div><b>{t('Acts as you', 'Vinnur sem þú')}</b><span>{t('Microsoft sign-in and a permission check, on every call', 'Microsoft-innskráning og heimildaathugun, í hverju kalli')}</span></div>
              <div><b>{t('Not stored', 'Ekki geymt')}</b><span>{t('Passed on, not kept, and not used to train AI models', 'Sent áfram, ekki geymt, og ekki notað til að þjálfa gervigreindarlíkön')}</span></div>
              <div><b>{t('0 open findings', '0 opin atriði')}</b><span>{t('Penetration test by Syndis, retested November 2026', 'Innbrotsprófun Syndis, endurprófað í nóvember 2026')}</span></div>
              <div><b>ISO/IEC 27001</b><span>{t('Origo certified by BSI, certificate IS 80473', 'Origo vottað af BSI, skírteini IS 80473')}</span></div>
            </div>
          </div>
        </section>

        <div className={`${x.inner} ${x.layout}`}>

          <div className={x.body}>
            <section id="overview" className={x.block}>
              <p className={x.kicker}>{t('Overview', 'Yfirlit')}</p>
              <h2>{t('Four parts, each answering one question', 'Fjórir hlutar, hver svarar einni spurningu')}</h2>
              <div className={x.pillars}>
                {pillars.map((p) => (
                  <a key={p.id} href={`#${p.id}`} className={x.pillar}>
                    <span className={x.pNum}>{p.n}</span>
                    <b>{p.name}</b>
                    <em>{p.principle}</em>
                    <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  </a>
                ))}
              </div>
            </section>

            <section id="request" className={x.block}>
              <p className={x.kicker}>{t('How it fits together', 'Hvernig þetta tengist')}</p>
              <h2>{t('Every request passes five checks', 'Hver beiðni fer í gegnum fimm athuganir')}</h2>
              <p className={x.pLead}>{t('Before anything changes in Business Central. Your administrator sets each one, and every step is written to a log in your own system.', 'Áður en nokkuð breytist í Business Central. Kerfisstjórinn þinn stillir hverja þeirra, og hvert skref er skráð í þínu eigin kerfi.')}</p>
              <ol className={x.path}>
                <li><b>{t('Sign-in', 'Innskráning')}</b><span>{t('Microsoft work account. Bifröst never sees the password.', 'Microsoft-vinnuaðgangur. Bifröst sér aldrei lykilorðið.')}</span>{' '}<i>{access.name}</i></li>
                <li><b>{t('Permissions', 'Heimildir')}</b><span>{t('Business Central checks permissions for each operation.', 'Business Central athugar heimildir fyrir hverja aðgerð.')}</span>{' '}<i>{access.name}</i></li>
                <li><b>{t('Gates and fields', 'Hlið og reitir')}</b><span>{t('Posting gates, hidden fields, the ChangeLog Write Guard, quotas.', 'Bókunarhlið, faldir reitir, Breytingaskrárvernd, kvótar.')}</span>{' '}<i>{access.name} · {data.name}</i></li>
                <li><b>{t('Preview', 'Forskoðun')}</b><span>{t('A posting is shown as entries before it is posted.', 'Bókun er sýnd sem færslur áður en hún er bókuð.')}</span>{' '}<i>{oversight.name}</i></li>
                <li><b>{t('Log', 'Skrá')}</b><span>{t('The request and the answer are kept in Bifrost Messages.', 'Beiðnin og svarið eru geymd í Bifröst skilaboðum.')}</span>{' '}<i>{oversight.name}</i></li>
              </ol>
            </section>

            <section id="access" className={x.block}>
              <PillarHead p={access} lead={t('An assistant works as the Business Central user it acts for, and an integration as its Microsoft Entra application. Two layers decide what it may do, and both must allow it.', 'Aðstoðarmaður vinnur sem Business Central-notandinn sem hann starfar fyrir, og samþætting sem Microsoft Entra-forritið sitt. Tvö lög ráða því hvað má, og bæði verða að leyfa það.')} />
              <div className={x.controls}>
                <Control title={t('Business Central permissions', 'Heimildir í Business Central')} who={t('Set by: Business Central admin', 'Stillt af: kerfisstjóra Business Central')}>{t("Business Central checks the permissions available to the user and the app for each operation, within the user's license. What the user's Bifröst setup does not allow, the assistant cannot do.", 'Business Central athugar heimildir notandans og forritsins fyrir hverja aðgerð, innan leyfis notandans. Það sem uppsetning notandans í Bifröst leyfir ekki getur aðstoðarmaðurinn ekki gert.')}</Control>
                <Control title={t('Bifröst permission sets and gates', 'Heimildasamstæður og hlið Bifröst')} who={t('Set by: Business Central admin', 'Stillt af: kerfisstjóra Business Central')}><code>BIFROST API ori</code> {t('lets an identity call Bifröst at all. A gate opens each action Bifröst keeps closed even for a user who could do it in the client, such as posting.', 'leyfir auðkenni að kalla á Bifröst yfirleitt. Hlið opnar hverja aðgerð sem Bifröst heldur lokaðri, jafnvel fyrir notanda sem gæti gert hana í biðlaranum, eins og bókun.')}</Control>
                <Control title={t("Sign-in on the user's behalf", 'Innskráning fyrir hönd notandans')} who={t('Set by: Entra admin, through consent', 'Stillt af: Entra-kerfisstjóra, með samþykki')}>{t("Microsoft Entra ID issues a token for the user, and Bifröst exchanges it for a Business Central token on the user's behalf (on-behalf-of). The user's token is not passed straight through.", 'Microsoft Entra ID gefur út token fyrir notandann og Bifröst skiptir því fyrir Business Central-token fyrir hönd notandans (on-behalf-of). Token notandans er ekki sent beint áfram.')}</Control>
              </div>
              <h3>{t('How a gate works', 'Hvernig hlið virkar')}</h3>
              <p>{t("Each gate is a permission set that gives one thing: permission to change a table that holds no records. Before Bifröst carries out a gated action, it asks Business Central whether the user may change that table. If not, nothing is read, changed or posted, and the answer names the permission set that is missing. A user who may post sales invoices in the client still needs the posting gate to post through Bifröst, and a gate alone does not grant permission to business data or extend the user's license.", 'Hvert hlið er heimildasamstæða sem veitir eitt: heimild til að breyta töflu sem geymir engar færslur. Áður en Bifröst framkvæmir aðgerð á bak við hlið spyr það Business Central hvort notandinn megi breyta þeirri töflu. Ef ekki er ekkert lesið, breytt eða bókað, og svarið nefnir heimildasamstæðuna sem vantar. Notandi sem má bóka sölureikninga í biðlaranum þarf samt bókunarhliðið til að bóka í gegnum Bifröst, og hlið eitt og sér veitir ekki heimild að viðskiptagögnum né víkkar leyfi notandans.')}</p>
              <div className={x.note}><b>{t('Good to know.', 'Gott að vita.')}</b> {t("Bifröst operations run with the app's own permissions within your Business Central license. They can create or change records on the user's behalf even where the user's own permission sets would not allow the same direct edit in Business Central. The permission report in Bifröst shows the user's own permissions; it does not limit what Bifröst operations can do.", 'Aðgerðir Bifröst keyra með eigin heimildum forritsins innan Business Central-leyfisins ykkar. Þær geta stofnað eða breytt færslum fyrir hönd notandans jafnvel þar sem eigin heimildasamstæður notandans myndu ekki leyfa sömu beinu breytingu í Business Central. Heimildaskýrslan í Bifröst sýnir eigin heimildir notandans; hún takmarkar ekki hvað aðgerðir Bifröst geta gert.')}</div>
              <h3>{t('Tokens', 'Token')}</h3>
              <dl className={x.facts2}>
                <dt>{t('Entra tokens', 'Token frá Entra')}</dt><dd>{t('When an assistant signs in through Bifröst, the MCP server acts as an OAuth proxy in front of Microsoft Entra ID. It stores the access and refresh tokens encrypted, does not pass them to the assistant, and never receives the Microsoft password.', 'Þegar aðstoðarmaður skráir sig inn í gegnum Bifröst virkar MCP-þjónninn sem OAuth-milliliður fyrir framan Microsoft Entra ID. Hann geymir access token og refresh token dulkóðuð, sendir þau ekki til aðstoðarmannsins og fær aldrei Microsoft-lykilorðið.')}</dd>
                <dt>{t('Tokens for the assistant', 'Token aðstoðarmannsins')}</dt><dd>{t('Separate tokens issued by the MCP server. They only work against the MCP server, contain no Microsoft credentials, and each refresh token can be used once.', 'Sérstök token sem MCP-þjónninn gefur út. Þau virka aðeins gagnvart MCP-þjóninum, innihalda engin Microsoft-auðkenni og hvert refresh token má nota einu sinni.')}</dd>
                <dt>{t('How long it lasts', 'Hve lengi það varir')}</dt><dd>{t('The connection stays active while Microsoft Entra ID allows the tokens to be renewed.', 'Tengingin helst virk á meðan Microsoft Entra ID leyfir að token séu endurnýjuð.')}</dd>
                <dt>{t("Bifröst's own credential", 'Eigið auðkenni Bifröst')}</dt><dd>{t("Kept in Origo's own Azure tenant and rotated regularly. Bifröst no longer requests or uses Azure Resource Manager permissions.", 'Geymt í eigin Azure-umhverfi Origo og skipt út reglulega. Bifröst biður ekki lengur um né notar heimildir í Azure Resource Manager.')}</dd>
              </dl>
              <More links={[['/documentation/end-customers/permissions/', t('Permission sets and gates', 'Heimildasamstæður og hlið')], ['/faq/#sign-in-and-access', t('Sign-in and access (FAQ)', 'Innskráning og aðgangur (spurt og svarað)')]]} />
            </section>

            <section id="data" className={x.block}>
              <PillarHead p={data} lead={t('Bifröst passes data between Business Central and the assistant you choose. You decide which fields it may read or change, and some data it never touches.', 'Bifröst flytur gögn milli Business Central og aðstoðarmannsins sem þú velur. Þú ræður hvaða reiti það má lesa eða breyta, og sum gögn snertir það aldrei.')} />
              <h3>{t('Where your data goes', 'Hvert gögnin fara')}</h3>
              <div className={x.flowData}>
                <div><b>{t('Your Business Central', 'Þitt Business Central')}</b><span>{t('Where the data is read and written. Requests and answers are kept in Bifrost Messages, under your retention settings.', 'Þar sem gögnin eru lesin og skrifuð. Beiðnir og svör eru geymd í Bifröst skilaboðum, samkvæmt varðveislustillingum ykkar.')}</span></div>
                <div><b>{t("Origo's Bifröst service", 'Bifröst-þjónusta Origo')}</b><span>{t('Passes requests and answers through without keeping their contents. Not used to train AI models. Origo keeps only licensing data and a hashed tenant identifier.', 'Sendir beiðnir og svör áfram án þess að geyma innihald þeirra. Ekki notað til að þjálfa gervigreindarlíkön. Origo geymir aðeins leyfisgögn og tætt auðkenni umhverfisins.')}</span></div>
                <div><b>{t("Your assistant's provider", 'Þjónustuaðili aðstoðarmannsins')}</b><span>{t('Receives the results Bifröst returns. Your agreement with that provider decides what it may keep or use.', 'Fær niðurstöðurnar sem Bifröst skilar. Samningur ykkar við þann aðila ræður hvað hann má geyma eða nota.')}</span></div>
              </div>
              <h3>{t('What it may read and change', 'Hvað það má lesa og breyta')}</h3>
              <div className={x.controls}>
                <Control title={t('Field Access', 'Reitaaðgangur')} who={t('Set by: admin with the data owner', 'Stillt af: kerfisstjóra með eiganda gagnanna')}>{t('Close fields the AI never receives, such as national ID or bank account numbers, or open a field for one user or application.', 'Lokaðu reitum sem gervigreindin fær aldrei, eins og kennitölum eða bankareikningsnúmerum, eða opnaðu reit fyrir einn notanda eða forrit.')}</Control>
                <Control title={t('Default protections', 'Sjálfgefnar varnir')} who={t('Built in, opened per user', 'Innbyggt, opnað fyrir hvern notanda')}>{t('Sensitive fields are hidden or closed until an administrator opens them for a user with Field Access.', 'Viðkvæmir reitir eru faldir eða lokaðir þar til kerfisstjóri opnar þá fyrir notanda með Reitaaðgangi.')}</Control>
                <Control title={t('ChangeLog Write Guard', 'Breytingaskrárvernd')} who={t('Set by: Business Central admin', 'Stillt af: kerfisstjóra Business Central')}>{t('Changes to fields are limited to fields the change log traces, so every change can be followed.', 'Breytingar á reitum takmarkast við reiti sem breytingaskráin rekur, svo hægt er að fylgja hverri breytingu.')}</Control>
              </div>
              <h3>{t('What Bifröst always protects', 'Það sem Bifröst ver alltaf')}</h3>
              <p>{t('Built in. No Field Access row and no other app opens these.', 'Innbyggt. Engin reitaaðgangslína og ekkert annað forrit opnar þetta.')}</p>
              <div className={x.two}>
                <div><h4>{t('Neither read nor changed', 'Hvorki lesið né breytt')}</h4><p>{t("Bifröst's own settings and logs; the change log setup and entries; users and permissions; secrets and connections such as Isolated Storage, Token Cache and OAuth 2.0 Setup; webhooks; e-mail; media; employees' confidential information.", 'Eigin stillingar og skrár Bifröst; uppsetning og færslur breytingaskrár; notendur og heimildir; leyndarmál og tengingar eins og einangruð geymsla, skyndiminni token og uppsetning OAuth 2.0; vefkrókar; tölvupóstur; miðlar; trúnaðarupplýsingar starfsmanna.')}</p></div>
                <div><h4>{t('Read, but never changed', 'Lesið, en aldrei breytt')}</h4><p>{t("Bifröst messages; Business Central User Setup, so a user can't widen their own posting dates or approval limits; setups that keep a secret next to an address; approved agents; retention and classification; background jobs and sessions; web services.", 'Bifröst-skilaboð; notandauppsetning Business Central, svo notandi getur ekki víkkað eigin bókunardagsetningar eða samþykktarmörk; uppsetningar sem geyma leyndarmál við hlið vistfangs; samþykktir gervigreindarfulltrúar; varðveisla og flokkun; bakgrunnsverk og lotur; vefþjónustur.')}</p></div>
              </div>
              <More links={[['/documentation/end-customers/data-access/', t('Control what agents read and change', 'Stjórnaðu því hvað gervigreindarfulltrúar lesa og breyta')], ['/documentation/how-it-works/#where-your-data-goes', t('Where your data goes', 'Hvert gögnin fara')]]} />
            </section>

            <section id="oversight" className={x.block}>
              <PillarHead p={oversight} lead={t('Everything Bifröst does can be checked before it happens and traced after it happened, and it can be stopped for one person or the whole company.', 'Allt sem Bifröst gerir má athuga áður en það gerist og rekja eftir á, og það má stöðva fyrir einn einstakling eða allt fyrirtækið.')} />
              <div className={x.controls}>
                <Control title={t('Preview before posting', 'Forskoðun fyrir bókun')} who={t('Built in', 'Innbyggt')}>{t('A journal or document is shown as the entries it would create, without posting, so a person can check it first.', 'Færslubók eða skjal er sýnt sem færslurnar sem það myndi stofna, án bókunar, svo manneskja getur athugað það fyrst.')}</Control>
                <Control title={t('The log', 'Skráin')} who={t('Built in, in your Business Central', 'Innbyggt, í þínu Business Central')}>{t('Every request and answer is kept in Bifrost Messages, with who asked and what was done.', 'Hver beiðni og hvert svar er geymt í Bifröst skilaboðum, með því hver spurði og hvað var gert.')}</Control>
                <Control title={t('Monthly quotas', 'Mánaðarlegir kvótar')} who={t('Set by: Business Central admin', 'Stillt af: kerfisstjóra Business Central')}>{t('Limit how many messages each company and each user can send per month, and see the usage.', 'Takmarkaðu hve mörg skilaboð hvert fyrirtæki og hver notandi má senda á mánuði, og sjáðu notkunina.')}</Control>
              </div>
              <p className={x.plain}>{t('Your approval workflows in Business Central keep working as before.', 'Samþykktarferlin ykkar í Business Central virka áfram eins og áður.')}</p>
              <h3>{t('Assistants that read emails and documents', 'Aðstoðarmenn sem lesa tölvupóst og skjöl')}</h3>
              <p>{t('An assistant that reads outside content, such as an email, an attachment or a web page, can find text in it that tries to tell it what to do. Bifröst cannot stop an assistant from being misled, but it limits what a misled assistant can do: it can still do only what the Bifröst setup of its user allows, gated actions need gates you give on purpose, closed fields stay closed, and every call is in the log. Give users whose assistant reads outside content only the gates they need.', 'Aðstoðarmaður sem les utanaðkomandi efni, eins og tölvupóst, viðhengi eða vefsíðu, getur fundið þar texta sem reynir að segja honum hvað hann á að gera. Bifröst getur ekki komið í veg fyrir að aðstoðarmaður sé blekktur, en það takmarkar hvað blekktur aðstoðarmaður getur gert: hann getur aðeins gert það sem uppsetning notandans í Bifröst leyfir, aðgerðir á bak við hlið þurfa hlið sem þú veitir viljandi, lokaðir reitir haldast lokaðir og hvert kall er í skránni. Gefðu notendum sem láta aðstoðarmann lesa utanaðkomandi efni aðeins þau hlið sem þeir þurfa.')}</p>
              <h3>{t('Switch it off', 'Slökktu á því')}</h3>
              <div className={x.offs}>
                <div><b>{t('For one person', 'Fyrir einn einstakling')}</b><span>{t('Remove their Bifröst permission sets in Business Central, or disable the user or revoke their sessions in Microsoft Entra ID.', 'Fjarlægðu Bifröst-heimildasamstæður hans í Business Central, eða gerðu notandann óvirkan eða afturkallaðu lotur hans í Microsoft Entra ID.')}</span></div>
                <div><b>{t('For the whole company', 'Fyrir allt fyrirtækið')}</b><span>{t('An Entra administrator disables or deletes the', 'Entra-kerfisstjóri gerir óvirkt eða eyðir')} <i>Origo Bifrost</i> {t('enterprise application.', 'fyrirtækjaforritinu.')}</span></div>
                <div><b>{t('Withdraw approval', 'Draga samþykki til baka')}</b><span>{t('Licensing › Revoke EULA Approval, and Bifröst refuses calls for that company.', 'Leyfi › Afturkalla samþykki notendaleyfissamnings, og Bifröst hafnar köllum fyrir það fyrirtæki.')}</span></div>
              </div>
              <More links={[['/control-and-safety/', t('Control and safety', 'Stjórn og öryggi')], ['/documentation/end-customers/administrators/', t('For administrators', 'Fyrir kerfisstjóra')]]} />
            </section>

            <section id="assurance" className={x.block}>
              <PillarHead p={assurance} lead={t("Bifröst has been tested by an independent security company, Origo's information security management is certified, and the privacy roles are set out in Origo's terms.", 'Bifröst hefur verið prófað af óháðu öryggisfyrirtæki, upplýsingaöryggisstjórnun Origo er vottuð og hlutverk í persónuvernd eru skilgreind í skilmálum Origo.')} />
              <div className={x.two}>
                <div className={x.proof}>
                  <span className={x.tag}>{t('Penetration test', 'Innbrotsprófun')}</span>
                  <h4>{t('Tested by Syndis', 'Prófað af Syndis')}</h4>
                  <p>{t('Syndis ehf., an independent security company, performed a white-box application penetration test of Bifröst MCP from 3 to 9 November 2026, covering the OWASP Top 10 for web and AI applications.', 'Syndis ehf., óháð öryggisfyrirtæki, gerði hvítkassa-innbrotsprófun á Bifröst MCP dagana 3. til 9. nóvember 2026, sem náði yfir OWASP Top 10 fyrir vef- og gervigreindarforrit.')}</p>
                  <dl className={x.facts2}>
                    <dt>{t('Result', 'Niðurstaða')}</dt><dd>{t('No severe vulnerabilities found', 'Engir alvarlegir veikleikar fundust')}</dd>
                    <dt>{t('Retest', 'Endurprófun')}</dt><dd>{t('26 November 2026: every finding confirmed remediated', '26. nóvember 2026: staðfest að öll atriði voru lagfærð')}</dd>
                    <dt>{t('Open findings', 'Opin atriði')}</dt><dd>{t('0 critical, 0 high, 0 medium, 0 low, 0 informational', '0 mjög alvarleg, 0 alvarleg, 0 miðlungs, 0 lítil, 0 til upplýsingar')}</dd>
                    <dt>{t('Attestation', 'Staðfestingarbréf')}</dt><dd>{t('Letter of attestation dated 30 November 2026', 'Staðfestingarbréf dagsett 30. nóvember 2026')}</dd>
                  </dl>
                </div>
                <div className={x.proof}>
                  <span className={x.tag}>{t('Certification', 'Vottun')}</span>
                  <h4>ISO/IEC 27001:2022</h4>
                  <p>{t("BSI certifies Origo's information security management system, covering all business processes, services and operations within Origo, including software and digital solutions.", 'BSI vottar stjórnkerfi upplýsingaöryggis hjá Origo, sem nær yfir alla viðskiptaferla, þjónustu og starfsemi Origo, þar á meðal hugbúnað og stafrænar lausnir.')}</p>
                  <dl className={x.facts2}>
                    <dt>{t('Certificate', 'Skírteini')}</dt><dd>IS 80473</dd>
                    <dt>{t('Registered since', 'Skráð frá')}</dt><dd>{t('20 October 2004', '20. október 2004')}</dd>
                    <dt>{t('Valid', 'Gildir')}</dt><dd>{t('31 December 2025 to 30 December 2028', '31. desember 2025 til 30. desember 2028')}</dd>
                    <dt>{t('Latest revision', 'Síðasta endurskoðun')}</dt><dd>{t('30 November 2026', '30. nóvember 2026')}</dd>
                  </dl>
                  <p className={x.fine}>{t("The certificate covers Origo's management system, not individual products or services.", 'Skírteinið nær til stjórnkerfis Origo, ekki einstakra vara eða þjónustu.')}</p>
                </div>
              </div>
              <h3>{t('Privacy', 'Persónuvernd')}</h3>
              <dl className={x.facts2}>
                <dt>{t('Roles', 'Hlutverk')}</dt><dd>{t("For personal data in your Business Central accessed through Bifröst, you are normally the controller and Origo the processor, under Origo's terms on processing of personal data.", 'Fyrir persónuupplýsingar í ykkar Business Central sem unnið er með í gegnum Bifröst eruð þið að jafnaði ábyrgðaraðili og Origo vinnsluaðili, samkvæmt vinnslusamningsskilmálum Origo.')}</dd>
                <dt>{t('What may pass through', 'Hvað getur farið í gegn')}</dt><dd>{t("Personal data you hold in Business Central, such as employees' email addresses and usernames, and customers' and vendors' names, addresses, national IDs and financial information.", 'Persónuupplýsingar sem þið geymið í Business Central, eins og netföng og notendanöfn starfsmanna, og nöfn, heimilisföng, kennitölur og fjárhagsupplýsingar viðskiptavina og lánardrottna.')}</dd>
                <dt>{t('Service data', 'Þjónustugögn')}</dt><dd>{t('Origo is controller only of licensing data and a hashed identifier of your tenant, used to track your usage allowance.', 'Origo er aðeins ábyrgðaraðili leyfisgagna og tætts auðkennis umhverfisins ykkar, sem er notað til að fylgjast með notkunarheimild.')}</dd>
              </dl>
              <More links={[['/faq/#security-testing', t('Security testing and certification (FAQ)', 'Öryggisprófanir og vottun (spurt og svarað)')], ['/licensing/privacy/', t('Privacy statement', 'Persónuverndaryfirlýsing')]]} />
            </section>

            <section id="review" className={`${x.block} ${x.review}`}>
              <p className={x.kicker}>{t('For your security review', 'Fyrir öryggisrýnina þína')}</p>
              <h2>{t('Documents and contacts', 'Skjöl og tengiliðir')}</h2>
              <ul className={x.docs}>
                <li><a href={certificate} target="_blank" rel="noopener">{t('ISO/IEC 27001 certificate (PDF)', 'ISO/IEC 27001-skírteini (PDF, á ensku)')}</a><span>{t('Can be checked at', 'Má staðfesta á')} <a href="https://www.bsigroup.com/ClientDirectory" target="_blank" rel="noopener">bsigroup.com/ClientDirectory</a></span></li>
                <li><Link to="/licensing/privacy/">{t('Privacy statement', 'Persónuverndaryfirlýsing')}</Link><span>{t('Roles, data categories and service data', 'Hlutverk, flokkar gagna og þjónustugögn')}</span></li>
                <li><Link to="/licensing/eula/">{t('Terms of Use', 'Notkunarskilmálar')}</Link><span>{t('The terms for using Bifröst', 'Skilmálar fyrir notkun Bifröst')}</span></li>
                <li><Link to="/faq/">{t('FAQ', 'Spurt og svarað')}</Link><span>{t('Sign-in, tokens, data and testing in detail', 'Innskráning, token, gögn og prófanir í smáatriðum')}</span></li>
                <li><Link to="/support/">{t('Support', 'Aðstoð')}</Link><span>{t('For the Syndis attestation letter and other questions', 'Fyrir staðfestingarbréf Syndis og aðrar spurningar')}</span></li>
                <li><a href="mailto:personuvernd@origo.is">personuvernd@origo.is</a><span>{t('Privacy questions where Origo is controller', 'Spurningar um persónuvernd þar sem Origo er ábyrgðaraðili')}</span></li>
              </ul>
            </section>
          </div>
          <aside className={x.toc}>
            <nav className={s.sideCard} aria-label={t('On this page', 'Á þessari síðu')}>
              <b>{t('Overview', 'Yfirlit')}</b>
              <ol className={s.sideParts}>
                {toc.map(([id, label, note], i) => (
                  <li key={id}>
                    <a href={`#${id}`}><span>{i + 1}</span>{label}</a>
                    {note && <small>{note}</small>}
                  </li>
                ))}
              </ol>
            </nav>
            <div className={s.sideCard}>
              <b>{t('For your security review', 'Fyrir öryggisrýnina þína')}</b>
              <ul className={s.sideList}>
                <li><a href={certificate} target="_blank" rel="noopener">{t('ISO/IEC 27001 certificate (PDF)', 'ISO/IEC 27001-skírteini (PDF)')}</a></li>
                <li><Link to="/licensing/privacy/">{t('Privacy statement', 'Persónuverndaryfirlýsing')}</Link></li>
                <li><Link to="/faq/">{t('FAQ', 'Spurt og svarað')}</Link></li>
                <li><Link to="/support/">{t('Ask support', 'Hafðu samband')}</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </Layout>
  );
}
