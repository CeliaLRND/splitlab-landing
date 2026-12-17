// Languages, URLs and alternates. Every page exists in every language; the URL keeps the same shape in all of them,
// except guide slugs, which are written in each language for search.
import { fr } from './fr';
import { en } from './en';
import { de } from './de';
import { it } from './it';
import { ptBR } from './pt-br';
import { GUIDES, type GuideId } from './guides';

export const LANGS = ['fr', 'en', 'de', 'it', 'pt-br'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** BCP 47, for <html lang> and hreflang */
export const HTML_LANG: Record<Lang, string> = { fr: 'fr', en: 'en', de: 'de', it: 'it', 'pt-br': 'pt-BR' };
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US', de: 'de_DE', it: 'it_IT', 'pt-br': 'pt_BR' };
export const LANG_NAME: Record<Lang, string> = { fr: 'Français', en: 'English', de: 'Deutsch', it: 'Italiano', 'pt-br': 'Português (Brasil)' };

export type Dict = typeof fr;
const DICTS: Record<Lang, Dict> = { fr, en, de, it, 'pt-br': ptBR };
export const t = (lang: Lang): Dict => DICTS[lang];

export type PageKey = 'home' | 'privacy' | 'terms' | 'support' | 'guides' | `guide:${GuideId}`;

export function pathFor(lang: Lang, key: PageKey): string {
  if (key === 'home') return `/${lang}/`;
  if (key.startsWith('guide:')) {
    const g = GUIDES.find((x) => x.id === key.slice(6))!;
    return `/${lang}/guides/${g.slug[lang]}/`;
  }
  return `/${lang}/${key}/`;
}

/** the same page in every language, for hreflang and the language menu */
export const alternates = (key: PageKey) => LANGS.map((lang) => ({ lang, href: pathFor(lang, key) }));

export const isLang = (x: string | undefined): x is Lang => !!x && (LANGS as readonly string[]).includes(x);

export const SITE = {
  name: 'splitlab°',
  publisher: 'hellocelia',
  email: 'contact@hellocelia.fr',
  appStoreId: '6830863629',
  appStoreUrl: 'https://apps.apple.com/app/id6830863629',
  /** flip on launch day: the buttons say « download » instead of « coming soon », and Safari shows its app banner */
  live: false,
  updated: '2026-12-17',
};
