import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import s from '../components/Site/styles.module.css';
import PageCrumbs from '../components/Site/PageCrumbs';
import {useT} from '../components/Site/lang';

/**
 * Control and safety: the checks every request passes, the controls one by one, switching it off,
 * where data goes and user changes with CSP. Every claim links to the docs page that owns it.
 */


export default function ControlAndSafety(): ReactNode {
  const t = useT();
  const admin = t('Set by: Business Central admin', 'Stillt af: kerfisstjóra Business Central');
  const controls: Array<[string, ReactNode, string]> = [
    [t('Permissions on every call', 'Heimildir í hverju kalli'), t('The assistant signs in as you, and Business Central checks permissions on every call. What your Bifröst setup does not allow, the assistant cannot do.', 'Aðstoðarmaðurinn skráir sig inn sem þú og Business Central athugar heimildir í hverju kalli. Það sem uppsetningin þín í Bifröst leyfir ekki getur aðstoðarmaðurinn ekki gert.'), t('Set by: your Business Central admin', 'Stillt af: kerfisstjóra Business Central')],
    [t('Posting gate per user', 'Bókunarhlið fyrir hvern notanda'), <>{t('Reading and preparing is one thing, posting is another. Only users you give a posting permission set can post through Bifröst. See', 'Að lesa og undirbúa er eitt, að bóka er annað. Aðeins notendur sem þú gefur bókunarheimildasamstæðu geta bókað í gegnum Bifröst. Sjá')} <Link to="/documentation/end-customers/permissions/">{t('Permissions', 'Heimildir')}</Link>.</>, admin],
    [t('Preview before posting', 'Forskoðun fyrir bókun'), t('A journal or document is shown as the entries it would create, without posting, so a person can check it first.', 'Færslubók eða skjal er sýnt sem færslurnar sem það myndi stofna, án bókunar, svo manneskja getur athugað það fyrst.'), t('Built in', 'Innbyggt')],
    [t('ChangeLog Write Guard', 'Breytingaskrárvernd'), <>{t("Changes to fields are traced in Business Central's change log. See", 'Breytingar á reitum eru raktar í breytingaskrá Business Central. Sjá')} <Link to="/documentation/end-customers/data-access/">{t('Data access', 'Aðgang að gögnum')}</Link>.</>, admin],
    [t('Hidden fields', 'Faldir reitir'), <>{t('Choose fields the AI never receives, such as national ID or bank account numbers, with Field Access. See', 'Veldu reiti sem gervigreindin fær aldrei, eins og kennitölur eða bankareikningsnúmer, með Reitaaðgangi. Sjá')} <Link to="/documentation/end-customers/data-access/">{t('Data access', 'Aðgang að gögnum')}</Link>.</>, t('Set by: admin with the data owner', 'Stillt af: kerfisstjóra með eiganda gagnanna')],
    [t('Monthly quotas', 'Mánaðarlegir kvótar'), t('Limit how many messages each company and each user can send per month, and see the usage.', 'Takmarkaðu hve mörg skilaboð hvert fyrirtæki og hver notandi má senda á mánuði, og sjáðu notkunina.'), admin],
  ];
  return (
    <Layout title={t('Control and safety', 'Stjórn og öryggi')} description={t('How Bifröst keeps the AI within your rules: permissions, posting gates, preview, hidden fields, quotas, the log, and how to switch it off.', 'Hvernig Bifröst heldur gervigreindinni innan ykkar reglna: heimildir, bókunarhlið, forskoðun, faldir reitir, kvótar, skráin og hvernig slökkt er á því.')}>
      <main className={s.page}>
        <section className={s.band}>
          <div className={s.wrap}>
            <PageCrumbs trail={[{label: t('Docs', 'Skjölun'), to: '/docs/'}, {label: t('Security', 'Öryggi'), to: '/security/'}, {label: t('Control and safety', 'Stjórn og öryggi')}]} />
            <h1>{t('You decide what the AI may do.', 'Þú ræður hvað gervigreindin má gera.')}</h1>
            <p className={s.lead}>{t('Every request passes five checks before anything changes in Business Central. Your administrator sets each one, and every step is written to a log in your own system.', 'Hver beiðni fer í gegnum fimm athuganir áður en nokkuð breytist í Business Central. Kerfisstjórinn þinn stillir hverja þeirra, og hvert skref er skráð í þínu eigin kerfi.')}</p>
            <div className={s.flow}>
              <div><b>{t('You sign in', 'Þú skráir þig inn')}</b><span>{t('With your Microsoft work account. Bifröst never sees your password.', 'Með Microsoft-vinnuaðganginum þínum. Bifröst sér aldrei lykilorðið þitt.')}</span></div>
              <div><b>{t('Permissions', 'Heimildir')}</b><span>{t('Business Central checks permissions on every call.', 'Business Central athugar heimildir í hverju kalli.')}</span></div>
              <div className={s.hl}><b>{t("Bifröst's gates", 'Hlið Bifröst')}</b><span>{t('Posting gates, the ChangeLog Write Guard, hidden fields and quotas.', 'Bókunarhlið, Breytingaskrárvernd, faldir reitir og kvótar.')}</span></div>
              <div><b>{t('Preview', 'Forskoðun')}</b><span>{t('A posting is shown as entries before anything is posted.', 'Bókun er sýnd sem færslur áður en nokkuð er bókað.')}</span></div>
              <div><b>{t('Logged', 'Skráð')}</b><span>{t('The request and the answer are kept in Bifrost Messages.', 'Beiðnin og svarið eru geymd í Bifröst skilaboðum.')}</span></div>
            </div>
          </div>
        </section>

        <section className={`${s.band} ${s.sec}`}>
          <div className={s.wrap}>
            <h2>{t('The controls, one by one', 'Stýringarnar, ein af annarri')}</h2>
            <div className={s.grid3} style={{marginTop: 18}}>
              {controls.map(([h, b, who]) => (
                <div key={h} className={`${s.box} ${s.ctl}`}><h3>{h}</h3><p>{b}</p><span className={s.who2}>{who}</span></div>
              ))}
            </div>
            <p className={s.small} style={{marginTop: 14}}>{t('Your approval workflows in Business Central keep working as before. Everything an administrator sets is described in', 'Samþykktarferlin ykkar í Business Central virka áfram eins og áður. Öllu sem kerfisstjóri stillir er lýst í')} <Link to="/documentation/end-customers/administrators/">{t('For administrators', 'Fyrir kerfisstjóra')}</Link>.</p>
          </div>
        </section>

        <section className={s.band}>
          <div className={s.wrap}>
            <h2>{t('An example', 'Dæmi')}</h2>
            <p className={s.lead}>{t('Two people in the same finance team, and a playbook at night.', 'Tvær manneskjur í sama fjármálateymi, og keðja að nóttu.')}</p>
            <div className={s.grid3} style={{marginTop: 16}}>
              <div className={s.box}><b>{t('Accountant', 'Bókari')}</b><p className={s.small}>{t('Read, prepare and preview', 'Lesa, undirbúa og forskoða')}</p><p>{t("\"Post this month's accruals.\"", '„Bókaðu áfallinn kostnað mánaðarins.“')}<br /><span className={s.noT}>{t("Bifröst prepares the journal and shows the preview. It doesn't post: the accountant has no posting permission.", 'Bifröst undirbýr færslubókina og sýnir forskoðunina. Það bókar ekki: bókarinn hefur ekki bókunarheimild.')}</span></p></div>
              <div className={s.box}><b>{t('Finance manager', 'Fjármálastjóri')}</b><p className={s.small}>{t('Has the posting permission', 'Hefur bókunarheimild')}</p><p>{t('The manager asks for the same journal.', 'Fjármálastjórinn biður um sömu færslubók.')}<br /><span className={s.okT}>{t('It is posted, and Bifrost Messages shows who asked and what was done.', 'Hún er bókuð, og Bifröst skilaboð sýna hver bað um hana og hvað var gert.')}</span></p></div>
              <div className={s.box}><b>{t('A playbook at night', 'Keðja að nóttu')}</b><p className={s.small}>{t('Runs as the job queue user', 'Keyrir sem notandi verkraðar')}</p><p>{t('The playbook releases orders.', 'Keðjan gefur út pantanir.')}<br /><span className={s.okT}>{t('It runs as that user, within the limits your administrator sets, and every step is in the log.', 'Hún keyrir sem sá notandi, innan þeirra marka sem kerfisstjórinn setur, og hvert skref er í skránni.')}</span></p></div>
            </div>
            <p className={s.small} style={{marginTop: 10}}>{t('Sample situations.', 'Dæmi um aðstæður.')}</p>
          </div>
        </section>

        <section className={`${s.band} ${s.sec}`}>
          <div className={s.wrap}>
            <h2>{t('Switch it off', 'Slökktu á því')}</h2>
            <div className={s.grid3} style={{marginTop: 16}}>
              <div className={s.off}><b>{t('For the whole company', 'Fyrir allt fyrirtækið')}</b><span>{t(<>An Entra administrator disables or deletes the <i>Origo Bifrost</i> enterprise application in Microsoft Entra ID.</>, <>Entra-kerfisstjóri gerir fyrirtækjaforritið <i>Origo Bifrost</i> óvirkt eða eyðir því í Microsoft Entra ID.</>)}</span></div>
              <div className={s.off}><b>{t('For one person', 'Fyrir einn einstakling')}</b><span>{t('Remove their Bifröst permission sets in Business Central, or disable the user in Microsoft Entra ID.', 'Fjarlægðu Bifröst-heimildasamstæður hans í Business Central, eða gerðu notandann óvirkan í Microsoft Entra ID.')}</span></div>
              <div className={s.off}><b>{t('Withdraw approval', 'Draga samþykki til baka')}</b><span>{t("Licensing › Revoke EULA Approval withdraws the company's approval of the Terms of Use, and Bifröst refuses calls for that company.", 'Leyfi › Afturkalla samþykki notendaleyfissamnings dregur samþykki fyrirtækisins á notkunarskilmálunum til baka, og Bifröst hafnar köllum fyrir það fyrirtæki.')}</span></div>
            </div>
            <p className={s.small} style={{marginTop: 12}}>{t('Details:', 'Nánar:')} <Link to="/faq/">{t('FAQ', 'Spurt og svarað')}</Link> · <Link to="/documentation/end-customers/administrators/">{t('For administrators', 'Fyrir kerfisstjóra')}</Link></p>
          </div>
        </section>

        <section className={s.band}>
          <div className={s.wrap}>
            <h2>{t('Where your data goes', 'Hvert gögnin fara')}</h2>
            <div className={s.grid3} style={{marginTop: 16}}>
              <div className={`${s.box} ${s.ctl}`}><h3>{t('Passed on, not stored', 'Send áfram, ekki geymd')}</h3><p>{t("Bifröst passes data between Business Central and the AI you choose, on behalf of the signed-in user. It does not store that data, and your data is not used to train AI models.", 'Bifröst flytur gögn milli Business Central og gervigreindarinnar sem þú velur, fyrir hönd innskráðs notanda. Það geymir ekki þau gögn, og gögnin þín eru ekki notuð til að þjálfa gervigreindarlíkön.')}</p></div>
              <div className={`${s.box} ${s.ctl}`}><h3>{t('What Origo keeps', 'Hvað Origo geymir')}</h3><p>{t('Only licensing data and a hashed identifier of your tenant, to track your usage allowance. See', 'Aðeins leyfisgögn og tætt auðkenni umhverfisins ykkar, til að fylgjast með notkunarheimild. Sjá')} <Link to="/licensing/privacy/">{t('Privacy', 'Persónuvernd')}</Link>.</p></div>
              <div className={`${s.box} ${s.ctl}`}><h3>{t('Tested', 'Prófað')}</h3><p>{t('An independent security company, Syndis, has penetration tested Bifröst. See', 'Óháð öryggisfyrirtæki, Syndis, hefur innbrotsprófað Bifröst. Sjá')} <Link to="/security/#assurance">{t('Security', 'Öryggi')}</Link>.</p></div>
            </div>
            <p className={s.small} style={{marginTop: 12}}>{t("What the AI provider does with the data is under your company's agreement with that provider.", 'Hvað veitandi gervigreindarinnar gerir við gögnin fer eftir samningi fyrirtækisins við þann veitanda.')}</p>
          </div>
        </section>

        <section className={`${s.band} ${s.sec}`}>
          <div className={s.wrap}>
            <h2>{t('Changes to users and permissions', 'Breytingar á notendum og heimildum')}</h2>
            <p className={s.lead}>{t('With the', 'Með')} <Link to="/csp/">{t('CSP app', 'CSP-forritinu')}</Link>{t(', the assistant can prepare changes to users and permissions, but a person always makes them in Business Central.', ' getur aðstoðarmaðurinn undirbúið breytingar á notendum og heimildum, en manneskja gerir þær alltaf í Business Central.')}</p>
            <div className={s.acts}>
              <Link className={`${s.btn} ${s.ghost}`} to="/setup/">{t('Set it up', 'Uppsetning')}</Link>
              <Link className={`${s.btn} ${s.ghost}`} to="/security/">{t('All of security on one page', 'Allt um öryggi á einni síðu')}</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
