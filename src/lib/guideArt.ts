// The illustration of each guide (scripts/guide-art.mjs writes src/assets/guides/<lang>/<id>.jpg), and its share image.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

const art = import.meta.glob<{ default: ImageMetadata }>('../assets/guides/*/*.jpg', { eager: true });

export const guideArt = (lang: Lang, id: string): ImageMetadata | undefined =>
  (art[`../assets/guides/${lang}/${id}.jpg`] ?? art[`../assets/guides/en/${id}.jpg`])?.default;

export const guideOg = (lang: Lang, id: string) => `/og/guides/${lang}-${id}.jpg`;
