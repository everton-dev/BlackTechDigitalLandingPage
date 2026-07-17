/**
 * Strongly-typed translation contract.
 *
 * Every locale dictionary must implement this exact shape, so a missing or
 * misspelled key becomes a compile-time error instead of a runtime blank string.
 * Keys are grouped by page section to keep authoring and review manageable.
 */
export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  header: {
    brand: string;
    nav: {
      products: string;
      howItWorks: string;
      pricing: string;
      contact: string;
    };
    languageLabel: string;
    cta: string;
  };
  hero: {
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string;
  };
  products: {
    sectionTitle: string;
    sectionSubtitle: string;
    realEstate: ProductCopy;
    music: ProductCopy;
    martialArts: ProductCopy;
    whiteLabelBadge: string;
  };
  howItWorks: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: readonly StepCopy[];
  };
  pricing: {
    sectionTitle: string;
    sectionSubtitle: string;
    monthly: string;
    yearly: string;
    yearlyHint: string;
    perMonth: string;
    perYear: string;
    mostPopular: string;
    ctaChoose: string;
    features: {
      whiteLabel: string;
      updates: string;
      support: string;
      hosting: string;
    };
  };
  leadForm: {
    sectionTitle: string;
    sectionSubtitle: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    interest: string;
    interestOptions: {
      realEstate: string;
      music: string;
      martialArts: string;
      other: string;
    };
    message: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    consent: string;
    validation: {
      required: string;
      email: string;
      minLength: string;
    };
  };
  footer: {
    tagline: string;
    productsTitle: string;
    companyTitle: string;
    legalTitle: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}

export interface ProductCopy {
  name: string;
  tagline: string;
  description: string;
  features: readonly string[];
}

export interface StepCopy {
  title: string;
  description: string;
}
