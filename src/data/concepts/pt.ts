/**
 * The five concept studies in Brazilian Portuguese (the default pages).
 *
 * Names, cities, domains, phone numbers, palettes and marker positions come
 * from the English files; only the words are replaced.
 */
import { halden as haldenEn } from './halden';
import { dental as dentalEn, dentalArt as dentalArtEn } from './dental';
import { restaurant as restaurantEn, ombra as ombraEn } from './restaurant';
import { law as lawEn, lawDrawing as lawDrawingEn } from './law';
import { fitness as fitnessEn, fitnessPlate as fitnessPlateEn } from './fitness';
import { concept as haldenCopy } from '../site.pt';
import type { Concept, ConceptAnnotation } from './types';

const caption = (n: string): string => `Conceito ${n} · Estudo da Vesta · Empresa fictícia, não é cliente`;

/** The English markers (same places), with Portuguese texts in order. `move`
    shifts a marker where the longer Portuguese word would sit under it. */
const notes = (
  list: ConceptAnnotation[],
  texts: readonly string[],
  move: Record<string, { x?: number; y?: number }> = {}
): ConceptAnnotation[] => {
  if (list.length !== texts.length) throw new Error(`concepts/pt: ${list.length} markers, ${texts.length} texts`);
  return list.map((n, i) => ({ ...n, ...move[n.id], text: texts[i] }));
};

const layersAria = (n: string): string =>
  `Conceito ${n} desmontado em seis camadas: código, design, velocidade, Google, botões de contato e métricas.`;

/* ------------------------------------------------------------ 01 roofing */

const A = haldenCopy.after;
const B = haldenCopy.before;

export const halden: Concept = {
  ...haldenEn,
  label: haldenCopy.number,
  niche: 'Empresa de telhados',
  caption: haldenCopy.caption,
  aria: {
    hero: haldenCopy.aria.hero,
    build: haldenCopy.aria.build,
    mini: haldenCopy.aria.mini,
    static: 'Conceito 01: o novo site da Halden Roofing, uma empresa fictícia.',
    before: 'Conceito 01: o site de 2016 da Halden Roofing, uma empresa fictícia, antes de ser refeito.',
  },
  after: {
    headline: A.headline,
    sub: A.sub,
    nav: A.nav,
    services: A.services,
    buttons: A.buttons as Concept['after']['buttons'],
    wireframeTags: A.wireframeTags as Concept['after']['wireframeTags'],
    jsonLd: A.jsonLd as Concept['after']['jsonLd'],
    sitemap: A.sitemap,
    events: A.events as Concept['after']['events'],
  },
  before: {
    ...haldenEn.before,
    nav: ['Início', 'Sobre', 'Serviços', 'Galeria', 'Contato'],
    welcome: B.welcome,
    heroSub: 'Telhados de confiança',
    heroButton: 'Leia mais',
    boxes: B.boxes as Concept['before']['boxes'],
    boxText: 'Serviço de qualidade a preço justo.',
    boxLink: 'Leia mais »',
  },
  study: {
    h1: 'Halden Roofing, refeito.',
    lead: 'Um estudo da Vesta. A empresa é fictícia. Os problemas que ele mostra são comuns.',
    brief: 'A Halden Roofing, empresa de telhados em Austin, TX, está refazendo um site de modelo pronto de 2016.',
    card: 'Uma empresa de telhados em Austin, TX, e o site dela antes e depois de ser refeito.',
  },
  annotations: {
    before: notes(
      haldenEn.annotations.before,
      haldenCopy.annotations.before.map((n) => n.text)
    ),
    after: notes(
      haldenEn.annotations.after,
      haldenCopy.annotations.after.map((n) => n.text)
    ),
  },
};

/* ------------------------------------------------------------- 02 dental */

