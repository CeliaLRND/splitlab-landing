import type { fr } from './fr';

// Italiano. Wording follows the app (splits-tracker/src/i18n/it.json): tu, titoli in minuscolo. In Italian the middle
// split is « spaccata frontale » and the front split « spaccata sagittale », as in the app.
export const it: typeof fr = {
  meta: {
    title: 'App per la spaccata: misura e guadagna gradi · splitlab°',
    description:
      'Misura la tua spaccata con una foto, poi guadagna gradi con sessioni di 10 minuti guidate dalla voce. Spaccata frontale o sagittale, senza attrezzi. App per iPhone.',
  },
  nav: { skip: 'Vai al contenuto', guides: 'Guide', language: 'Lingua', home: 'Home' },
  store: { soon: 'Presto su', live: 'Scarica su', where: 'App Store' },
  hero: {
    title: 'misura la tua spaccata. guadagna gradi.',
    body: 'Una foto per conoscere il tuo angolo, poi sessioni guidate per farlo crescere, grado dopo grado.',
    note: 'iPhone · 7 giorni gratis',
    alt: 'Una donna in spaccata sagittale su un tappetino, a casa, con il telefono appoggiato al muro; l’app ha tracciato le gambe e misurato l’angolo',
    phone: 'Telefono a terra',
  },
  screens: {
    measure: 'La schermata di misurazione: la foto, le gambe tracciate e l’angolo',
    home: 'La home dell’app: il tuo angolo e la sessione del giorno',
    session: 'Una sessione in corso: il personaggio mostra l’esercizio',
    compare: 'La schermata prima/dopo: due misurazioni e i gradi guadagnati',
  },
  photo: {
    title: 'una foto, il tuo angolo al grado',
    body: 'Appoggia il telefono a terra e scendi in spaccata: l’app traccia le tue gambe e misura l’angolo. Ti dice anche cosa falsa la misurazione.',
    level: 'Telefono dritto',
  },
  see: {
    title: 'ogni grado guadagnato lo vedi',
    body: 'Una misurazione a settimana, a freddo, prima della sessione, per confrontare dati confrontabili. Il tuo piano si adatta e la tua curva sale.',
    spread: 'Due foto della stessa posizione non danno mai esattamente lo stesso angolo: la misura varia di circa 2°, quindi guarda piuttosto la tendenza su più settimane.',
  },
  method: {
    title: 'allungarsi con un metodo',
    alone: 'A sensazione',
    aloneBar: 'Tenere e aspettare',
    with: 'Con splitlab°',
    withBar: 'Contrarre, rilasciare, misurare',
    why: 'Contrarre il muscolo e poi rilasciarlo lo aiuta a cedere più di una posizione tenuta senza fare nulla, e la misurazione della settimana ti dice se funziona.',
    chart: 'Schema: il metodo va più lontano dell’allungamento a sensazione',
  },
  session: {
    title: 'ogni sessione, guidata dalla voce',
    body: 'Cinque minuti in piedi per la prima, dieci per le successive, senza attrezzi. Segui il disegno, la voce ti dice quando tenere, respirare e cambiare gamba.',
  },
  exercises: {
    halfSplit_A: 'Mezza spaccata',
    lowLunge_A: 'Affondo basso',
    frog_A: 'Rana',
    horseStance_A: 'Squat sumo',
    butterfly: 'Farfalla morbida',
    straddleFold_A: 'Divaricata in avanti',
  },
  goals: {
    middle: { name: 'Spaccata frontale', sub: 'Una gamba per lato' },
    front: { name: 'Spaccata sagittale', sub: 'Una gamba davanti, l’altra dietro' },
  },
  plan: {
    title: 'le tue 4 settimane',
    body: '5 sessioni a settimana, 10 minuti, senza attrezzi. Il tuo piano parte dal tuo angolo, dal tuo sport e da dove senti più rigidità, poi si adatta ai tuoi progressi.',
    phases: [
      { when: 'Sett. 1', what: 'Il tuo sistema nervoso molla la presa' },
      { when: 'Sett. 2–3', what: 'Guadagni ampiezza' },
      { when: 'Sett. 4', what: 'La tieni con la forza' },
    ],
  },
  privacy: { title: '0 foto inviate', body: 'La foto e le tue misurazioni restano sul tuo telefono. L’app non mostra pubblicità e non ti traccia.' },
  footer: { privacy: 'Privacy', terms: 'Condizioni', support: 'Assistenza', guides: 'Guide', by: 'Un’app di hellocelia' },
  guidesIndex: {
    title: 'guide alla spaccata',
    description: 'Come fare la spaccata, cosa possono cambiare 30 giorni, come misurare il tuo angolo: guide brevi di splitlab°.',
    lede: 'Guide brevi per avvicinarti alla spaccata senza farti male.',
  },
  guide: {
    updated: 'Aggiornato il',
    ctaTitle: 'misura il tuo angolo, poi fallo crescere',
    ctaBody: 'splitlab° misura la tua spaccata con una foto e ti guida con la voce, 10 minuti al giorno.',
    more: 'Altre guide',
    back: 'Tutte le guide',
    reading: 'min di lettura',
  },
  notFound: { title: 'pagina non trovata', body: 'Questa pagina non esiste, o non esiste più.', home: 'Torna alla home' },
  legal: {
    updated: 'Aggiornamento: 17 dicembre 2026',
    privacy: {
      title: 'privacy',
      description: 'Cosa fa splitlab° con i tuoi dati: foto e misurazioni restano sul telefono, vengono inviate solo statistiche anonime.',
      intro:
        'splitlab° è un’app per iPhone pubblicata da hellocelia. In breve: le tue foto e le tue misurazioni restano sul telefono. Riceviamo solo statistiche d’uso anonime e lo stato del tuo abbonamento.',
      sections: [
        {
          h: 'Cosa resta sul tuo telefono',
          p: [
            'Le foto scattate per misurare la spaccata, gli angoli misurati, le tue risposte alle domande iniziali (spaccata scelta, sport, zone sensibili), lo storico delle sessioni e le impostazioni sono salvati solo sul tuo iPhone. Non ci vengono mai inviati.',
            'La foto viene analizzata sul telefono stesso: il riconoscimento della postura e il calcolo dell’angolo non passano da alcun server.',
            'Se il backup di iCloud è attivo, questi dati fanno parte del backup del dispositivo gestito da Apple. Noi non vi abbiamo accesso.',
            'Quando salvi un’immagine in Foto o la condividi, l’app scrive solo quell’immagine. Non legge nient’altro dalla tua libreria.',
          ],
        },
        {
          h: 'Statistiche d’uso anonime',
          p: [
            'Per capire cosa funziona e migliorare l’app, splitlab° invia statistiche d’uso a PostHog, su server situati nell’Unione europea.',
            'Sono legate a un identificativo casuale creato all’installazione, non collegato al tuo nome, alla tua e-mail né al tuo ID Apple. Comprendono le schermate aperte, i passaggi delle domande iniziali, l’inizio e la fine delle sessioni, l’angolo misurato e la sua affidabilità, le zone di dolore segnalate, gli eventi dell’abbonamento, oltre al modello di iPhone, alla versione di iOS, alla versione dell’app e alla lingua.',
            'Non contengono mai foto, coordinate del tuo corpo né la tua età esatta. Lo schermo non viene registrato. Come per ogni servizio online, PostHog riceve l’indirizzo IP al momento dell’invio.',
            'Base giuridica: il nostro legittimo interesse a far funzionare e migliorare l’app (art. 6, par. 1, lett. f del GDPR).',
          ],
        },
        {
          h: 'Il tuo abbonamento',
          p: [
            'I pagamenti sono gestiti da Apple. Non vediamo mai i tuoi dati di pagamento.',
            'Per sapere se il tuo abbonamento è attivo, l’app usa RevenueCat, che riceve lo stesso identificativo casuale, lo storico degli acquisti e lo stato dell’abbonamento. RevenueCat è una società statunitense; questo trasferimento è coperto dalle garanzie previste dal GDPR.',
          ],
        },
        {
          h: 'Fotocamera e notifiche',
          p: [
            'La fotocamera serve solo a misurare il tuo angolo. I promemoria delle sessioni sono notifiche programmate sul telefono: nessun server ti invia messaggi.',
          ],
        },
        { h: 'Cosa non facciamo', p: ['Niente pubblicità, niente tracciamento tra app o siti, nessuna vendita di dati, nessun account da creare.'] },
        {
          h: 'Per quanto tempo',
          p: ['I dati sul telefono restano finché non li cancelli o non elimini l’app. Le statistiche d’uso sono conservate al massimo 24 mesi.'],
        },
        {
          h: 'Cancellare i dati e i tuoi diritti',
          p: [
            'Per cancellare le foto: nell’app, Impostazioni › Foto › Elimina tutte le foto (i tuoi angoli restano). Per cancellare tutto: elimina l’app dal tuo iPhone.',
            'Puoi chiedere l’accesso, la rettifica o la cancellazione dei dati che ti riguardano, oppure opporti al loro trattamento, scrivendo a contact@hellocelia.fr. Poiché le statistiche sono anonime, possiamo ritrovarle solo con il tuo identificativo. Puoi anche presentare reclamo a un’autorità di controllo (in Francia la CNIL, in Italia il Garante privacy).',
          ],
        },
        { h: 'Minori', p: ['splitlab° non è pensata specificamente per i bambini. Un minore ha bisogno del consenso e dell’accompagnamento di un genitore.'] },
        {
          h: 'Modifiche e contatti',
          p: ['Se questa informativa cambia, cambia anche la data in cima alla pagina. Per qualsiasi domanda: hellocelia, contact@hellocelia.fr.'],
        },
      ],
    },
    terms: {
      title: 'condizioni d’uso',
      description: 'Le condizioni d’uso di splitlab° e dell’abbonamento splitlab° Pro.',
      intro:
        'splitlab° è pubblicata da hellocelia (contact@hellocelia.fr). L’uso dell’app è regolato dal contratto di licenza standard di Apple, integrato dalle condizioni seguenti.',
      eula: 'Contratto di licenza standard di Apple (EULA)',
      sections: [
        {
          h: 'L’abbonamento splitlab° Pro',
          p: [
            'Due formule: annuale, con 7 giorni di prova gratuita per i nuovi abbonati, o mensile, senza prova. Il prezzo è mostrato nell’app, nella tua valuta, prima di ogni acquisto.',
            'Il pagamento viene addebitato sul tuo account Apple alla conferma dell’acquisto, o alla fine della prova gratuita. L’abbonamento si rinnova automaticamente, a meno che tu non lo annulli almeno 24 ore prima della fine del periodo in corso.',
            'Puoi gestire o annullare l’abbonamento in qualsiasi momento nelle impostazioni dell’iPhone (il tuo nome › Abbonamenti) o nell’app (Impostazioni › Abbonamento). La parte non usata di una prova gratuita si perde all’acquisto di un abbonamento.',
            'I rimborsi sono gestiti da Apple, su reportaproblem.apple.com.',
          ],
        },
        {
          h: 'La tua salute',
          p: [
            'splitlab° non sostituisce il parere di un medico. Allungati fino a sentire tensione, mai fino al dolore, senza molleggiare, e non lasciare che qualcuno ti spinga. In caso di dolore, infortunio o dubbio, chiedi a un medico o a un fisioterapista prima di continuare.',
            'Resti responsabile della tua pratica e dell’ascolto del tuo corpo. Fermati appena compare un dolore acuto.',
          ],
        },
        {
          h: 'La misurazione',
          p: ['L’angolo è una stima calcolata da una foto. Varia di circa 2° da una foto all’altra e non ha valore medico.'],
        },
        {
          h: 'L’app',
          p: [
            'Testi, disegni, animazioni e codice di splitlab° appartengono a hellocelia. Facciamo del nostro meglio perché l’app funzioni senza interruzioni, senza poterlo garantire.',
            'Queste condizioni possono cambiare; la data in cima alla pagina indica l’ultima versione. Sono regolate dal diritto francese.',
          ],
        },
      ],
    },
    support: {
      title: 'assistenza',
      description: 'Una domanda su splitlab°? Annullare o ripristinare un abbonamento, misurare bene, gestire il dolore: le risposte e come scriverci.',
      intro: 'Per una domanda o un problema con l’app, scrivici: ti rispondiamo.',
      contact: 'Scrivici',
      faqTitle: 'domande frequenti',
      faq: [
        {
          q: 'Come annullo l’abbonamento?',
          a: 'Nelle impostazioni dell’iPhone: tocca il tuo nome, poi Abbonamenti, poi splitlab°, poi Annulla abbonamento. Puoi anche passare dall’app: Impostazioni › Abbonamento › Gestisci l’abbonamento. Annulla almeno 24 ore prima della data di rinnovo.',
        },
        {
          q: 'Ho cambiato iPhone: come recupero l’abbonamento?',
          a: 'Accedi con lo stesso ID Apple, apri l’app, poi Impostazioni › Abbonamento › Ripristina gli acquisti.',
        },
        {
          q: 'La misurazione non è riuscita o l’angolo sembra sbagliato.',
          a: 'Appoggia il telefono a terra o contro un oggetto, a 2 o 3 metri, e aspetta che compaia «Telefono dritto». Tieni tutto il corpo nell’inquadratura, con una buona luce e abiti aderenti. La misura varia di circa 2° da una foto all’altra, quindi confronta piuttosto la tendenza su più settimane.',
        },
        {
          q: 'Sento dolore durante una sessione.',
          a: 'Tocca «Fa male». Un dolore acuto o pungente: fermati per oggi, la sessione conta comunque. Un semplice fastidio: continua, ma scendi meno. Se il dolore torna, fai una pausa e chiedi a un medico o a un fisioterapista.',
        },
        {
          q: 'Le mie foto vengono inviate da qualche parte?',
          a: 'No. Restano sul telefono e vengono analizzate lì. Puoi cancellarle in Impostazioni › Foto; i tuoi angoli restano.',
        },
        { q: 'Come ottengo un rimborso?', a: 'Gli acquisti passano da Apple: fai richiesta su reportaproblem.apple.com.' },
        { q: 'Su quali dispositivi funziona splitlab°?', a: 'Su iPhone, con iOS 17 o successivo.' },
      ],
    },
  },
};
