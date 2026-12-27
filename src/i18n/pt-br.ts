import type { fr } from './fr';

// Português do Brasil. Wording follows the app (splits-tracker/src/i18n/pt-BR.json): você, títulos em minúsculas.
// No prices: the App Store shows them in reais.
export const ptBR: typeof fr = {
  meta: {
    title: 'App de espacate: meça seu ângulo e ganhe graus · splitlab°',
    description:
      'Meça seu espacate com uma foto e ganhe graus com sessões de 10 minutos guiadas por voz. Espacate lateral ou frontal, sem equipamento. App para iPhone.',
  },
  nav: { skip: 'Ir para o conteúdo', guides: 'Guias', language: 'Idioma', home: 'Início' },
  store: { soon: 'Em breve na', live: 'Baixar na', where: 'App Store' },
  hero: {
    title: 'meça seu espacate. ganhe graus.',
    body: 'Uma foto para descobrir seu ângulo e sessões guiadas para fazê-lo crescer, grau a grau.',
    note: 'iPhone · 7 dias grátis',
    alt: 'Uma mulher em espacate frontal num tapete, em casa, com o celular apoiado na parede; o app traçou as pernas dela e mediu o ângulo',
    phone: 'Celular no chão',
  },
  screens: {
    measure: 'A tela de medição do app: a foto, as pernas traçadas e o ângulo',
    home: 'A tela inicial do app: seu ângulo e a sessão do dia',
    session: 'Uma sessão em andamento: o personagem mostra o exercício',
    compare: 'A tela antes/depois: duas medições e os graus ganhos',
  },
  photo: {
    title: 'uma foto, seu ângulo grau a grau',
    body: 'Coloque o celular no chão e desça no espacate: o app traça suas pernas e mede o ângulo. Ele também avisa o que distorce a medição.',
    level: 'Celular reto',
  },
  see: {
    title: 'cada grau conquistado, você vê',
    body: 'Uma medição por semana, a frio, antes da sessão, para comparar coisas comparáveis. Seu plano se ajusta e sua curva sobe.',
    spread: 'Duas fotos da mesma posição nunca dão exatamente o mesmo ângulo: a medição varia cerca de 2°, então acompanhe a tendência ao longo de várias semanas.',
  },
  method: {
    title: 'alongar com método',
    alone: 'No instinto',
    aloneBar: 'Segurar e esperar',
    with: 'Com o splitlab°',
    withBar: 'Contrair, relaxar, medir',
    why: 'Contrair o músculo e depois relaxá-lo faz com que ele ceda mais do que numa posição mantida sem fazer nada, e a medição da semana mostra se está funcionando.',
    chart: 'Esquema: o método vai mais longe do que alongar no instinto',
  },
  session: {
    title: 'cada sessão, guiada por voz',
    body: 'Cinco minutos em pé na primeira, dez nas seguintes, sem equipamento. Você segue o desenho, e a voz diz quando manter, respirar e trocar de perna.',
  },
  exercises: {
    halfSplit_A: 'Meio espacate',
    lowLunge_A: 'Avanço baixo',
    frog_A: 'Sapo',
    horseStance_A: 'Agachamento sumô',
    butterfly: 'Borboleta suave',
    straddleFold_A: 'Pernas afastadas, inclinação à frente',
  },
  goals: {
    middle: { name: 'Espacate lateral', sub: 'Uma perna de cada lado' },
    front: { name: 'Espacate frontal', sub: 'Uma perna na frente, a outra atrás' },
  },
  plan: {
    title: 'suas 4 semanas',
    body: '5 sessões por semana, 10 minutos, sem equipamento. Seu plano parte do seu ângulo, do seu esporte e de onde trava, e se adapta ao seu progresso.',
    phases: [
      { when: 'Sem. 1', what: 'Seu sistema nervoso se solta' },
      { when: 'Sem. 2–3', what: 'Você ganha amplitude' },
      { when: 'Sem. 4', what: 'Você a sustenta com força' },
    ],
  },
  privacy: { title: '0 fotos enviadas', body: 'A foto e suas medições ficam no seu celular. O app não mostra anúncios e não rastreia você.' },
  footer: { privacy: 'Privacidade', terms: 'Termos', support: 'Suporte', guides: 'Guias', by: 'Um app da hellocelia' },
  guidesIndex: {
    title: 'guias de espacate',
    description: 'Como fazer espacate, o que 30 dias podem mudar, como medir seu ângulo: guias curtos do splitlab°.',
    lede: 'Guias curtos para chegar mais perto do espacate sem se machucar.',
  },
  guide: {
    updated: 'Atualizado em',
    ctaTitle: 'meça seu ângulo e faça-o crescer',
    ctaBody: 'O splitlab° mede seu espacate com uma foto e guia você por voz, 10 minutos por dia.',
    more: 'Outros guias',
    back: 'Todos os guias',
    reading: 'min de leitura',
  },
  notFound: { title: 'página não encontrada', body: 'Esta página não existe, ou não existe mais.', home: 'Voltar ao início' },
  legal: {
    updated: 'Atualização: 17 de dezembro de 2026',
    privacy: {
      title: 'privacidade',
      description: 'O que o splitlab° faz com seus dados: fotos e medições ficam no seu celular; só estatísticas anônimas são enviadas.',
      intro:
        'O splitlab° é um app para iPhone publicado pela hellocelia. Em resumo: suas fotos e medições ficam no seu celular. Recebemos apenas estatísticas de uso anônimas e o status da sua assinatura.',
      sections: [
        {
          h: 'O que fica no seu celular',
          p: [
            'As fotos tiradas para medir seu espacate, os ângulos medidos, suas respostas às perguntas iniciais (espacate escolhido, esporte, áreas sensíveis), o histórico das sessões e seus ajustes ficam salvos só no seu iPhone. Eles nunca são enviados para nós.',
            'A foto é analisada no próprio celular: a detecção da postura e o cálculo do ângulo não passam por nenhum servidor.',
            'Se o Backup do iCloud estiver ativado, esses dados fazem parte do backup do aparelho, gerenciado pela Apple. Não temos acesso a ele.',
            'Quando você salva uma imagem em Fotos ou a compartilha, o app só grava essa imagem. Ele não lê mais nada da sua fototeca.',
          ],
        },
        {
          h: 'Estatísticas de uso anônimas',
          p: [
            'Para entender o que funciona e melhorar o app, o splitlab° envia estatísticas de uso para o PostHog, em servidores na União Europeia.',
            'Elas ficam ligadas a um identificador aleatório criado na instalação, que não está associado ao seu nome, ao seu e-mail nem ao seu ID Apple. Incluem as telas abertas, as etapas das perguntas iniciais, o início e o fim das sessões, o ângulo medido e sua confiabilidade, as áreas de dor informadas, eventos da assinatura, além do modelo do iPhone, da versão do iOS, da versão do app e do idioma.',
            'Elas nunca contêm fotos, coordenadas do seu corpo nem sua idade exata. A tela não é gravada. Como em qualquer serviço on-line, o PostHog recebe o endereço IP no momento do envio.',
            'Base legal: nosso legítimo interesse em operar e melhorar o app (art. 6(1)(f) do RGPD europeu e art. 7, IX da LGPD).',
          ],
        },
        {
          h: 'Sua assinatura',
          p: [
            'Os pagamentos são processados pela Apple. Nunca vemos seus dados de pagamento.',
            'Para saber se sua assinatura está ativa, o app usa o RevenueCat, que recebe o mesmo identificador aleatório, seu histórico de compras e o status da assinatura. O RevenueCat é uma empresa americana; essa transferência é coberta pelas garantias previstas na legislação de proteção de dados.',
          ],
        },
        {
          h: 'Câmera e notificações',
          p: [
            'A câmera serve só para medir seu ângulo. Os lembretes de sessão são notificações agendadas no seu celular: nenhum servidor envia mensagens para você.',
          ],
        },
        { h: 'O que não fazemos', p: ['Sem anúncios, sem rastreamento entre apps ou sites, sem venda de dados, sem conta para criar.'] },
        {
          h: 'Por quanto tempo',
          p: ['Os dados no seu celular ficam até você apagá-los ou excluir o app. As estatísticas de uso são guardadas por no máximo 24 meses.'],
        },
        {
          h: 'Apagar seus dados e seus direitos',
          p: [
            'Para apagar suas fotos: no app, Ajustes › Fotos › Apagar todas as fotos (seus ângulos continuam salvos). Para apagar tudo: exclua o app do seu iPhone.',
            'Você pode pedir acesso, correção ou exclusão dos dados sobre você, ou se opor ao tratamento, escrevendo para contact@hellocelia.fr. Como as estatísticas são anônimas, só conseguimos encontrá-las com o seu identificador. Você também pode reclamar à autoridade de proteção de dados (no Brasil, a ANPD).',
          ],
        },
        { h: 'Crianças', p: ['O splitlab° não é feito especificamente para crianças. Uma criança precisa da autorização e do acompanhamento de um responsável.'] },
        {
          h: 'Mudanças e contato',
          p: ['Se esta política mudar, a data no topo da página também muda. Dúvidas: hellocelia, contact@hellocelia.fr.'],
        },
      ],
    },
    terms: {
      title: 'termos de uso',
      description: 'Os termos de uso do splitlab° e da assinatura splitlab° Pro.',
      intro:
        'O splitlab° é publicado pela hellocelia (contact@hellocelia.fr). O uso do app é regido pelo contrato de licença padrão da Apple, complementado pelos termos abaixo.',
      eula: 'Contrato de licença padrão da Apple (EULA)',
      sections: [
        {
          h: 'A assinatura splitlab° Pro',
          p: [
            'Duas opções: anual, com 7 dias de teste grátis para novos assinantes, ou mensal, sem teste. O preço aparece no app, na sua moeda, antes de qualquer compra.',
            'O pagamento é cobrado na sua conta Apple quando você confirma a compra, ou ao fim do teste grátis. A assinatura é renovada automaticamente, a menos que você a cancele pelo menos 24 horas antes do fim do período em curso.',
            'Você pode gerenciar ou cancelar a assinatura a qualquer momento nos ajustes do iPhone (seu nome › Assinaturas) ou no app (Ajustes › Assinatura). A parte não usada de um teste grátis é perdida ao comprar uma assinatura.',
            'Os reembolsos são feitos pela Apple, em reportaproblem.apple.com.',
          ],
        },
        {
          h: 'Sua saúde',
          p: [
            'O splitlab° não substitui orientação médica. Alongue até sentir tensão, nunca até sentir dor, sem dar trancos, e não deixe ninguém forçar por você. Em caso de dor, lesão ou dúvida, procure um médico ou fisioterapeuta antes de continuar.',
            'Você é responsável pela sua prática e por ouvir seu corpo. Pare assim que aparecer uma dor aguda.',
          ],
        },
        {
          h: 'A medição',
          p: ['O ângulo é uma estimativa calculada a partir de uma foto. Ele varia cerca de 2° de uma foto para outra e não tem valor médico.'],
        },
        {
          h: 'O app',
          p: [
            'Os textos, desenhos, animações e o código do splitlab° pertencem à hellocelia. Fazemos o possível para que o app funcione sem interrupções, sem poder garantir isso.',
            'Estes termos podem mudar; a data no topo da página indica a versão mais recente. Eles são regidos pela lei francesa, sem prejuízo dos direitos que a lei do seu país lhe garante como consumidor.',
          ],
        },
      ],
    },
    support: {
      title: 'suporte',
      description: 'Uma dúvida sobre o splitlab°? Cancelar ou restaurar uma assinatura, medir bem, lidar com dor: as respostas e como falar com a gente.',
      intro: 'Se tiver uma dúvida ou um problema com o app, escreva para a gente: nós respondemos.',
      contact: 'Escreva para a gente',
      faqTitle: 'perguntas frequentes',
      faq: [
        {
          q: 'Como cancelo minha assinatura?',
          a: 'Nos ajustes do iPhone: toque no seu nome, depois em Assinaturas, depois em splitlab° e em Cancelar Assinatura. Você também pode ir pelo app: Ajustes › Assinatura › Gerenciar assinatura. Cancele pelo menos 24 horas antes da data de renovação.',
        },
        {
          q: 'Troquei de iPhone: como recupero minha assinatura?',
          a: 'Entre com o mesmo ID Apple, abra o app e toque em Ajustes › Assinatura › Restaurar compras.',
        },
        {
          q: 'A medição falhou ou o ângulo parece errado.',
          a: 'Coloque o celular no chão ou apoiado em algum objeto, a 2 ou 3 metros, e espere aparecer “Celular reto”. Deixe o corpo inteiro no enquadramento, com boa luz e roupa justa. A medição varia cerca de 2° de uma foto para outra, então compare a tendência ao longo de várias semanas.',
        },
        {
          q: 'Sinto dor durante uma sessão.',
          a: 'Toque em “Está doendo”. Dor aguda ou em pontada: pare por hoje, a sessão conta mesmo assim. Só um incômodo: continue, descendo menos. Se a dor voltar, faça uma pausa e procure um médico ou fisioterapeuta.',
        },
        {
          q: 'Minhas fotos são enviadas para algum lugar?',
          a: 'Não. Elas ficam no seu celular e são analisadas lá. Você pode apagá-las em Ajustes › Fotos; seus ângulos continuam salvos.',
        },
        { q: 'Como peço reembolso?', a: 'As compras passam pela Apple: faça o pedido em reportaproblem.apple.com.' },
        { q: 'Em quais aparelhos o splitlab° funciona?', a: 'No iPhone, com iOS 17 ou mais recente.' },
      ],
    },
  },
};
