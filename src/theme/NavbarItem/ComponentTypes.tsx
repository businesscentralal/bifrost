/**
 * Adds the custom navbar item types of this site to the standard ones (Docusaurus swizzle, wrap).
 * 'custom-langSwitch': the EN | IS switch (src/components/Site/LangSwitch.tsx).
 * 'custom-docsMenu' and 'custom-appsMenu': a link with a panel (src/components/Site/MegaMenu.tsx).
 */
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import DocsMenu from '@site/src/components/Site/DocsMenu';
import AppsMenu from '@site/src/components/Site/AppsMenu';
import LangSwitch from '@site/src/components/Site/LangSwitch';

export default {
  ...ComponentTypes,
  'custom-docsMenu': DocsMenu,
  'custom-appsMenu': AppsMenu,
  'custom-langSwitch': LangSwitch,
};