export const dental: Concept = {
  ...dentalEn,
  label: 'Conceito 02',
  niche: 'Clínica odontológica',
  caption: caption('02'),
  aria: {
    hero: 'Conceito 02: o site da Pellwood Dental Studio, uma clínica odontológica fictícia em Denver, antes e depois de ser refeito pela Vesta.',
    build: layersAria('02'),
    mini: 'Prévia de um site, desenhada como o Conceito 02: o site claro e calmo de uma clínica odontológica.',
    static: 'Conceito 02: o novo site da Pellwood Dental Studio, uma empresa fictícia: fundo porcelana, um molar em traço e o botão Agendar consulta.',
    before: 'Conceito 02: o site antigo da Pellwood Dental Studio, uma empresa fictícia, antes de ser refeito: um carrossel de fotos genéricas e um telefone minúsculo.',
  },
  after: {
    ...dentalEn.after,
    headline: 'Sem pressa. Com precisão.',
    sub: 'Horários cedo e à noite. Valor combinado antes do tratamento.',
    nav: ['Tratamentos', '1ª consulta', 'Valores', 'Contato'],
    services: ['Limpeza', 'Implantes', 'Invisalign', 'Urgência'],
    buttons: ['Agendar consulta', 'Ligar (303) 555-0162', 'WhatsApp'],
    wireframeTags: ['NAV', 'H1', 'CTA', 'SERVIÇOS'],
    sitemap: ['/', '/limpeza/', '/implantes/', '/invisalign/', '/urgencia/', '/agendar/'],
  },
  before: {
    ...dentalEn.before,
    topBar: 'Seg–Sex 8h–17h  |  hello@pellwooddental.example',
    nav: ['Início', 'Sobre', 'Serviços', 'Sorrisos', 'Contato'],
    welcome: 'Bem-vindo à Pellwood Dental',
    heroSub: 'Cuidado gentil para toda a família',
    heroButton: 'Saiba mais',
    boxes: ['Clínica geral', 'Odonto estética', 'Implantes'],
    boxText: 'Atendimento de qualidade para toda a família.',
    boxLink: 'Leia mais »',
    footer: 'Pellwood Dental Studio · Denver, CO · Privacidade · Mapa do site',
  },
  study: {
    h1: 'Pellwood Dental, refeito.',
    lead: 'Um estudo da Vesta. A clínica é fictícia. Os problemas que ele mostra são comuns.',
    brief:
      'A Pellwood Dental Studio, clínica odontológica em Denver, CO, está trocando um site de modelo pronto em que o telefone se esconde na barra do topo e as fichas de novos pacientes são PDFs para baixar.',
    card: 'Uma clínica em Denver, CO, onde novos pacientes não achavam como agendar.',
  },
  annotations: {
    before: notes(dentalEn.annotations.before, [
      'O telefone, na menor letra da página.',
      'Um carrossel de fotos genéricas que serviria para qualquer clínica.',
      '"Bem-vindo à Pellwood Dental" em vez do que a clínica oferece.',
      'Fichas do convênio só em PDF para baixar.',
    ]),
    after: notes(dentalEn.annotations.after, [
      'Uma promessa calma e o botão de agendar na primeira tela.',
      'Agendar online ou ligar como paciente novo, ao alcance do polegar.',
      'Uma página por tratamento que o Google consegue indexar.',
      'Dados estruturados que dizem ao Google que é um dentista em Denver.',
    ]),
  },
};

export const dentalArt = {
  status: 'Aceitando novos pacientes',
  callPrefix: '1ª vez?',
  opening: { label: 'Próximo horário', value: 'Ter · 7h30' },
  bandLabel: 'Tratamentos',
  bandLink: 'Ver todos',
  serviceNotes: ['Exame e polimento', 'De um dente à arcada', 'Alinhadores invisíveis', 'Atendimento no dia'],
  jsonTel: dentalArtEn.jsonTel,
  before: {
    tagline: 'Odontologia familiar e estética',
    phone: 'Tel.: (303) 555-0162',
    social: dentalArtEn.before.social,
    formsLead: 'Novos pacientes:',
    forms: 'Ficha do convênio (PDF)',
    forms2: 'Cadastro (PDF)',
    insurance: 'Maioria dos convênios aceita',
  },
};

/* --------------------------------------------------------- 03 restaurant */

