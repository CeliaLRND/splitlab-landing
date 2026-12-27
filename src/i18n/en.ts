import type { fr } from './fr';

// English. Wording follows the app (splits-tracker/src/i18n/en.json). No prices: the App Store shows them in each
// country's currency, and English readers are spread over many of them.
export const en: typeof fr = {
  meta: {
    title: 'Splits app: measure your angle, gain degrees · splitlab°',
    description:
      'Measure your splits from one photo, then gain degrees with 10-minute sessions guided by voice. Front or middle split, no equipment. iPhone app.',
  },
  nav: { skip: 'Skip to content', guides: 'Guides', language: 'Language', home: 'Home' },
  store: { soon: 'Coming soon to', live: 'Download on', where: 'the App Store' },
  hero: {
    title: 'measure your split. gain degrees.',
    body: 'A photo to find your angle, then guided sessions to grow it, one degree at a time.',
    note: 'iPhone · 7 days free',
    alt: 'A woman in a front split on a mat at home, her phone propped against the wall; the app has traced her legs and measured the angle',
    phone: 'Phone on the floor',
  },
  screens: {
    measure: 'The app’s measure screen: the photo, the traced legs and the angle',
    home: 'The app’s home: your angle and today’s session',
    session: 'A session in progress: the figure shows the exercise',
    compare: 'The before/after screen: two measures and the degrees gained',
  },
  photo: {
    title: 'one photo, your angle to the degree',
    body: 'Set your phone on the floor and ease into your split: the app traces your legs and measures the angle. It also tells you what throws the measurement off.',
    level: 'Phone straight',
  },
  see: {
    title: 'every degree you gain, you see it',
    body: 'One measure a week, cold, before your session, so you compare like with like. Your plan adjusts and your curve climbs.',
    spread: 'Two photos of the same position never give exactly the same angle: a measure varies by about 2°, so watch the trend over several weeks instead.',
  },
  method: {
    title: 'stretching with a method',
    alone: 'By feel',
    aloneBar: 'Hold and wait',
    with: 'With splitlab°',
    withBar: 'Contract, relax, measure',
    why: 'Tensing a muscle then letting go helps it give further than a stretch you just hold, and your weekly measure tells you whether it’s working.',
    chart: 'Diagram: the method goes further than stretching by feel',
  },
  session: {
    title: 'every session, guided by voice',
    body: 'Five minutes on your feet for the first one, ten after that, no equipment. Follow the drawing; the voice tells you when to hold, breathe and switch legs.',
  },
  exercises: {
    halfSplit_A: 'Half split',
    lowLunge_A: 'Low lunge',
    frog_A: 'Frog',
    horseStance_A: 'Wide squat',
    butterfly: 'Easy butterfly',
    straddleFold_A: 'Seated straddle fold',
  },
  goals: {
    middle: { name: 'Middle split', sub: 'One leg on each side' },
    front: { name: 'Front split', sub: 'One leg in front, the other behind' },
  },
  plan: {
    title: 'your 4 weeks',
    body: '5 sessions a week, 10 minutes, no equipment. Your plan starts from your angle, your sport and where you feel tight, then adapts as you progress.',
    phases: [
      { when: 'Week 1', what: 'Your nervous system lets go' },
      { when: 'Weeks 2–3', what: 'You gain range' },
      { when: 'Week 4', what: 'You hold it with strength' },
    ],
  },
  privacy: { title: '0 photos sent', body: 'Your photo and your measures stay on your phone. The app shows no ads and doesn’t track you.' },
  footer: { privacy: 'Privacy', terms: 'Terms', support: 'Support', guides: 'Guides', by: 'An app by hellocelia' },
  guidesIndex: {
    title: 'splits guides',
    description: 'How to do the splits, what 30 days can change, how to measure your angle: short guides by splitlab°.',
    lede: 'Short guides to get closer to your splits without hurting yourself.',
  },
  guide: {
    updated: 'Updated',
    ctaTitle: 'measure your angle, then grow it',
    ctaBody: 'splitlab° measures your split from a photo and guides you by voice, 10 minutes a day.',
    more: 'More guides',
    back: 'All guides',
    reading: 'min read',
  },
  notFound: { title: 'page not found', body: 'This page doesn’t exist, or not anymore.', home: 'Back to home' },
  legal: {
    updated: 'Updated: 17 December 2026',
    privacy: {
      title: 'privacy',
      description: 'What splitlab° does with your data: your photos and measures stay on your phone; only anonymous statistics are sent.',
      intro:
        'splitlab° is an iPhone app published by hellocelia. In short: your photos and measures stay on your phone. We only receive anonymous usage statistics and the state of your subscription.',
      sections: [
        {
          h: 'What stays on your phone',
          p: [
            'The photos taken to measure your split, the measured angles, your answers to the starting questions (target split, sport, sensitive areas), your session history and your settings are stored only on your iPhone. They are never sent to us.',
            'The photo is analysed on the phone itself: detecting your pose and computing the angle go through no server.',
            'If iCloud Backup is on, this data is part of your device backup, managed by Apple. We have no access to it.',
            'When you save an image to Photos or share it, the app only writes that image. It reads nothing else from your library.',
          ],
        },
        {
          h: 'Anonymous usage statistics',
          p: [
            'To understand what works and improve the app, splitlab° sends usage statistics to PostHog, on servers in the European Union.',
            'They are tied to a random identifier created at install, linked to neither your name, your email nor your Apple ID. They include the screens you open, the steps of the starting questions, the start and end of sessions, the measured angle and its reliability, the pain areas you report, subscription events, and your iPhone model, iOS version, app version and language.',
            'They never contain a photo, the coordinates of your body or your exact age. There is no screen recording. As with any online service, PostHog receives the IP address when data is sent.',
            'Legal basis: our legitimate interest in running and improving the app (GDPR, article 6(1)(f)).',
          ],
        },
        {
          h: 'Your subscription',
          p: [
            'Payments are handled by Apple. We never see your payment details.',
            'To know whether your subscription is active, the app uses RevenueCat, which receives the same random identifier, your purchase history and your subscription status. RevenueCat is a US company; this transfer is covered by the safeguards the GDPR provides for.',
          ],
        },
        {
          h: 'Camera and notifications',
          p: [
            'The camera is only used to measure your angle. Session reminders are notifications scheduled on your phone: no server sends you messages.',
          ],
        },
        { h: 'What we don’t do', p: ['No ads, no tracking across apps or websites, no selling of data, no account to create.'] },
        {
          h: 'How long',
          p: ['Data on your phone stays until you erase it or delete the app. Usage statistics are kept for at most 24 months.'],
        },
        {
          h: 'Erasing your data, and your rights',
          p: [
            'To erase your photos: in the app, Settings › Photos › Delete all photos (your angles are kept). To erase everything: delete the app from your iPhone.',
            'You can ask to access, correct or erase data about you, or object to its processing, by writing to contact@hellocelia.fr. As the statistics are anonymous, we can only find them with your identifier. You can also complain to your data protection authority (in France, the CNIL).',
          ],
        },
        { h: 'Children', p: ['splitlab° is not made specifically for children. A child needs a parent’s agreement and guidance.'] },
        {
          h: 'Changes and contact',
          p: ['If this policy changes, the date at the top of the page changes too. Any question: hellocelia, contact@hellocelia.fr.'],
        },
      ],
    },
    terms: {
      title: 'terms of use',
      description: 'The terms of use of splitlab° and of the splitlab° Pro subscription.',
      intro:
        'splitlab° is published by hellocelia (contact@hellocelia.fr). Use of the app is governed by Apple’s standard licence agreement, completed by the terms below.',
      eula: 'Apple’s standard licence agreement (EULA)',
      sections: [
        {
          h: 'The splitlab° Pro subscription',
          p: [
            'Two plans: yearly, with a 7-day free trial for new subscribers, or monthly, with no trial. The price is shown in the app, in your currency, before any purchase.',
            'Payment is charged to your Apple account when you confirm the purchase, or when the free trial ends. The subscription renews automatically unless you cancel it at least 24 hours before the end of the current period.',
            'You can manage or cancel your subscription any time in your iPhone settings (your name › Subscriptions), or in the app (Settings › Subscription). Any unused part of a free trial is lost when you buy a subscription.',
            'Refunds are handled by Apple, at reportaproblem.apple.com.',
          ],
        },
        {
          h: 'Your health',
          p: [
            'splitlab° does not replace medical advice. Stretch to a feeling of tension, never to pain, without bouncing, and never let anyone push you deeper. If you feel pain, have an injury or are unsure, ask a doctor or physical therapist before going on.',
            'You remain responsible for your practice and for listening to your body. Stop as soon as sharp pain appears.',
          ],
        },
        {
          h: 'The measure',
          p: ['The angle is an estimate computed from a photo. It varies by about 2° from one photo to the next and has no medical value.'],
        },
        {
          h: 'The app',
          p: [
            'The texts, drawings, animations and code of splitlab° belong to hellocelia. We do our best to keep the app running without interruption, but cannot guarantee it.',
            'These terms may change; the date at the top of the page shows the latest version. They are governed by French law.',
          ],
        },
      ],
    },
    support: {
      title: 'support',
      description: 'A question about splitlab°? Cancel or restore a subscription, get a good measure, deal with pain: the answers, and how to reach us.',
      intro: 'If you have a question or a problem with the app, write to us and we’ll answer.',
      contact: 'Write to us',
      faqTitle: 'frequent questions',
      faq: [
        {
          q: 'How do I cancel my subscription?',
          a: 'In your iPhone settings: tap your name, then Subscriptions, then splitlab°, then Cancel Subscription. You can also go through the app: Settings › Subscription › Manage subscription. Cancel at least 24 hours before the renewal date.',
        },
        {
          q: 'I have a new iPhone: how do I get my subscription back?',
          a: 'Sign in with the same Apple ID, open the app, then Settings › Subscription › Restore purchases.',
        },
        {
          q: 'The measure failed, or the angle looks wrong.',
          a: 'Set the phone on the floor or against something, 2 to 3 metres away, and wait for the “Phone straight” chip. Keep your whole body in the frame, in good light, with close-fitting clothes. A measure varies by about 2° from photo to photo, so compare the trend over several weeks instead.',
        },
        {
          q: 'It hurts during a session.',
          a: 'Tap “It hurts”. Sharp or stabbing pain: stop for today, the session still counts. Just discomfort: keep going, but not as deep. If the pain comes back, take a break and ask a doctor or physical therapist.',
        },
        {
          q: 'Are my photos sent anywhere?',
          a: 'No. They stay on your phone and are analysed there. You can erase them in Settings › Photos; your angles are kept.',
        },
        { q: 'How do I get a refund?', a: 'Purchases go through Apple: ask at reportaproblem.apple.com.' },
        { q: 'Which devices does splitlab° run on?', a: 'iPhone, with iOS 17 or later.' },
      ],
    },
  },
};
