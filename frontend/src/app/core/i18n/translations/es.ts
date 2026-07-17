import { TranslationDictionary } from './translation-keys.model';

/** Spanish (es-ES). */
export const ES: TranslationDictionary = {
  meta: {
    title: 'Black Tech Digital — SaaS White-Label Premium a Precio Justo',
    description:
      'Sistemas white-label listos para Inmobiliarias, Escuelas de Música y Escuelas de Artes Marciales. Tu marca, tu dominio, tus colores — por una suscripción mensual accesible.',
    ogImageAlt: 'Black Tech Digital — plataformas SaaS white-label',
  },
  header: {
    brand: 'Black Tech Digital',
    nav: {
      products: 'Soluciones',
      howItWorks: 'Cómo Funciona',
      pricing: 'Planes',
      contact: 'Contacto',
    },
    languageLabel: 'Idioma',
    cta: 'Habla con Nosotros',
  },
  hero: {
    badge: '🚀 Software premium, precio de startup',
    title: 'Lanza tu propio SaaS con tu marca en',
    highlight: 'días, no meses',
    subtitle:
      'Plataformas white-label completas para Inmobiliarias, Escuelas de Música y Artes Marciales. Lo personalizamos con tu logo, tus colores y tu dominio. Tú te enfocas en tu negocio — nosotros en la tecnología.',
    primaryCta: 'Solicitar una demo',
    secondaryCta: 'Ver soluciones',
    trust: 'Sin costes de configuración ocultos • Cancela cuando quieras',
  },
  products: {
    sectionTitle: 'Soluciones a medida para tu sector',
    sectionSubtitle:
      'Tres productos maduros, probados y listos para llevar tu marca.',
    realEstate: {
      name: 'Inmobiliaria',
      tagline: 'Gestión de inmuebles y captación de leads',
      description:
        'Portal inmobiliario moderno con búsqueda avanzada, integración con portales, CRM de clientes y panel de agentes. Todo con la identidad de tu inmobiliaria.',
      features: [
        'Catálogo de inmuebles con filtros inteligentes',
        'CRM y embudo de ventas integrado',
        'Sitio web responsive y optimizado para SEO',
        'Panel para agentes y propietarios',
      ],
    },
    music: {
      name: 'Escuela de Música',
      tagline: 'Matrículas, clases y agenda en un solo lugar',
      description:
        'Sistema completo para escuelas de música: matrícula online, gestión de clases y profesores, agenda de lecciones y cobro recurrente automatizado.',
      features: [
        'Matrícula y pago online',
        'Agenda de clases y salas',
        'Control de profesores y alumnos',
        'Cobro recurrente automático',
      ],
    },
    martialArts: {
      name: 'Escuela de Artes Marciales',
      tagline: 'Graduaciones, cuotas y asistencia',
      description:
        'Gestión pensada para gimnasios y dojos: control de cinturones y graduaciones, asistencia digital, planes de cuotas y comunicación con los alumnos.',
      features: [
        'Control de cinturones y graduaciones',
        'Control de asistencia digital',
        'Gestión de cuotas y planes',
        'Comunicación directa con alumnos',
      ],
    },
    whiteLabelBadge: '100% White-Label',
  },
  howItWorks: {
    sectionTitle: 'De cero a producción en 4 pasos',
    sectionSubtitle: 'Un proceso simple, transparente y rápido.',
    steps: [
      {
        title: 'Elige tu solución',
        description:
          'Selecciona el producto ideal para tu sector entre nuestras plataformas listas.',
      },
      {
        title: 'Personaliza tu marca',
        description:
          'Envíanos tu logo, colores y dominio. Configuramos todo con tu identidad visual.',
      },
      {
        title: 'La publicamos por ti',
        description:
          'Hosting, seguridad y SSL por nuestra cuenta. Tu plataforma en producción, rápida y segura.',
      },
      {
        title: 'Crece con soporte',
        description:
          'Actualizaciones continuas y soporte dedicado mientras te enfocas en vender.',
      },
    ],
  },
  pricing: {
    sectionTitle: 'Planes simples y transparentes',
    sectionSubtitle: 'Sin sorpresas. Cancela cuando quieras.',
    monthly: 'Mensual',
    yearly: 'Anual',
    yearlyHint: '2 meses gratis',
    perMonth: '/mes',
    perYear: '/año',
    mostPopular: 'Más popular',
    ctaChoose: 'Empezar ahora',
    features: {
      whiteLabel: 'Personalización white-label completa',
      updates: 'Actualizaciones y nuevas funciones incluidas',
      support: 'Soporte dedicado por email y WhatsApp',
      hosting: 'Hosting, SSL y copias de seguridad incluidos',
    },
  },
  leadForm: {
    sectionTitle: '¿Listo para empezar?',
    sectionSubtitle:
      'Déjanos tus datos y nuestro equipo te contactará con una demo personalizada.',
    name: 'Nombre completo',
    email: 'Correo electrónico',
    phone: 'Teléfono / WhatsApp',
    company: 'Empresa (opcional)',
    interest: 'Solución de interés',
    interestOptions: {
      realEstate: 'Inmobiliaria',
      music: 'Escuela de Música',
      martialArts: 'Escuela de Artes Marciales',
      other: 'Otra / Aún no lo sé',
    },
    message: 'Mensaje (opcional)',
    submit: 'Solicitar demo',
    submitting: 'Enviando...',
    successTitle: '¡Recibimos tu mensaje! ✅',
    successBody:
      '¡Gracias! Nuestro equipo se pondrá en contacto pronto con tu demo personalizada.',
    errorTitle: 'Ups, algo salió mal',
    errorBody:
      'No pudimos enviarlo ahora. Inténtalo de nuevo en un momento o escríbenos por WhatsApp.',
    consent:
      'Al enviar, aceptas ser contactado por Black Tech Digital sobre nuestras soluciones.',
    validation: {
      required: 'Campo obligatorio',
      email: 'Introduce un correo válido',
      minLength: 'Mínimo de {min} caracteres',
    },
  },
  footer: {
    tagline: 'SaaS white-label premium a un precio que se ajusta a tu negocio.',
    productsTitle: 'Soluciones',
    companyTitle: 'Empresa',
    legalTitle: 'Legal',
    about: 'Sobre nosotros',
    contact: 'Contacto',
    privacy: 'Privacidad',
    terms: 'Términos de uso',
    rights: 'Todos los derechos reservados.',
  },
};
