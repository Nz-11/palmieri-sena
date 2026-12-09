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
  /**
   * LOGOTIPOS OFICIAIS — coloque os arquivos enviados pelo cliente em
   * /public/brand/ com estes nomes (SVG de preferência; PNG transparente
   * também funciona, basta ajustar a extensão aqui). Enquanto o arquivo
   * não existir, o site exibe o símbolo provisório no mesmo espaço.
   */
  logos: {
    /** somente o monograma — usado no cabeçalho, loader e rodapé */
    monogram: '/brand/monograma.svg',
    /** monograma + PALMIERI & SENA — aplicação de destaque (abertura do site) */
    full: '/brand/logo-palmieri-sena.svg',
  },
}

export const nav = [
  { label: 'O escritório', href: '#escritorio' },
  { label: 'Serviços', href: '#atuacao' },
  { label: 'Profissional', href: '#equipe' },
  { label: 'Contato', href: '#contato' },
]

export const hero = {
  scrollLabel: 'Role para explorar',
  // Frases que surgem enquanto a estátua gira
  // Texto do cliente: "Palmieri & Sena busca enxergar além, compreendendo cada
  // detalhe e encontrando o melhor caminho para o seu caso." (quebrado em linhas)
  chapterOne: {
    eyebrow: 'Perspectiva',
    lines: ['Palmieri & Sena busca', 'enxergar além, compreendendo', 'cada detalhe e encontrando', 'o melhor caminho', 'para o seu caso.'],
    /** linhas exibidas em dourado/itálico */
    accentFrom: 3,
  },
  chapterTwo: {
    eyebrow: 'Fundamentos',
    words: ['Excelência', 'Transparência', 'Compromisso'],
  },
  // "Cada caso exige uma análise própria e uma estratégia bem definida."
  outro: {
    eyebrow: '01 — O Escritório',
    lines: ['Cada caso exige', 'uma análise própria e', 'uma estratégia bem definida.'],
  },
}

export const office = {
  eyebrow: 'O Escritório',
  lead: 'A Palmieri & Sena surgiu do desejo de construir uma advocacia que colocasse as pessoas no centro de cada atuação.',
  body: [
    'À frente do escritório está Lethicia Palmieri, CEO e fundadora, cuja trajetória profissional em diferentes escritórios de advocacia permitiu conhecer distintas formas de exercer a profissão e desenvolver uma percepção própria sobre o que realmente importa na relação entre advogado e cliente.',
    'Dessa experiência nasceu a vontade de construir um escritório com identidade própria, pautado pela proximidade, pela escuta e pela responsabilidade, sem abrir mão da técnica e da estratégia necessárias a cada caso.',
  ],
  /** trecho do texto destacado tipograficamente (não altera o texto) */
  highlight: 'Lethicia Palmieri',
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
  /** apresentação da profissional */
  intro: string
  /** reservado para o futuro; a seção atual não exibe fotografia */
  photo: string | null
}

/**
 * Profissionais. Para incluir alguém, adicione um objeto em `members`:
 * a seção repete a mesma composição para cada pessoa.
 */
export const team = {
  eyebrow: { one: 'Nossa profissional', many: 'Nossos profissionais' },
  members: [
    {
      name: 'Lethicia Palmieri Sena Oliveira',
      nameLines: ['Lethicia', 'Palmieri Sena', 'Oliveira'],
      highlightLine: 1,
      role: 'Advocacia com excelência, estratégia e atendimento humanizado.',
      registry: null, // [EDITAR] ex.: 'OAB/SP 000.000'
      intro:
        'Advogada com 10 anos de experiência na área jurídica. Tenho como objetivo um atendimento acolhedor e personalizado. Prezo por uma advocacia com profissionalismo, qualidade e excelência.',
      photo: null,
    },
  ] satisfies TeamMember[],
}

/** Contato (textos do cliente). */
export const contact = {
  eyebrow: 'Contato',
  title: 'Toda boa estratégia começa com uma conversa.',
  text: 'Nosso primeiro contato é dedicado a compreender suas necessidades e conhecer as particularidades do seu caso.',
  cta: 'Agendar uma conversa',
  email: 'palmieriesena@gmail.com',
  whatsapp: '(11) 91600-6945',
  coverage: 'Atendemos em todo o Brasil.',
  hours: 'Segunda a sexta, das 08h às 19h.',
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
  /** razão social / registro OAB — null oculta. ex.: 'Razão social · OAB/SP nº 0000' */
  legal: null as string | null,
}
