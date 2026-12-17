// The guides of one language, in the order of GUIDES, with their text entry.
import { getCollection, type CollectionEntry } from 'astro:content';
import { GUIDES, type GuideId } from '../i18n/guides';
import type { Lang } from '../i18n';

export type Guide = (typeof GUIDES)[number] & { entry: CollectionEntry<'guides'> };

export async function guidesFor(lang: Lang): Promise<Guide[]> {
  const all = await getCollection('guides', (e) => e.id.startsWith(`${lang}/`));
  return GUIDES.map((g) => {
    const entry = all.find((e) => e.id === `${lang}/${g.id}`);
    if (!entry) throw new Error(`missing guide src/guides/${lang}/${g.id}.md`);
    return { ...g, entry };
  });
}

export const guideById = (id: string) => GUIDES.find((g) => g.id === id) as (typeof GUIDES)[number] & { id: GuideId };

/** reading time, at 220 words a minute */
export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