export const restaurant: Concept = {
  ...restaurantEn,
  label: 'Conceito 03',
  niche: 'Restaurante',
  caption: caption('03'),
  aria: {
    hero: 'Conceito 03: o site da Trattoria Ombra, um restaurante fictício, antes e depois de ser refeito pela Vesta.',
    build: layersAria('03'),
    mini: 'Prévia de um site, desenhada como o Conceito 03.',
    static: 'Conceito 03: o novo site da Trattoria Ombra, um restaurante fictício em Chicago.',
    before: 'Conceito 03: o site de 2016 da Trattoria Ombra, um restaurante fictício, antes de ser refeito.',
  },
  after: {
    ...restaurantEn.after,
    headline: 'Massa artesanal. Até tarde. Chicago.',
    sub: 'Massa aberta toda tarde no West Loop. Cozinha até a meia-noite.',
    nav: ['Cardápio', 'Vinhos', 'Eventos', 'Visite'],
    services: restaurantEn.after.services,
    buttons: ['Reservar mesa', 'Ligar (312) 555-0138', 'WhatsApp'],
    wireframeTags: ['NAV', 'H1', 'CTA', 'CARDÁPIO'],
    sitemap: ['/', '/cardapio/', '/vinhos/', '/eventos/', '/reservar/'],
  },
  before: {
    ...restaurantEn.before,
    nav: ['Início', 'Sobre', 'Cardápio', 'Galeria', 'Eventos', 'Contato'],
    welcome: 'Bem-vindo à Trattoria Ombra',
    heroSub: 'A autêntica cozinha italiana no coração de Chicago',
    heroButton: 'Baixar cardápio (PDF)',
    boxes: ['Jantar', 'Festas', 'Buffet'],
    boxText: 'Ingredientes frescos e receitas de família.',
    boxLink: 'Leia mais »',
    footer: 'Horário: ter–dom 17h–22h · Fecha às segundas · (312) 555-0138',
  },
  study: {
    h1: 'Trattoria Ombra, refeita.',
    lead: 'Um estudo da Vesta. O restaurante é fictício. Os problemas que ele mostra são comuns.',
    brief:
      'A Trattoria Ombra, casa de massas em Chicago, IL, usa um modelo de 2016: cardápio em PDF, carrossel de fotos, horário escondido no rodapé e nenhuma forma de reservar.',
    card: 'Uma casa de massas em Chicago, IL: sai o cardápio em PDF, entram o cardápio do dia e as reservas.',
  },
  annotations: {
    before: notes(restaurantEn.annotations.before, [
      'Horário e telefone só no rodapé.',
      'Um carrossel de fotos genéricas.',
      'O cardápio é um PDF: lento no celular e ilegível para o Google.',
      'Nenhum título nem descrição pensados para a busca.',
    ]),
    after: notes(restaurantEn.annotations.after, [
      'A comida, o horário e a cidade na primeira tela.',
      'Reservar mesa em um toque, já na primeira tela.',
      'O cardápio e o horário de hoje em texto de verdade, não em PDF.',
      'Dados estruturados de restaurante.',
    ]),
  },
};

export const ombra = {
  eyebrow: 'Casa de massas · West Loop',
  menuLink: 'Ver o cardápio de hoje',
  tonight: 'Hoje',
  hours: '17h – 0h',
  days: 'Terça a domingo',
  dishes: [
    { numeral: 'I', note: 'Tonnarelli, pecorino, pimenta-do-reino', price: ombraEn.dishes[0].price },
    { numeral: 'II', note: 'Ragu lento de carne e porco, parmesão', price: ombraEn.dishes[1].price },
    { numeral: 'III', note: 'Manteiga noisette, sálvia, fechado à mão', price: ombraEn.dishes[2].price },
  ],
  beforeTagline: ombraEn.beforeTagline,
};

/* ---------------------------------------------------------------- 04 law */

