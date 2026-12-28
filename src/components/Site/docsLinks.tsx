import type {MenuGroup, MenuLink} from './MegaMenu';
import type {Tr} from './lang';

/**
 * Everything under "Docs": the navbar panel and the /docs/ page share these lists, so they never
 * disagree. Each page appears once. The apps have their own menu (AppsMenu.tsx).
 * Call with t from useT() to get the lists in the language of the build.
 */
export type DocLink = MenuLink;

export function docsLinks(t: Tr): {docsTop: MenuLink[]; docsSecurity: MenuGroup; docsGroups: MenuGroup[]} {
  const docsTop: MenuLink[] = [
    {label: t('FAQ', 'Spurt og svarað'), to: '/faq/', about: t('Common questions, terms and sign-in', 'Algengar spurningar, hugtök og innskráning')},
    {label: t('Release notes', 'Útgáfuskýringar'), to: '/release-notes/', about: t('What changed in each app, and when', 'Hvað breyttist í hverju forriti, og hvenær')},
    {label: t('Support', 'Aðstoð'), to: '/support/', about: t('How to reach us and what to send', 'Hvernig þú nærð í okkur og hvað á að senda')},
  ];

  /**
   * Security: its own segment in the Docs panel and on /docs/, shown apart from the other groups, so
   * anyone checking Bifröst for security finds every answer in one place.
   */
  const docsSecurity: MenuGroup = {name: t('Security', 'Öryggi'), to: '/security/', links: [
    {label: t('Control and safety', 'Stjórn og öryggi'), to: '/control-and-safety/', about: t('It acts as you: permissions, preview and the log', 'Það vinnur sem þú: heimildir, forskoðun og skráin')},
    {label: t('Permissions', 'Heimildir'), to: '/documentation/end-customers/permissions/', about: t('Permission sets and posting gates', 'Heimildasamstæður og bókunarhlið')},
    {label: t('Data access', 'Aðgangur að gögnum'), to: '/documentation/end-customers/data-access/', about: t('Hidden fields and the ChangeLog Write Guard', 'Faldir reitir og breytingaskrárvernd')},
    {label: t('Where your data goes', 'Hvert gögnin fara'), to: '/faq/#where-does-my-data-go', about: t('Who receives it and who keeps a copy', 'Hver fær þau og hver geymir afrit')},
    {label: t('Sign-in and tokens', 'Innskráning og token'), to: '/faq/#sign-in-and-access', about: t('How sign-in works and how access ends', 'Hvernig innskráning virkar og hvernig aðgangi lýkur')},
    {label: t('Penetration testing', 'Innbrotsprófun'), to: '/faq/#security-testing', about: t('Who tested Bifröst', 'Hver prófaði Bifröst')},
    {label: 'ISO/IEC 27001', to: '/faq/#certification', about: t('Origo\'s information security certification', 'Upplýsingaöryggisvottun Origo')},
    {label: t('Privacy', 'Persónuvernd'), to: '/licensing/privacy/', about: t('How personal data is handled', 'Hvernig farið er með persónuupplýsingar')},
  ]};

  const docsGroups: MenuGroup[] = [
    {name: t('Get started', 'Byrjaðu hér'), links: [
      {label: t('Set it up', 'Uppsetning'), to: '/setup/', about: t('Your company once, then each user', 'Fyrirtækið einu sinni, svo hver notandi')},
      {label: t('Try it out', 'Prófaðu'), to: '/try-it-out/', about: t('Your first questions, step by step', 'Fyrstu spurningarnar, skref fyrir skref')},
      {label: t('How it works', 'Hvernig það virkar'), to: '/documentation/how-it-works/', about: t('You ask, Bifröst works out how, Business Central does the work', 'Þú spyrð, Bifröst finnur leiðina, Business Central vinnur verkið')},
      {label: t('Use cases by role', 'Notkun eftir hlutverkum'), to: '/try-it-out/use-cases/', about: t('What each role does with it', 'Hvað hvert hlutverk gerir með því')},
    ]},
    {name: t('Use Bifröst', 'Notaðu Bifröst'), links: [
      {label: t('For users', 'Fyrir notendur'), to: '/documentation/end-customers/users/', about: t('What you can ask, and what to do when it says no', 'Hvað þú getur beðið um, og hvað gera á þegar það segir nei')},
      {label: t('For administrators', 'Fyrir kerfisstjóra'), to: '/documentation/end-customers/administrators/', about: t('Permissions, logs, usage and limits', 'Heimildir, skrár, notkun og takmörk')},
      {label: t('For developers', 'Fyrir forritara'), to: '/documentation/end-customers/developers/', about: t('One API for every operation', 'Eitt API fyrir allar aðgerðir')},
    ]},
    {name: t('Buying and terms', 'Kaup og skilmálar'), links: [
      {label: t('Pricing', 'Verð'), to: '/price/', about: t('How to buy Bifröst', 'Hvernig þú kaupir Bifröst')},
      {label: t('Licensing', 'Leyfi'), to: '/licensing/', about: t('License types, usage and billing', 'Leyfistegundir, notkun og reikningar')},
      {label: t('Terms of Use', 'Notkunarskilmálar'), to: '/licensing/eula/', about: t('The terms for using Bifröst', 'Skilmálar fyrir notkun Bifröst')},
    ]},
    {name: t('More', 'Meira'), links: [
      {label: t('MCP release notes', 'Útgáfuskýringar MCP'), to: '/mcp/release-notes/', about: t('Changes to the Bifröst MCP service', 'Breytingar á Bifröst MCP-þjónustunni')},
      {label: 'llms.txt', to: 'https://docs.bifrost.origo.is/llms.txt', about: t('The docs for AI assistants to read', 'Skjölunin fyrir gervigreind að lesa'), out: true},
      {label: 'apps.json', to: 'https://docs.bifrost.origo.is/apps.json', about: t('The app list as data', 'Forritalistinn sem gögn'), out: true},
    ]},
  ];
  return {docsTop, docsSecurity, docsGroups};
}
