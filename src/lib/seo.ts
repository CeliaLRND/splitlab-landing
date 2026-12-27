// Structured data (schema.org). Only facts: no rating, no review, no download count.
import { HTML_LANG, SITE, pathFor, t, type Lang } from '../i18n';

const abs = (site: URL, p: string) => new URL(p, site).href;

export const organization = (site: URL) => ({
  '@type': 'Organization',
  '@id': abs(site, '/#org'),
  name: SITE.publisher,
  email: SITE.email,
  url: abs(site, '/'),
});

/** the site itself, the same on the bare domain and on every home: Google reads the site's name from it */
export const websiteLd = (site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs(site, '/#site'),
  name: 'splitlab°',
  alternateName: 'SplitLab',
  url: abs(site, '/'),
  inLanguage: Object.values(HTML_LANG),
  publisher: { '@id': abs(site, '/#org') },
});

export function homeLd(site: URL, lang: Lang) {
  const d = t(lang);
  return [
    websiteLd(site),
    { '@context': 'https://schema.org', ...organization(site) },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'splitlab°',
      alternateName: 'SplitLab',
      description: d.meta.description,
      operatingSystem: 'iOS 17.0 or later',
      applicationCategory: 'HealthApplication',
      inLanguage: ['fr', 'en', 'de', 'it', 'pt-BR'],
      url: abs(site, pathFor(lang, 'home')),
      installUrl: SITE.appStoreUrl,
      image: abs(site, '/apple-touch-icon.png'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': abs(site, '/#org') },
    },
  ];
}

export const faqLd = (faq: { q: string; a: string }[], lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: HTML_LANG[lang],
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbLd = (site: URL, items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(site, it.path) })),
});

export const articleLd = (
  site: URL,
  lang: Lang,
  a: { title: string; description: string; path: string; image: string; published: Date; updated: Date },
) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  inLanguage: HTML_LANG[lang],
  mainEntityOfPage: abs(site, a.path),
  datePublished: a.published.toISOString().slice(0, 10),
  dateModified: a.updated.toISOString().slice(0, 10),
  image: abs(site, a.image),
  author: { '@id': abs(site, '/#org') },
  publisher: organization(site),
});
