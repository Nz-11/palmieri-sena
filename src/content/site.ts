/**
 * CONTEÚDO DO SITE — Palmieri & Sena Advocacia
 * ------------------------------------------------------------------
 * Todo o texto institucional fica aqui. Os itens marcados com [EDITAR]
 * são placeholders: troque pelas informações reais do escritório.
 * Imagens: informe o caminho (ex.: '/images/escritorio-01.jpg') após
 * colocar o arquivo em /public/images. Sem imagem, o site exibe uma
 * composição gráfica no lugar.
 */

export const brand = {
  name: 'Palmieri & Sena',
  first: 'Palmieri',
  second: 'Sena',
  descriptor: 'Advocacia',
}

export const nav = [
  { label: 'O escritório', href: '#escritorio' },
  { label: 'Serviços', href: '#atuacao' },
  { label: 'Profissional', href: '#equipe' },
  { label: 'Contato', href: '#contato' },
]

export const hero = {
  headline: ['O peso exato', 'de cada decisão.'],
  intro:
    'Advocacia estratégica conduzida com rigor técnico, discrição absoluta e a serenidade de quem examina cada detalhe antes de agir.',
  scrollLabel: 'Role para explorar',
  // Frases que surgem enquanto a estátua gira
  chapterOne: {
    eyebrow: 'Perspectiva',
    lines: ['Todo caso tem', 'mais de um ângulo.'],
    accent: 'Nós examinamos todos.',
  },
  chapterTwo: {
    eyebrow: 'Fundamentos',
    words: ['Rigor', 'Discrição', 'Estratégia'],
  },
  outro: {
    eyebrow: '01 — O Escritório',
    lines: ['Uma advocacia', 'construída sobre', 'critério e permanência.'],
  },
}

export const office = {
  eyebrow: 'O Escritório',
  lead:
    'A Palmieri & Sena nasce da convicção de que boas decisões jurídicas exigem tempo para compreender, precisão para agir e coragem para sustentar o que é justo.',
  body: [
    'Atuamos de forma próxima e reservada, com atenção integral a cada cliente. Cada demanda é estudada sob múltiplas perspectivas, para que a estratégia escolhida seja também a mais segura.',
    '[EDITAR] Espaço para a história do escritório: fundação, trajetória dos sócios, cidades de atuação e marcos relevantes.',
  ],
  signature: 'Palmieri & Sena',
  images: {
    primary: null as string | null, // ex.: '/images/escritorio-fachada.jpg'
    secondary: null as string | null, // ex.: '/images/escritorio-detalhe.jpg'
  },
}

export type ServiceIcon =
  | 'civil'
  | 'imobiliario'
  | 'previdenciario'
  | 'familia'
  | 'trabalhista'
  | 'saude'
  | 'consumidor'
  | 'empresarial'
  | 'tributario'

export type ServiceArea = {
  /** parte do título em creme (ex.: 'Direito') */
  prefix: string
  /** parte do título em dourado (ex.: 'Imobiliário') */
  highlight: string
  description: string
  /**
   * [EDITAR] Serviços específicos da área — um texto por item.
   * Adicione, remova ou edite livremente: o card se ajusta sozinho.
   * Lista vazia → o card mostra um convite para consultar o escritório.
   */
  services: string[]
  /** imagem do cabeçalho do card (ex.: '/images/servicos/imobiliario.jpg'); sem imagem, usa composição gráfica */
  image: string | null
  icon: ServiceIcon
}

/** Seção "Nossos Serviços". */
export const services = {
  eyebrow: 'Áreas de atuação',
  title: 'Nossos Serviços',
  // o trecho `highlight` aparece em dourado dentro do subtítulo
  subtitle: {
    before: 'Atendimento online facilitado ',
    highlight: 'em todo o Brasil',
    after: ', com praticidade, segurança e orientação jurídica especializada, no conforto da sua casa.',
  },
  cta: 'Saiba Mais',
  /** mensagem pré-preenchida no WhatsApp; {area} é trocado pelo nome da área */
  whatsappMessage: 'Olá! Gostaria de obter informações sobre os serviços de {area}.',
  emptyServices: 'Consulte-nos sobre os serviços desta área.',
  areas: [
    {
      prefix: 'Direito',
      highlight: 'Civil',
      description: 'Relações entre pessoas no dia a dia: contratos, obrigações, responsabilidade e reparação de danos.',
      services: [],
      image: null,
      icon: 'civil',
    },
    {
      prefix: 'Direito',
      highlight: 'Imobiliário',
      description: 'Segurança jurídica na compra, venda, locação e regularização de imóveis.',
      services: [],
      image: null,
      icon: 'imobiliario',
    },
    {
      prefix: 'Direito',
      highlight: 'Previdenciário',
      description: 'Orientação sobre benefícios do INSS e a proteção dos seus direitos previdenciários.',
      services: [],
      image: null,
      icon: 'previdenciario',
    },
    {
      prefix: 'Direito de',
      highlight: 'Família e Sucessões',
      description: 'Condução cuidadosa e reservada das questões familiares e patrimoniais entre gerações.',
      services: [],
      image: null,
      icon: 'familia',
    },
    {
      prefix: 'Direito',
      highlight: 'Trabalhista',
      description: 'Defesa dos direitos nas relações de trabalho, com análise criteriosa de cada caso.',
      services: [],
      image: null,
      icon: 'trabalhista',
    },
    {
      prefix: 'Direito da',
      highlight: 'Saúde',
      description: 'Garantia do acesso a tratamentos e da proteção do paciente perante planos e o poder público.',
      services: [],
      image: null,
      icon: 'saude',
    },
    {
      prefix: 'Direito do',
      highlight: 'Consumidor',
      description: 'Proteção nas relações de consumo e resolução de conflitos com fornecedores e prestadores.',
      services: [],
      image: null,
      icon: 'consumidor',
    },
    {
      prefix: 'Direito',
      highlight: 'Empresarial',
      description: 'Suporte jurídico estratégico para empresas, da estruturação às decisões do dia a dia.',
      services: [],
      image: null,
      icon: 'empresarial',
    },
    {
      prefix: 'Direito',
      highlight: 'Tributário',
      description: 'Análise e planejamento das obrigações fiscais, com segurança e conformidade.',
      services: [],
      image: null,
      icon: 'tributario',
    },
  ] satisfies ServiceArea[],
}

