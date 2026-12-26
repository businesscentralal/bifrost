import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import {ThemeClassNames} from '@docusaurus/theme-common';
import OriginalLastUpdated from '@theme-original/LastUpdated';
import type {Props} from '@theme/LastUpdated';
import {useIs} from '@site/src/components/Site/lang';

/**
 * "Last updated" with an Icelandic date, DD.MM.YYYY (#650). Chromium has no Icelandic date data and
 * would show "Dec 22, 2026", so the date is written here without the browser's locale, in UTC, and
 * the server and the browser give the same text. English uses the theme's own component.
 */
export function icelandicDate(timestamp: number): string {
  const [year, month, day] = new Date(timestamp).toISOString().slice(0, 10).split('-');
  return `${day}.${month}.${year}`;
}

export default function LastUpdated(props: Props): ReactNode {
  const {lastUpdatedAt, lastUpdatedBy} = props;
  if (!useIs()) return <OriginalLastUpdated {...props} />;
  const atDate = lastUpdatedAt ? (
    <Translate
      id="theme.lastUpdated.atDate"
      description="The words used to describe on which date a page has been last updated"
      values={{date: <b><time dateTime={new Date(lastUpdatedAt).toISOString()} itemProp="dateModified">{icelandicDate(lastUpdatedAt)}</time></b>}}>
      {' on {date}'}
    </Translate>
  ) : '';
  const byUser = lastUpdatedBy ? (
    <Translate
      id="theme.lastUpdated.byUser"
      description="The words used to describe by who the page has been last updated"
      values={{user: <b>{lastUpdatedBy}</b>}}>
      {' by {user}'}
    </Translate>
  ) : '';
  return (
    <span className={ThemeClassNames.common.lastUpdated}>
      <Translate
        id="theme.lastUpdated.lastUpdatedAtBy"
        description="The sentence used to display when a page has been last updated, and by who"
        values={{atDate, byUser}}>
        {'Last updated{atDate}{byUser}'}
      </Translate>
    </span>
  );
}
