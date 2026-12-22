import type {ReactNode} from 'react';
import {apps} from '@site/apps';
import registry from '@site/data/apps.json';
import MegaMenu, {type MenuGroup} from './MegaMenu';
import {appGroups} from './AppsBridge';
import {useIs, pickFor} from './lang';

/**
 * The "Apps" item in the navbar (type 'custom-appsMenu'): a link to /apps/ with a panel of the apps by
 * area of work. Built from apps.ts, so a new app appears here when it is added there; an app that is
 * in no group shows under "More apps" until it is given one in AppsBridge.tsx.
 */
const soon = new Set(registry.apps.filter((a) => a.status === 'coming-soon').map((a) => a.name));

export default function AppsMenu({label = 'Apps', mobile}: {label?: string; mobile?: boolean}): ReactNode {
  const is = useIs();
  const t = pickFor(is);
  const grouped = new Set(appGroups.flatMap((g) => g.ids));
  const link = (id: string) => {
    const app = apps.find((a) => a.id === id);
    return app ? {label: (is && app.titleIs) || app.title, to: `/${app.id}/`, tag: soon.has(app.appName) ? t('Soon', 'Væntanlegt') : undefined} : undefined;
  };
  const groups: MenuGroup[] = appGroups.map((g) => ({
    name: is ? g.nameIs : g.name,
    links: g.ids.map(link).filter((l): l is NonNullable<typeof l> => !!l),
  }));
  const rest = apps.filter((a) => a.id !== 'foundation' && !grouped.has(a.id));
  if (rest.length) groups.push({name: t('More apps', 'Fleiri forrit'), links: rest.map((a) => link(a.id)!)});
  return (
    <MegaMenu label={label} to="/apps/" mobile={mobile} width={900}
      featured={[
        {label: t('All apps', 'Öll forrit'), to: '/apps/', about: t('What each app adds, and how they fit together', 'Hvað hvert forrit bætir við, og hvernig þau vinna saman')},
        {label: t('Foundation', 'Grunnur'), to: '/foundation/', about: t('The base every app needs', 'Grunnurinn sem öll forrit þurfa'), tag: t('Required', 'Nauðsynlegt')},
        {label: 'Playbooks', to: '/playbooks/', about: t('Agents inside Business Central', 'Erindrekar inni í Business Central')},
      ]}
      groups={groups}
      all={{label: t('All apps', 'Öll forrit'), to: '/apps/'}} />
  );
}