export const principles = {
  eyebrow: 'Diferenciais',
  title: ['Princípios que', 'orientam cada', 'movimento.'],
  items: [
    {
      title: 'Rigor técnico',
      text: 'Fundamentação sólida, pesquisa aprofundada e atenção a cada detalhe processual. Nada é deixado ao acaso.',
    },
    {
      title: 'Discrição',
      text: 'Sigilo e reserva como parte do método. A confiança do cliente é preservada em todas as etapas.',
    },
    {
      title: 'Visão estratégica',
      text: 'Antecipamos cenários e avaliamos riscos antes de agir, para que cada decisão sirva ao objetivo maior.',
    },
    {
      title: 'Proximidade',
      text: 'Atendimento direto com os responsáveis pelo caso, comunicação clara e acompanhamento constante.',
    },
  ],
}

export type TeamMember = {
  name: string
  /** nome quebrado em linhas para a composição tipográfica */
  nameLines: string[]
  /** índice da linha do nome exibida em dourado/itálico (opcional) */
  highlightLine?: number
  /** frase institucional sob o nome */
  role: string
  /** ex.: 'OAB/SP 000.000' — null oculta */
  registry: string | null
  /** destaque numérico (ex.: { value: '10', label: 'anos de experiência jurídica' }) — null oculta */
  experience: { value: string; label: string } | null
  /** apresentação curta */
  intro: string
  /** texto institucional em blocos curtos; trechos entre *asteriscos* aparecem em dourado */
  blocks: string[]
  /** frase de destaque — null oculta */
  quote: string | null
  /** mensagem pré-preenchida do botão de WhatsApp */
  whatsappMessage: string
  /** reservado para o futuro; a seção atual não exibe fotografia */
  photo: string | null
}

/**
 * Profissionais. Para incluir alguém, adicione um objeto em `members`:
 * a seção repete a mesma composição para cada pessoa.
 */
export const team = {
  eyebrow: { one: 'Nossa profissional', many: 'Nossos profissionais' },
  cta: 'Fale com a advogada',
  members: [
    {
      name: 'Lethicia Palmieri Sena Oliveira',
      nameLines: ['Lethicia', 'Palmieri Sena', 'Oliveira'],
      highlightLine: 1,
      role: 'Advocacia com excelência, estratégia e atendimento humanizado.',
      registry: null, // [EDITAR] ex.: 'OAB/SP 000.000'
      experience: { value: '10', label: 'anos de experiência jurídica' },
      intro:
        'Advogada com 10 anos de experiência na área jurídica. Tenho como objetivo um atendimento acolhedor e personalizado. Prezo por uma advocacia com profissionalismo, qualidade e excelência.',
      blocks: [
        'Tenho como missão auxiliar o cliente no *momento de transição* de uma forma menos gravosa.',
        'Desde o primeiro contato, um atendimento *ágil e humanizado*, visando celeridade e na melhor solução ao caso concreto apresentado.',
        'O objetivo é fazer o melhor, o diferente, pois solucionar problemas é o que nos motiva a trabalhar com empenho e dedicação, com *inteligência jurídica e estratégias inovadoras*.',
      ],
      quote: 'Solucionar problemas é o que nos motiva.',
      whatsappMessage: 'Olá! Gostaria de agendar um atendimento com a Dra. Lethicia Palmieri Sena Oliveira.',
      photo: null,
    },
  ] satisfies TeamMember[],
}

/** [EDITAR] Contato — substitua todos os dados abaixo. */
export const contact = {
  eyebrow: 'Contato',
  title: ['Conversemos', 'sobre o seu caso.'],
  text: 'Atendimento reservado, mediante agendamento. Retornamos todas as mensagens com a atenção que cada assunto merece.',
  cta: 'Agendar uma conversa',
  email: 'contato@seudominio.com.br',
  phone: '+55 (00) 0000-0000',
  whatsapp: '+55 (00) 00000-0000',
  address: ['Endereço, número — complemento', 'Bairro · Cidade/UF', 'CEP 00000-000'],
  hours: 'Segunda a sexta, das 9h às 18h',
  mapUrl: null as string | null, // ex.: link do Google Maps
}

/** Botões flutuantes de contato (canto inferior direito). */
export const social = {
  whatsapp: {
    href: 'https://wa.me/5511916006945',
    label: 'Fale conosco pelo WhatsApp',
  },
  instagram: {
    href: 'https://www.instagram.com/palmieriesena?hvrq=d2wyMWZubXRxZDhl',
    label: 'Conheça nosso Instagram',
  },
}

export const footer = {
  legal: '[EDITAR] Razão social · Registro OAB/UF nº 0000',
}