export const law: Concept = {
  ...lawEn,
  label: 'Conceito 04',
  niche: 'Escritório de advocacia',
  caption: caption('04'),
  aria: {
    hero: 'Conceito 04: o site do escritório Marlowe & Pike Injury Law, uma empresa fictícia, antes e depois de ser refeito pela Vesta.',
    build: layersAria('04'),
    mini: 'Prévia de um site, desenhada como o Conceito 04.',
    static: 'Conceito 04: o novo site do escritório Marlowe & Pike Injury Law, uma empresa fictícia.',
    before: 'Conceito 04: o site de 2014 do escritório Marlowe & Pike Injury Law, uma empresa fictícia, antes de ser refeito.',
  },
  after: {
    ...lawEn.after,
    headline: 'Acidente em Atlanta? Fale com um advogado hoje.',
    sub: 'Avaliação grátis, de dia ou à noite. Só paga se ganhar.',
    nav: ['Áreas', 'Sobre', 'Contato'],
    services: ['Carro', 'Caminhão', 'Quedas', 'Morte por acidente'],
    buttons: ['Avaliação grátis', 'Ligar 24h', 'WhatsApp'],
    wireframeTags: ['NAV', 'H1', 'CTA', 'ÁREAS'],
    sitemap: ['/', '/carro/', '/caminhao/', '/quedas/', '/morte/', '/avaliacao/'],
  },
  before: {
    ...lawEn.before,
    nav: ['Início', 'Advogados', 'Áreas', 'Casos', 'Contato'],
    welcome: 'Defesa agressiva em que você pode confiar!!',
    heroSub: 'Advogados',
    heroButton: 'Leia mais »',
    boxes: ['Danos pessoais', 'Acidente de carro', 'Trabalhista'],
    boxText:
      'Marlowe & Pike Injury Law é um escritório completo de danos pessoais dedicado a defender os direitos de pessoas feridas em todo o estado da Geórgia. Se você ou alguém querido se machucou por negligência de terceiros, pode ter direito a indenização por despesas médicas, salários perdidos, dor e sofrimento e mais.',
    boxLink: 'Leia mais »',
  },
  study: {
    h1: 'Marlowe & Pike, refeito.',
    lead: 'Um estudo da Vesta. O escritório é fictício. Os problemas que ele mostra são comuns.',
    brief:
      'A Marlowe & Pike Injury Law, escritório de danos pessoais em Atlanta, GA, está trocando um site de 2014 em que o único formulário de contato fica no fim da página.',
    card: 'Um escritório em Atlanta, GA, cujo único formulário ficava no fim da página.',
  },
  annotations: {
    before: notes(lawEn.annotations.before, [
      'O único formulário fica abaixo da dobra. Nenhum telefone na tela.',
      'Selo estrelado, clip art e boas-vindas aos gritos. Nenhum próximo passo.',
      'Um paredão de texto cinza antes de qualquer ação.',
      'Nenhum título nem descrição pensados para a busca.',
    ]),
    after: notes(
      lawEn.annotations.after,
      [
        'Quem o escritório atende, e onde, na primeira tela.',
        'Avaliação do caso e ligação 24h ao alcance do polegar.',
        'Uma página por área de atuação que o Google consegue indexar.',
        'Dados estruturados de serviço jurídico em Atlanta.',
      ],
      /* clear of "Acidente em Atlanta?" */
      { B1: { x: 418 } }
    ),
  },
};

export const lawDrawing = {
  after: {
    brand: lawDrawingEn.after.brand,
    brandSub: 'Danos pessoais',
    eyebrow: 'Atlanta, GA · Acidentes',
    /** Same words as law.after.headline, on three lines. */
    headlineLines: ['Acidente em Atlanta?', 'Fale com um', 'advogado hoje.'],
    practiceLabel: 'Áreas',
    served: 'Atende Atlanta, Decatur, Marietta e Sandy Springs',
  },
  before: {
    topLeft: 'Atuação em Atlanta e toda a Geórgia',
    headRight: 'Consulta grátis',
    gavelCaption: 'Justiça para os feridos',
    wall2:
      'Os advogados da Marlowe & Pike têm o conhecimento e a experiência para conduzir o seu caso do começo ao fim. Seguradoras têm equipes de advogados para proteger os próprios interesses. Você merece o mesmo. Não espere: a lei da Geórgia limita o prazo para entrar com o pedido.',
    photoCaption: 'Ligue hoje para uma consulta grátis',
    practiceLead: 'Áreas de atuação:',
    practice: ['Danos pessoais', 'Acidente de carro', 'Trabalhista', 'Morte por acidente', 'Quedas'],
    formTitle: 'Contato',
    formLead: 'Preencha o formulário e um advogado entrará em contato.',
    fields: ['Nome *', 'E-mail *', 'Telefone', 'Descreva o seu caso'],
    hoursTitle: 'Horário',
    hours: ['Segunda – sexta', '9h00 – 17h00', 'Fechado no fim de semana'],
  },
};

