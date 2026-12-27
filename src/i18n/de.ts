import type { fr } from './fr';

// Deutsch. Wording follows the app (splits-tracker/src/i18n/de.json): du, kleingeschriebene Titel.
export const de: typeof fr = {
  meta: {
    title: 'Spagat-App: miss deinen Winkel, hol dir mehr Grad · splitlab°',
    description:
      'Miss deinen Spagat mit einem Foto und hol dir mehr Grad mit 10-Minuten-Einheiten mit Sprachanleitung. Frontspagat oder Seitspagat, ohne Ausrüstung. iPhone-App.',
  },
  nav: { skip: 'Zum Inhalt', guides: 'Ratgeber', language: 'Sprache', home: 'Start' },
  store: { soon: 'Bald im', live: 'Laden im', where: 'App Store' },
  hero: {
    title: 'miss deinen Spagat. hol dir mehr Grad.',
    body: 'Ein Foto zeigt dir deinen Winkel, geführte Einheiten lassen ihn wachsen, Grad für Grad.',
    note: 'iPhone · 7 Tage gratis',
    alt: 'Eine Frau im Frontspagat auf einer Matte zu Hause, ihr Handy lehnt an der Wand; die App hat ihre Beine nachgezogen und den Winkel gemessen',
    phone: 'Handy auf dem Boden',
  },
  screens: {
    measure: 'Der Messbildschirm der App: das Foto, die nachgezogenen Beine und der Winkel',
    home: 'Der Startbildschirm der App: dein Winkel und die Einheit des Tages',
    session: 'Eine laufende Einheit: Die Figur zeigt die Übung',
    compare: 'Der Vorher-nachher-Bildschirm: zwei Messungen und die gewonnenen Grad',
  },
  photo: {
    title: 'ein Foto, dein Winkel aufs Grad genau',
    body: 'Leg dein Handy auf den Boden und geh in den Spagat: Die App zeichnet deine Beine nach und misst den Winkel. Sie sagt dir auch, was die Messung verfälscht.',
    level: 'Handy gerade',
  },
  see: {
    title: 'jedes gewonnene Grad siehst du',
    body: 'Eine Messung pro Woche, ohne Aufwärmen, vor der Einheit, damit sich die Werte vergleichen lassen. Dein Plan passt sich an, deine Kurve steigt.',
    spread: 'Zwei Fotos derselben Position ergeben nie genau denselben Winkel: Die Messung schwankt um etwa 2°, deshalb schau lieber auf den Trend über mehrere Wochen.',
  },
  method: {
    title: 'dehnen mit Methode',
    alone: 'Nach Gefühl',
    aloneBar: 'Halten und warten',
    with: 'Mit splitlab°',
    withBar: 'Anspannen, entspannen, messen',
    why: 'Wenn du einen Muskel anspannst und dann entspannst, gibt er weiter nach als bei einer Dehnung, die du nur hältst, und deine wöchentliche Messung zeigt dir, ob es funktioniert.',
    chart: 'Schema: Die Methode bringt dich weiter als Dehnen nach Gefühl',
  },
  session: {
    title: 'jede Einheit mit Sprachanleitung',
    body: 'Fünf Minuten im Stehen beim ersten Mal, danach zehn, ohne Ausrüstung. Du folgst der Zeichnung, die Stimme sagt dir, wann du halten, atmen und das Bein wechseln sollst.',
  },
  exercises: {
    halfSplit_A: 'Halber Spagat',
    lowLunge_A: 'Tiefer Ausfallschritt',
    frog_A: 'Frosch',
    horseStance_A: 'Tiefe Sumo-Kniebeuge',
    butterfly: 'Sanfter Schmetterling',
    straddleFold_A: 'Grätschsitz mit Vorbeuge',
  },
  goals: {
    middle: { name: 'Seitspagat', sub: 'Ein Bein auf jeder Seite' },
    front: { name: 'Frontspagat', sub: 'Ein Bein vorn, das andere hinten' },
  },
  plan: {
    title: 'deine 4 Wochen',
    body: '5 Einheiten pro Woche, 10 Minuten, ohne Ausrüstung. Dein Plan geht von deinem Winkel, deinem Sport und deinen festen Stellen aus und passt sich deinen Fortschritten an.',
    phases: [
      { when: 'Woche 1', what: 'Dein Nervensystem lässt los' },
      { when: 'Woche 2–3', what: 'Du gewinnst Bewegungsumfang' },
      { when: 'Woche 4', what: 'Du hältst ihn mit Kraft' },
    ],
  },
  privacy: { title: '0 Fotos hochgeladen', body: 'Das Foto und deine Messungen bleiben auf deinem Handy. Die App zeigt keine Werbung und trackt dich nicht.' },
  footer: { privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', support: 'Support', guides: 'Ratgeber', by: 'Eine App von hellocelia' },
  guidesIndex: {
    title: 'Spagat-Ratgeber',
    description: 'Spagat lernen, was 30 Tage verändern können, wie du deinen Winkel misst: kurze Ratgeber von splitlab°.',
    lede: 'Kurze Ratgeber, die dich deinem Spagat näherbringen, ohne dass du dir wehtust.',
  },
  guide: {
    updated: 'Aktualisiert am',
    ctaTitle: 'miss deinen Winkel und lass ihn wachsen',
    ctaBody: 'splitlab° misst deinen Spagat mit einem Foto und führt dich per Stimme, 10 Minuten am Tag.',
    more: 'Weitere Ratgeber',
    back: 'Alle Ratgeber',
    reading: 'Min. Lesezeit',
  },
  notFound: { title: 'Seite nicht gefunden', body: 'Diese Seite gibt es nicht oder nicht mehr.', home: 'Zur Startseite' },
  legal: {
    updated: 'Stand: 17. Dezember 2026',
    privacy: {
      title: 'Datenschutz',
      description: 'Was splitlab° mit deinen Daten macht: Fotos und Messungen bleiben auf deinem Handy, nur anonyme Statistiken werden gesendet.',
      intro:
        'splitlab° ist eine iPhone-App von hellocelia. Kurz gesagt: Deine Fotos und Messungen bleiben auf deinem Handy. Wir erhalten nur anonyme Nutzungsstatistiken und den Status deines Abos.',
      sections: [
        {
          h: 'Was auf deinem Handy bleibt',
          p: [
            'Die Fotos für die Messung deines Spagats, die gemessenen Winkel, deine Antworten auf die Einstiegsfragen (Spagat-Ziel, Sport, empfindliche Stellen), dein Einheitenverlauf und deine Einstellungen werden nur auf deinem iPhone gespeichert. Sie werden nie an uns gesendet.',
            'Das Foto wird direkt auf dem Handy ausgewertet: Die Erkennung deiner Haltung und die Berechnung des Winkels laufen über keinen Server.',
            'Wenn das iCloud-Backup aktiviert ist, sind diese Daten Teil des Geräte-Backups, das Apple verwaltet. Wir haben keinen Zugriff darauf.',
            'Wenn du ein Bild in Fotos speicherst oder teilst, schreibt die App nur dieses Bild. Sie liest nichts anderes aus deiner Mediathek.',
          ],
        },
        {
          h: 'Anonyme Nutzungsstatistiken',
          p: [
            'Um zu verstehen, was funktioniert, und die App zu verbessern, sendet splitlab° Nutzungsstatistiken an PostHog, auf Servern in der Europäischen Union.',
            'Sie hängen an einer zufälligen Kennung, die bei der Installation erzeugt wird und weder mit deinem Namen noch mit deiner E-Mail oder deiner Apple-ID verknüpft ist. Sie umfassen die geöffneten Bildschirme, die Schritte der Einstiegsfragen, Beginn und Ende der Einheiten, den gemessenen Winkel und seine Zuverlässigkeit, gemeldete Schmerzbereiche, Abo-Ereignisse sowie iPhone-Modell, iOS-Version, App-Version und Sprache.',
            'Sie enthalten nie ein Foto, die Koordinaten deines Körpers oder dein genaues Alter. Es gibt keine Bildschirmaufzeichnung. Wie bei jedem Onlinedienst erhält PostHog beim Senden die IP-Adresse.',
            'Rechtsgrundlage: unser berechtigtes Interesse am Betrieb und an der Verbesserung der App (Art. 6 Abs. 1 lit. f DSGVO).',
          ],
        },
        {
          h: 'Dein Abo',
          p: [
            'Zahlungen wickelt Apple ab. Wir sehen nie deine Zahlungsdaten.',
            'Um zu wissen, ob dein Abo aktiv ist, nutzt die App RevenueCat. RevenueCat erhält dieselbe zufällige Kennung, deinen Kaufverlauf und deinen Abo-Status. RevenueCat ist ein US-Unternehmen; diese Übermittlung ist durch die in der DSGVO vorgesehenen Garantien abgesichert.',
          ],
        },
        {
          h: 'Kamera und Mitteilungen',
          p: [
            'Die Kamera dient nur dazu, deinen Winkel zu messen. Erinnerungen an Einheiten sind Mitteilungen, die auf deinem Handy geplant werden: Kein Server schickt dir Nachrichten.',
          ],
        },
        { h: 'Was wir nicht tun', p: ['Keine Werbung, kein Tracking über Apps oder Websites hinweg, kein Verkauf von Daten, kein Konto nötig.'] },
        {
          h: 'Wie lange',
          p: ['Die Daten auf deinem Handy bleiben, bis du sie löschst oder die App entfernst. Nutzungsstatistiken werden höchstens 24 Monate aufbewahrt.'],
        },
        {
          h: 'Daten löschen und deine Rechte',
          p: [
            'Fotos löschen: in der App unter Einstellungen › Fotos › Alle Fotos löschen (deine Winkel bleiben erhalten). Alles löschen: Entferne die App von deinem iPhone.',
            'Du kannst Auskunft, Berichtigung oder Löschung deiner Daten verlangen oder der Verarbeitung widersprechen: Schreib an contact@hellocelia.fr. Da die Statistiken anonym sind, finden wir sie nur mit deiner Kennung. Du kannst dich auch bei einer Datenschutzaufsichtsbehörde beschweren (in Frankreich die CNIL).',
          ],
        },
        { h: 'Kinder', p: ['splitlab° richtet sich nicht speziell an Kinder. Ein Kind braucht die Zustimmung und Begleitung eines Elternteils.'] },
        {
          h: 'Änderungen und Kontakt',
          p: ['Ändert sich diese Erklärung, ändert sich auch das Datum oben auf der Seite. Bei Fragen: hellocelia, contact@hellocelia.fr.'],
        },
      ],
    },
    terms: {
      title: 'Nutzungsbedingungen',
      description: 'Die Nutzungsbedingungen von splitlab° und dem Abo splitlab° Pro.',
      intro:
        'splitlab° wird von hellocelia herausgegeben (contact@hellocelia.fr). Für die Nutzung der App gilt die Standard-Lizenzvereinbarung von Apple, ergänzt durch die folgenden Bedingungen.',
      eula: 'Standard-Lizenzvereinbarung von Apple (EULA)',
      sections: [
        {
          h: 'Das Abo splitlab° Pro',
          p: [
            'Zwei Varianten: jährlich, mit 7 Tagen gratis für neue Abonnenten, oder monatlich, ohne Testzeitraum. Der Preis wird vor jedem Kauf in der App in deiner Währung angezeigt.',
            'Die Zahlung wird bei Bestätigung des Kaufs oder am Ende des Gratis-Tests über deinen Apple-Account abgebucht. Das Abo verlängert sich automatisch, wenn du es nicht mindestens 24 Stunden vor Ende des laufenden Zeitraums kündigst.',
            'Du kannst dein Abo jederzeit in den iPhone-Einstellungen (dein Name › Abonnements) oder in der App (Einstellungen › Abo) verwalten oder kündigen. Ein ungenutzter Rest des Gratis-Tests verfällt beim Kauf eines Abos.',
            'Erstattungen wickelt Apple ab, unter reportaproblem.apple.com.',
          ],
        },
        {
          h: 'Deine Gesundheit',
          p: [
            'splitlab° ersetzt keinen ärztlichen Rat. Dehne dich bis zu einem Spannungsgefühl, nie bis zum Schmerz, ohne Wippen, und lass dich von niemandem tiefer drücken. Bei Schmerzen, einer Verletzung oder im Zweifel frag vor dem Weitermachen einen Arzt oder Physiotherapeuten.',
            'Du bist für dein Training verantwortlich und hörst auf deinen Körper. Hör sofort auf, wenn ein stechender Schmerz auftritt.',
          ],
        },
        {
          h: 'Die Messung',
          p: ['Der Winkel ist eine Schätzung, die aus einem Foto berechnet wird. Er schwankt von Foto zu Foto um etwa 2° und hat keinen medizinischen Wert.'],
        },
        {
          h: 'Die App',
          p: [
            'Texte, Zeichnungen, Animationen und Code von splitlab° gehören hellocelia. Wir tun unser Bestes, damit die App ohne Unterbrechung läuft, können das aber nicht garantieren.',
            'Diese Bedingungen können sich ändern; das Datum oben auf der Seite zeigt die aktuelle Fassung. Es gilt französisches Recht.',
          ],
        },
      ],
    },
    support: {
      title: 'Support',
      description: 'Eine Frage zu splitlab°? Abo kündigen oder wiederherstellen, gut messen, mit Schmerzen umgehen: die Antworten und wie du uns erreichst.',
      intro: 'Bei einer Frage oder einem Problem mit der App schreib uns, wir antworten dir.',
      contact: 'Schreib uns',
      faqTitle: 'häufige Fragen',
      faq: [
        {
          q: 'Wie kündige ich mein Abo?',
          a: 'In den iPhone-Einstellungen: Tippe auf deinen Namen, dann auf Abonnements, dann auf splitlab° und auf Abo kündigen. Oder in der App: Einstellungen › Abo › Abo verwalten. Kündige mindestens 24 Stunden vor dem Verlängerungsdatum.',
        },
        {
          q: 'Ich habe ein neues iPhone: Wie bekomme ich mein Abo zurück?',
          a: 'Melde dich mit derselben Apple-ID an, öffne die App und tippe auf Einstellungen › Abo › Käufe wiederherstellen.',
        },
        {
          q: 'Die Messung ist fehlgeschlagen oder der Winkel wirkt falsch.',
          a: 'Stell das Handy auf den Boden oder lehn es irgendwo an, 2 bis 3 Meter entfernt, und warte, bis „Handy gerade“ erscheint. Dein ganzer Körper muss im Bild sein, bei gutem Licht und in eng anliegender Kleidung. Die Messung schwankt von Foto zu Foto um etwa 2°, vergleich deshalb lieber den Trend über mehrere Wochen.',
        },
        {
          q: 'Es tut während einer Einheit weh.',
          a: 'Tippe auf „Es tut weh“. Ein stechender oder scharfer Schmerz: Hör für heute auf, die Einheit zählt trotzdem. Nur ein leichtes Unbehagen: Mach weiter, aber weniger tief. Kommt der Schmerz wieder, leg eine Pause ein und frag einen Arzt oder Physiotherapeuten.',
        },
        {
          q: 'Werden meine Fotos irgendwohin gesendet?',
          a: 'Nein. Sie bleiben auf deinem Handy und werden dort ausgewertet. Du kannst sie unter Einstellungen › Fotos löschen; deine Winkel bleiben erhalten.',
        },
        { q: 'Wie bekomme ich eine Erstattung?', a: 'Käufe laufen über Apple: Stell deine Anfrage unter reportaproblem.apple.com.' },
        { q: 'Auf welchen Geräten läuft splitlab°?', a: 'Auf dem iPhone, ab iOS 17.' },
      ],
    },
  },
};
