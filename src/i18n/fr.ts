// Français. The wording follows the app (splits-tracker/src/i18n/fr.json). Note the French names: « facial » is the
// middle split (legs to the sides), « latéral » the front split, as in the app.
export const fr = {
  meta: {
    title: 'App grand écart : mesure ton angle et progresse · splitlab°',
    description:
      'Mesure ton grand écart sur une photo, puis gagne des degrés avec des séances de 10 minutes guidées à la voix. Grand écart facial ou latéral, sans matériel. App iPhone.',
  },
  nav: { skip: 'Aller au contenu', guides: 'Guides', language: 'Langue', home: 'Accueil' },
  store: { soon: 'Bientôt sur', live: 'Télécharger dans', where: 'l’App Store' },
  hero: {
    title: 'mesure ton grand écart. gagne des degrés.',
    body: 'Une photo pour connaître ton angle, puis des séances guidées pour le faire grandir, degré après degré.',
    note: 'iPhone · 7 jours offerts',
    alt: 'Une femme en grand écart latéral sur un tapis, chez elle, son téléphone posé contre le mur ; l’app a tracé ses jambes et mesuré l’angle',
    phone: 'Téléphone au sol',
  },
  screens: {
    measure: 'L’écran de mesure de l’app : la photo, les jambes tracées et l’angle',
    home: 'L’accueil de l’app : ton angle et la séance du jour',
    session: 'Une séance en cours : le personnage montre l’exercice',
    compare: 'L’écran avant / après : deux mesures et les degrés gagnés',
  },
  photo: {
    title: 'une photo, ton angle au degré près',
    body: 'Pose ton téléphone par terre et descends en grand écart : l’app trace tes jambes et mesure l’angle. Elle te dit aussi ce qui fausse la mesure.',
    level: 'Téléphone droit',
  },
  see: {
    title: 'chaque degré gagné, tu le vois',
    body: 'Une mesure par semaine, à froid, avant la séance, pour comparer ce qui se compare. Ton plan s’ajuste et ta courbe monte.',
    spread:
      'Deux photos de la même position ne donnent jamais exactement le même angle : la mesure varie d’environ 2°, alors regarde plutôt la tendance sur plusieurs semaines.',
  },
  method: {
    title: 's’étirer avec une méthode',
    alone: 'Au feeling',
    aloneBar: 'Tenir et attendre',
    with: 'Avec splitlab°',
    withBar: 'Contracter, relâcher, mesurer',
    why: 'Contracter le muscle puis le relâcher l’aide à céder plus loin qu’une posture tenue sans rien faire, et ta mesure de la semaine te dit si ça marche.',
    chart: 'Schéma : la méthode avance plus loin que l’étirement au feeling',
  },
  session: {
    title: 'chaque séance, guidée à la voix',
    body: 'Cinq minutes debout pour la première, dix ensuite, sans matériel. Tu suis le dessin, la voix te dit quand tenir, respirer et changer de jambe.',
  },
  exercises: {
    halfSplit_A: 'Demi-grand écart',
    lowLunge_A: 'Fente basse',
    frog_A: 'Grenouille',
    horseStance_A: 'Cavalier',
    butterfly: 'Papillon doux',
    straddleFold_A: 'Écart assis, buste penché',
  },
  goals: {
    middle: { name: 'Grand écart facial', sub: 'Une jambe de chaque côté' },
    front: { name: 'Grand écart latéral', sub: 'Une jambe devant, l’autre derrière' },
  },
  plan: {
    title: 'tes 4 semaines',
    body: '5 séances par semaine, 10 minutes, sans matériel. Ton plan part de ton angle, de ton sport et de là où ça bloque, puis s’adapte à tes progrès.',
    phases: [
      { when: 'Sem. 1', what: 'Ton système nerveux lâche prise' },
      { when: 'Sem. 2–3', what: 'Tu gagnes de l’amplitude' },
      { when: 'Sem. 4', what: 'Tu la tiens avec de la force' },
    ],
  },
  privacy: { title: '0 photo envoyée', body: 'La photo et tes mesures restent sur ton téléphone. L’app n’affiche aucune pub et ne te piste pas.' },
  footer: { privacy: 'Confidentialité', terms: 'Conditions', support: 'Support', guides: 'Guides', by: 'Une app de hellocelia' },
  guidesIndex: {
    title: 'guides du grand écart',
    description: 'Comment faire le grand écart, ce que 30 jours peuvent changer, comment mesurer ton angle : des guides courts, par splitlab°.',
    lede: 'Des guides courts pour avancer vers ton grand écart sans te faire mal.',
  },
  guide: {
    updated: 'Mis à jour le',
    ctaTitle: 'mesure ton angle, puis fais-le grandir',
    ctaBody: 'splitlab° mesure ton grand écart sur une photo et te guide à la voix, 10 minutes par jour.',
    more: 'Les autres guides',
    back: 'Tous les guides',
    reading: 'min de lecture',
  },
  notFound: { title: 'page introuvable', body: 'Cette page n’existe pas, ou plus.', home: 'Retour à l’accueil' },
  legal: {
    updated: 'Mise à jour : 17 décembre 2026',
    privacy: {
      title: 'confidentialité',
      description: 'Ce que splitlab° fait de tes données : tes photos et tes mesures restent sur ton téléphone, seules des statistiques anonymes sont envoyées.',
      intro:
        'splitlab° est une app iPhone éditée par hellocelia. En bref : tes photos et tes mesures restent sur ton téléphone. Nous recevons seulement des statistiques d’usage anonymes et l’état de ton abonnement.',
      sections: [
        {
          h: 'Ce qui reste sur ton téléphone',
          p: [
            'Les photos prises pour mesurer ton grand écart, les angles mesurés, tes réponses au questionnaire de départ (écart visé, sport, zones sensibles), l’historique de tes séances et tes réglages sont enregistrés uniquement sur ton iPhone. Ils ne nous sont jamais envoyés.',
            'La photo est analysée sur le téléphone lui-même : la détection de la posture et le calcul de l’angle ne passent par aucun serveur.',
            'Si la sauvegarde iCloud est activée sur ton iPhone, ces données font partie de la sauvegarde de ton appareil gérée par Apple. Nous n’y avons pas accès.',
            'Quand tu enregistres une image dans Photos ou que tu la partages, l’app écrit seulement cette image. Elle ne lit rien d’autre dans ta photothèque.',
          ],
        },
        {
          h: 'Les statistiques d’usage anonymes',
          p: [
            'Pour comprendre ce qui marche et améliorer l’app, splitlab° envoie des statistiques d’usage à PostHog, sur des serveurs situés dans l’Union européenne.',
            'Elles sont rattachées à un identifiant aléatoire créé à l’installation, qui n’est lié ni à ton nom, ni à ton e-mail, ni à ton identifiant Apple. Elles comprennent les écrans ouverts, les étapes du parcours de départ, le début et la fin des séances, l’angle mesuré et sa fiabilité, les zones de douleur signalées, les événements d’abonnement, ainsi que le modèle d’iPhone, la version d’iOS, la version de l’app et la langue.',
            'Elles ne contiennent jamais de photo, de coordonnées de ton corps ni ton âge exact. Il n’y a pas d’enregistrement de l’écran. Comme pour tout service en ligne, PostHog reçoit l’adresse IP au moment de l’envoi.',
            'Base légale : notre intérêt légitime à faire fonctionner et à améliorer l’app (article 6.1.f du RGPD).',
          ],
        },
        {
          h: 'Ton abonnement',
          p: [
            'Les paiements sont traités par Apple. Nous ne voyons jamais tes coordonnées bancaires.',
            'Pour savoir si ton abonnement est actif, l’app utilise RevenueCat, qui reçoit le même identifiant aléatoire, ton historique d’achat et l’état de ton abonnement. RevenueCat est une société américaine ; ce transfert est encadré par les garanties prévues par le RGPD.',
          ],
        },
        {
          h: 'Caméra et notifications',
          p: [
            'La caméra sert uniquement à mesurer ton angle. Les rappels de séance sont des notifications programmées sur ton téléphone : aucun serveur ne t’envoie de message.',
          ],
        },
        {
          h: 'Ce que nous ne faisons pas',
          p: ['Pas de publicité, pas de pistage entre apps ou sites, pas de revente de données, pas de compte à créer.'],
        },
        {
          h: 'Combien de temps',
          p: [
            'Les données sur ton téléphone restent jusqu’à ce que tu les effaces ou que tu supprimes l’app. Les statistiques d’usage sont conservées au plus 24 mois.',
          ],
        },
        {
          h: 'Effacer tes données et tes droits',
          p: [
            'Pour effacer tes photos : dans l’app, Réglages › Photos › Supprimer toutes les photos (tes angles sont gardés). Pour tout effacer : supprime l’app de ton iPhone.',
            'Tu peux demander l’accès, la correction ou l’effacement des données qui te concernent, ou t’opposer à leur traitement, en écrivant à contact@hellocelia.fr. Comme les statistiques sont anonymes, nous ne pouvons les retrouver qu’avec l’aide de ton identifiant. Tu peux aussi saisir la CNIL (cnil.fr).',
          ],
        },
        {
          h: 'Enfants',
          p: ['splitlab° ne s’adresse pas spécifiquement aux enfants. Pour un enfant, l’accord et l’accompagnement d’un parent sont nécessaires.'],
        },
        {
          h: 'Changements et contact',
          p: [
            'Si cette politique change, la date en haut de la page change aussi. Pour toute question : hellocelia, contact@hellocelia.fr.',
          ],
        },
      ],
    },
    terms: {
      title: 'conditions d’utilisation',
      description: 'Les conditions d’utilisation de splitlab° et de l’abonnement splitlab° Pro.',
      intro:
        'splitlab° est éditée par hellocelia (contact@hellocelia.fr). L’utilisation de l’app est régie par le contrat de licence standard d’Apple, complété par les conditions ci-dessous.',
      eula: 'Contrat de licence standard d’Apple (EULA)',
      sections: [
        {
          h: 'L’abonnement splitlab° Pro',
          p: [
            'Deux formules : annuelle, avec 7 jours d’essai gratuit pour les nouveaux abonnés, ou mensuelle, sans essai. Le prix est affiché dans l’app, dans ta devise, avant tout achat.',
            'Le paiement est débité sur ton compte Apple à la confirmation de l’achat, ou à la fin de l’essai gratuit. L’abonnement se renouvelle automatiquement, sauf si tu l’annules au moins 24 heures avant la fin de la période en cours.',
            'Tu peux gérer ou annuler ton abonnement à tout moment dans les réglages de ton iPhone (ton nom › Abonnements), ou dans l’app (Réglages › Abonnement). La partie inutilisée d’un essai gratuit est perdue à l’achat d’un abonnement.',
            'Les remboursements sont gérés par Apple, sur reportaproblem.apple.com.',
          ],
        },
        {
          h: 'Ta santé',
          p: [
            'splitlab° ne remplace pas un avis médical. Étire-toi jusqu’à une tension, jamais jusqu’à la douleur, sans rebonds, et ne laisse personne forcer pour toi. En cas de douleur, de blessure ou de doute, demande l’avis d’un médecin ou d’un kiné avant de continuer.',
            'Tu restes responsable de ta pratique et de l’écoute de ton corps. Arrête-toi dès qu’une douleur vive apparaît.',
          ],
        },
        {
          h: 'La mesure',
          p: [
            'L’angle est une estimation calculée sur une photo. Il varie d’environ 2° d’une photo à l’autre et n’a pas de valeur médicale.',
          ],
        },
        {
          h: 'L’app',
          p: [
            'Les textes, dessins, animations et le code de splitlab° appartiennent à hellocelia. Nous faisons de notre mieux pour que l’app fonctionne sans interruption, sans pouvoir le garantir.',
            'Ces conditions peuvent évoluer ; la date en haut de la page indique la dernière version. Elles sont soumises au droit français.',
          ],
        },
      ],
    },
    support: {
      title: 'support',
      description: 'Une question sur splitlab° ? Annuler ou restaurer un abonnement, réussir ta mesure, gérer une douleur : les réponses, et comment nous écrire.',
      intro: 'Pour une question ou un souci avec l’app, écris-nous : on te répond.',
      contact: 'Nous écrire',
      faqTitle: 'questions fréquentes',
      faq: [
        {
          q: 'Comment annuler mon abonnement ?',
          a: 'Dans les réglages de ton iPhone : touche ton nom, puis Abonnements, puis splitlab°, puis Annuler l’abonnement. Tu peux aussi passer par l’app : Réglages › Abonnement › Gérer l’abonnement. Annule au moins 24 heures avant la date de renouvellement.',
        },
        {
          q: 'J’ai changé d’iPhone : comment retrouver mon abonnement ?',
          a: 'Connecte-toi avec le même identifiant Apple, ouvre l’app, puis Réglages › Abonnement › Restaurer les achats.',
        },
        {
          q: 'La mesure a échoué ou l’angle me semble faux.',
          a: 'Pose le téléphone au sol ou contre un objet, à 2 ou 3 mètres, et attends que la puce « Téléphone droit » s’affiche. Mets tout ton corps dans le cadre, avec une bonne lumière et une tenue près du corps. La mesure varie d’environ 2° d’une photo à l’autre, donc compare plutôt la tendance sur plusieurs semaines.',
        },
        {
          q: 'J’ai mal pendant une séance.',
          a: 'Touche « Ça fait mal ». Une douleur vive ou qui pique : arrête pour aujourd’hui, la séance compte quand même. Une simple gêne : continue, moins loin. Si la douleur revient, fais une pause et demande l’avis d’un médecin ou d’un kiné.',
        },
        {
          q: 'Mes photos sont-elles envoyées quelque part ?',
          a: 'Non. Elles restent sur ton téléphone et sont analysées sur place. Tu peux les effacer dans Réglages › Photos ; tes angles sont gardés.',
        },
        {
          q: 'Comment être remboursé ?',
          a: 'Les achats passent par Apple : fais ta demande sur reportaproblem.apple.com.',
        },
        {
          q: 'Sur quels appareils fonctionne splitlab° ?',
          a: 'Sur iPhone, avec iOS 17 ou plus récent.',
        },
      ],
    },
  },
};