/* ------------------------------------------------------------ 05 fitness */

export const fitness: Concept = {
  ...fitnessEn,
  label: 'Conceito 05',
  niche: 'Academia',
  caption: caption('05'),
  aria: {
    hero: 'Conceito 05: o site da Ironbark Strength Club, uma academia de força fictícia em San Diego, antes e depois de ser refeito pela Vesta.',
    build: layersAria('05'),
    mini: 'Prévia de um site, desenhada como o Conceito 05.',
    static: 'Conceito 05: o novo site da Ironbark Strength Club, uma academia de força fictícia em San Diego.',
    before: 'Conceito 05: o site de 2016 da Ironbark Strength Club, uma academia de força fictícia, antes de ser refeito.',
  },
  after: {
    ...fitnessEn.after,
    headline: 'Fique forte. Siga forte.',
    sub: 'Treino em turmas pequenas para todo nível. 1ª aula grátis.',
    nav: ['Aulas', 'Horários', 'Treinadores', 'Planos'],
    services: ['Força', 'Cardio', 'Mobilidade', 'Treino livre'],
    buttons: ['Agendar aula grátis', 'Ligar (619) 555-0174', 'WhatsApp'],
    wireframeTags: ['NAV', 'H1', 'CTA', 'AULAS'],
    sitemap: ['/', '/aulas/', '/horarios/', '/treinadores/', '/aula-gratis/'],
  },
  before: {
    ...fitnessEn.before,
    nav: ['Início', 'Sobre', 'Aulas', 'Horários', 'Preços', 'Contato'],
    welcome: 'Bem-vindo à Ironbark Strength Club',
    heroSub: 'Sem dor, sem ganho',
    heroButton: 'Matricule-se!',
    boxes: ['Grade de aulas', 'Mensalidades', 'Personal'],
    boxText: 'Treinos individuais para todos os níveis.',
    boxLink: 'Leia mais »',
  },
  study: {
    h1: 'Ironbark Strength Club, refeito.',
    lead: 'Um estudo da Vesta. A academia é fictícia. Os problemas que ele mostra são comuns.',
    brief:
      'A Ironbark Strength Club, academia de força em San Diego, CA, usa um modelo de academia de 2016: banner genérico, "Matricule-se" piscando e a grade e os preços publicados como imagens.',
    card: 'Uma academia em San Diego, CA, cuja grade e preços viviam dentro de imagens.',
  },
  annotations: {
    before: notes(fitnessEn.annotations.before, [
      'A grade é um print: ilegível no celular, invisível para o Google.',
      'Preços presos dentro da imagem de uma tabela.',
      'Um "Matricule-se" piscando e nenhuma primeira aula grátis.',
      'Telefone só no rodapé, em letra minúscula.',
    ]),
    after: notes(fitnessEn.annotations.after, [
      'A promessa e uma aula experimental grátis na primeira tela.',
      'Agendar e ligar ao alcance do polegar.',
      'A semana de aulas em texto de verdade, que o Google lê.',
      'Dados estruturados de academia e da região atendida.',
    ]),
  },
};

export const fitnessPlate = {
  eyebrow: 'Treino de força · San Diego, CA',
  week: 'Esta semana',
  scheduleLink: 'Ver a grade',
  times: ['Seg–Sex · 6h, 12h, 18h', 'Ter, qui · 7h, 17h30', 'Qua, sáb · 8h', 'Todo dia · 5h–22h'],
  ticker: ['1ª aula grátis', 'Sem fidelidade', 'Turmas pequenas', 'Estacionamento grátis'],
  beforeTagline: fitnessPlateEn.beforeTagline,
  beforeShot: 'Clique para ampliar',
  beforeUpdated: 'Atualizado todo mês',
};
