import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * English and Icelandic text for the site's own pages and components. Each language is its own build,
 * so a component asks which one it is in and picks its text: t('Pricing', 'Verð').
 * Keep both texts side by side, so a change to one is seen next to the other.
 *
 * Terms (agreed with Jóhann, 21.12.2026): Playbooks stays as the name, with "keðja/keðjur" in text
 * ("Playbooks (keðjur)" on first mention); agent = fulltrúi / gervigreindarfulltrúi; assistant = aðstoðarmaður (as in the docs);
 * permission set = heimildasamstæða; gate = hlið; preview = forskoðun;
 * release notes = útgáfuskýringar; Production = raunumhverfi; setup wizard = uppsetningarleiðsögn;
 * the Bifrost Messages page = Bifröst skilaboð;
 * token: the unit a language model counts is "tákn", as the app shows it; an access token, a refresh token
 * and a card token stay "token" in Icelandic (not tóki), uninflected.
 * The vocabulary table in the documentation rules is the canonical list; this comment repeats the words used here.
 * Names that the product shows (fields, pages, actions) are written as the product shows them.
 */
export type Tr = <T>(en: T, is: T) => T;

export function useIs(): boolean {
  return useDocusaurusContext().i18n.currentLocale === 'is-IS';
}

export function useT(): Tr {
  const is = useIs();
  return <T,>(en: T, isText: T): T => (is ? isText : en);
}

/** For lists kept outside a component: build them from t, inside the component. */
export const pickFor = (is: boolean): Tr => <T,>(en: T, isText: T): T => (is ? isText : en);
