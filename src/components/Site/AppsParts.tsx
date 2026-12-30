import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import {useT} from './lang';

/** Pieces of the Apps page (docs/apps/index.md): what every app has in common, and the two kinds of pages. */

export function AppsFacts(): ReactNode {
  return (
    <div className={`${styles.part} ${styles.facts}`}>
      <div className={styles.fact}><b>An install and a short wizard</b><span>Most apps need nothing more. Each app's page says who is needed and which permission sets to assign.</span></div>
      <div className={styles.fact}><b>Some need an outside service</b><span>An agreement or credentials, for example with a bank or an e-invoicing provider. The app's page says so.</span></div>
      <div className={styles.fact}><b>One catalogue, one log</b><span>Every app's operations join the same catalogue, run with the same permissions and are logged in Bifrost Messages.</span></div>
    </div>
  );
}

export function AppsHelpDiff(): ReactNode {
  const t = useT();
  return (
    <div className={`${styles.part} ${styles.diff}`}>
      <div className={styles.diffCard}>
        <span className={`${styles.tag} ${styles.tagOk}`}>{t("The app's section", 'Kafli forritsins')}</span>
        <h3>{t('For example', 'Til dæmis')} <Link to="/foundation/">{t('Foundation', 'Grunnur')}</Link></h3>
        <dl>
          <dt>{t('What it says', 'Hvað hann segir')}</dt><dd>{t('What the app adds, in Business Central terms', 'Hvað forritið bætir við, á máli Business Central')}</dd>
          <dt>{t('Who reads it', 'Hver les hann')}</dt><dd>{t('Anyone choosing apps, administrators and developers', 'Þeir sem velja forrit, kerfisstjórar og forritarar')}</dd>
          <dt>{t('Find it', 'Hvar hann er')}</dt><dd>{t('The', '')} <b>{t('Apps', 'Forrit')}</b> {t('menu: each published app, and All apps', 'valmyndin: hvert útgefið forrit, og Öll forrit')}</dd>
        </dl>
      </div>
      <div className={styles.diffCard}>
        <span className={styles.tag}>{t("The app's help pages", 'Hjálparsíður forritsins')}</span>
        <h3>{t('One page in Business Central', 'Ein síða í Business Central')}</h3>
        <dl>
          <dt>{t('What it says', 'Hvað hún segir')}</dt><dd>{t('What one page in Business Central is for, its fields and actions', 'Til hvers ein síða í Business Central er, reitir hennar og aðgerðir')}</dd>
          <dt>{t('Who reads it', 'Hver les hana')}</dt><dd>{t('A user on that page, who opens it from Business Central with the help button', 'Notandi á þeirri síðu, sem opnar hana úr Business Central með hjálparhnappnum')}</dd>
          <dt>{t('Find it', 'Hvar hún er')}</dt><dd>{t('From the help icon on each Bifröst page in Business Central', 'Frá hjálpartákninu á hverri Bifröst-síðu í Business Central')}</dd>
        </dl>
      </div>
    </div>
  );
}
