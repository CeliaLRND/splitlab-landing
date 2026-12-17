// The guides: one id, one figure, and a slug written in each language. Their text is in src/guides/<lang>/<id>.md.
export const GUIDES = [
  {
    id: 'how-to',
    clip: 'halfSplit_A',
    slug: {
      fr: 'comment-faire-le-grand-ecart',
      en: 'how-to-do-the-splits',
      de: 'spagat-lernen',
      it: 'come-fare-la-spaccata',
      'pt-br': 'como-fazer-espacate',
    },
  },
  {
    id: 'thirty-days',
    clip: 'lowLunge_A',
    slug: {
      fr: 'grand-ecart-en-30-jours',
      en: 'splits-in-30-days',
      de: 'spagat-in-30-tagen',
      it: 'spaccata-in-30-giorni',
      'pt-br': 'espacate-em-30-dias',
    },
  },
  {
    id: 'measure',
    clip: 'supportedSplit_front_handsNear',
    slug: {
      fr: 'mesurer-son-grand-ecart',
      en: 'measure-your-splits',
      de: 'spagat-messen',
      it: 'misurare-la-spaccata',
      'pt-br': 'medir-o-espacate',
    },
  },
] as const;

export type GuideId = (typeof GUIDES)[number]['id'];
