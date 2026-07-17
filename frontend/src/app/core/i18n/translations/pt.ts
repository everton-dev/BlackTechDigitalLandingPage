import { TranslationDictionary } from './translation-keys.model';

/** Portuguese (pt-BR) — default and fallback locale. */
export const PT: TranslationDictionary = {
  meta: {
    title: 'Black Tech Digital — SaaS White-Label Premium por Preço Justo',
    description:
      'Sistemas white-label prontos para Imobiliárias, Escolas de Música e Escolas de Artes Marciais. Sua marca, seu domínio, sua cor — por uma assinatura mensal acessível.',
    ogImageAlt: 'Black Tech Digital — plataformas SaaS white-label',
  },
  header: {
    brand: 'Black Tech Digital',
    nav: {
      products: 'Soluções',
      howItWorks: 'Como Funciona',
      pricing: 'Planos',
      contact: 'Contato',
    },
    languageLabel: 'Idioma',
    cta: 'Fale Conosco',
  },
  hero: {
    badge: '🚀 Software premium, preço de startup',
    title: 'Lance seu SaaS com a sua marca em',
    highlight: 'poucos dias, não meses',
    subtitle:
      'Plataformas white-label completas para Imobiliárias, Escolas de Música e Artes Marciais. Personalizamos com o seu logo, suas cores e o seu domínio. Você foca no seu negócio — nós cuidamos da tecnologia.',
    primaryCta: 'Quero uma demonstração',
    secondaryCta: 'Ver soluções',
    trust: 'Sem taxas de setup escondidas • Cancele quando quiser',
  },
  products: {
    sectionTitle: 'Soluções sob medida para o seu segmento',
    sectionSubtitle:
      'Três produtos maduros, testados e prontos para vestir a sua marca.',
    realEstate: {
      name: 'Imobiliária',
      tagline: 'Gestão de imóveis e captação de leads',
      description:
        'Portal de imóveis moderno com busca avançada, integração com portais, CRM de clientes e painel de corretores. Tudo com a identidade da sua imobiliária.',
      features: [
        'Catálogo de imóveis com filtros inteligentes',
        'CRM e funil de vendas integrado',
        'Site responsivo e otimizado para SEO',
        'Painel para corretores e proprietários',
      ],
    },
    music: {
      name: 'Escola de Música',
      tagline: 'Matrículas, turmas e agenda em um só lugar',
      description:
        'Sistema completo para escolas de música: matrícula online, gestão de turmas e professores, agenda de aulas e cobrança recorrente automatizada.',
      features: [
        'Matrícula e pagamento online',
        'Agenda de aulas e salas',
        'Controle de professores e alunos',
        'Cobrança recorrente automática',
      ],
    },
    martialArts: {
      name: 'Escola de Artes Marciais',
      tagline: 'Graduações, mensalidades e presença',
      description:
        'Gestão pensada para academias e dojôs: controle de faixas e graduações, chamada digital, planos de mensalidade e comunicação com os alunos.',
      features: [
        'Controle de graduações e faixas',
        'Chamada e controle de presença',
        'Gestão de mensalidades e planos',
        'Comunicação direta com alunos',
      ],
    },
    whiteLabelBadge: '100% White-Label',
  },
  howItWorks: {
    sectionTitle: 'Do zero ao ar em 4 passos',
    sectionSubtitle: 'Um processo simples, transparente e rápido.',
    steps: [
      {
        title: 'Escolha a solução',
        description:
          'Selecione o produto ideal para o seu segmento entre as nossas plataformas prontas.',
      },
      {
        title: 'Personalize a marca',
        description:
          'Enviamos o seu logo, cores e domínio. Configuramos tudo com a sua identidade visual.',
      },
      {
        title: 'Publicamos para você',
        description:
          'Hospedagem, segurança e SSL por nossa conta. Sua plataforma no ar, rápida e segura.',
      },
      {
        title: 'Cresça com suporte',
        description:
          'Atualizações contínuas e suporte dedicado enquanto você foca em vender.',
      },
    ],
  },
  pricing: {
    sectionTitle: 'Planos simples e transparentes',
    sectionSubtitle: 'Sem surpresas. Cancele quando quiser.',
    monthly: 'Mensal',
    yearly: 'Anual',
    yearlyHint: '2 meses grátis',
    perMonth: '/mês',
    perYear: '/ano',
    mostPopular: 'Mais popular',
    ctaChoose: 'Começar agora',
    features: {
      whiteLabel: 'Personalização white-label completa',
      updates: 'Atualizações e novos recursos inclusos',
      support: 'Suporte dedicado por e-mail e WhatsApp',
      hosting: 'Hospedagem, SSL e backups inclusos',
    },
  },
  leadForm: {
    sectionTitle: 'Pronto para começar?',
    sectionSubtitle:
      'Deixe seus dados e nossa equipe entra em contato com uma demonstração personalizada.',
    name: 'Nome completo',
    email: 'E-mail',
    phone: 'Telefone / WhatsApp',
    company: 'Empresa (opcional)',
    interest: 'Solução de interesse',
    interestOptions: {
      realEstate: 'Imobiliária',
      music: 'Escola de Música',
      martialArts: 'Escola de Artes Marciais',
      other: 'Outra / Não sei ainda',
    },
    message: 'Mensagem (opcional)',
    submit: 'Solicitar demonstração',
    submitting: 'Enviando...',
    successTitle: 'Recebemos o seu contato! ✅',
    successBody:
      'Obrigado! Nossa equipe entrará em contato em breve com a sua demonstração personalizada.',
    errorTitle: 'Ops, algo deu errado',
    errorBody:
      'Não foi possível enviar agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.',
    consent:
      'Ao enviar, você concorda em ser contatado pela Black Tech Digital sobre nossas soluções.',
    validation: {
      required: 'Campo obrigatório',
      email: 'Informe um e-mail válido',
      minLength: 'Mínimo de {min} caracteres',
    },
  },
  footer: {
    tagline: 'SaaS white-label premium por um preço que cabe no seu negócio.',
    productsTitle: 'Soluções',
    companyTitle: 'Empresa',
    legalTitle: 'Legal',
    about: 'Sobre nós',
    contact: 'Contato',
    privacy: 'Privacidade',
    terms: 'Termos de uso',
    rights: 'Todos os direitos reservados.',
  },
};
