import type {ReactNode} from 'react';
import MegaMenu from './MegaMenu';
import {docsLinks} from './docsLinks';
import {useT} from './lang';

/** The "Docs" item in the navbar (type 'custom-docsMenu'): a link to /docs/ with a panel of every docs page. */
export default function DocsMenu({label = 'Docs', mobile}: {label?: string; mobile?: boolean}): ReactNode {
  const t = useT();
  const {docsTop, docsSecurity, docsGroups} = docsLinks(t);
  return (
    <MegaMenu label={label} to="/docs/" mobile={mobile} featured={docsTop} groups={docsGroups} special={docsSecurity}
      all={{label: t('All documentation', 'Öll skjölun'), to: '/docs/'}} width={820} />
  );
}
