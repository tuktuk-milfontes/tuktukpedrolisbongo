export type LanguageCode = 'pt' | 'en' | 'es' | 'fr';

export type PageId =
  | 'home'
  | 'about'
  | 'tours'
  | 'alfama'
  | 'custom'
  | 'special'
  | 'fleet'
  | 'gallery'
  | 'reviews'
  | 'booking'
  | 'contact'
  | 'legal'
  | 'privacy'
  | 'terms';

export type TourOptionId = 'alfama' | 'custom' | 'special' | 'other';

export type GalleryCategory =
  | 'all'
  | 'tuktuk'
  | 'guide'
  | 'lisbon'
  | 'viewpoints'
  | 'experiences';

export interface TitleDesc {
  t: string;
  d: string;
}

export interface KeyValue {
  k: string;
  v: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  date: string;
  tour: string;
  text: string;
  rating: number;
}

export interface LegalSection {
  h: string;
  p: string;
}

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    tours: string;
    fleet: string;
    gallery: string;
    reviews: string;
    booking: string;
    contact: string;
    bookNow: string;
    menu: string;
    close: string;
    lang: string;
  };
  home: {
    eyebrow: string;
    h1: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustItems: string[];
    featEyebrow: string;
    featTitle: string;
    featText: string;
    featMeta: string[];
    featCta: string;
    whyEyebrow: string;
    whyTitle: string;
    why: TitleDesc[];
    guideEyebrow: string;
    guideTitle: string;
    guideText: string;
    guideCta: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviewsCta: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryCta: string;
    ctaTitle: string;
    ctaText: string;
    ctaBtn: string;
  };
  about: {
    eyebrow: string;
    h1: string;
    intro: string;
    blocks: TitleDesc[];
    certTitle: string;
    certText: string;
    cert: KeyValue[];
    cta: string;
  };
  tours: {
    eyebrow: string;
    h1: string;
    intro: string;
    viewTour: string;
    bookTour: string;
    alfama: {
      tag: string;
      name: string;
      desc: string;
      meta: string;
    };
    custom: {
      tag: string;
      name: string;
      desc: string;
      meta: string;
    };
    special: {
      tag: string;
      name: string;
      desc: string;
      meta: string;
    };
  };
  alfama: {
    eyebrow: string;
    h1: string;
    intro: string;
    priceLabel: string;
    priceUnit: string;
    routeTitle: string;
    route: TitleDesc[];
    routeNote: string;
    featuresTitle: string;
    features: string[];
    included: string;
    includedList: string[];
    notIncluded: string;
    notIncludedList: string[];
    availabilityLabel: string;
    availabilityValue: string;
    cta: string;
  };
  custom: {
    eyebrow: string;
    h1: string;
    intro: string;
    points: string[];
    formTitle: string;
    cta: string;
  };
  special: {
    eyebrow: string;
    h1: string;
    intro: string;
    items: TitleDesc[];
    cta: string;
  };
  fleet: {
    eyebrow: string;
    h1: string;
    intro: string;
    specs: TitleDesc[];
    exterior: string;
    exteriorCaption: string;
    interior: string;
    interiorCaption: string;
    comfortTitle: string;
    comfortText: string;
    cta: string;
  };
  gallery: {
    eyebrow: string;
    h1: string;
    intro: string;
    all: string;
    cats: {
      tuktuk: string;
      guide: string;
      lisbon: string;
      viewpoints: string;
      experiences: string;
    };
    items: {
      id: string;
      title: string;
      caption: string;
      category: Exclude<GalleryCategory, 'all'>;
    }[];
    prev: string;
    next: string;
    close: string;
  };
  reviews: {
    eyebrow: string;
    h1: string;
    intro: string;
    ratingLabel: string;
    count: string;
    viewGoogle: string;
    testimonialsTitle: string;
    items: ReviewItem[];
  };
  booking: {
    eyebrow: string;
    h1: string;
    intro: string;
    notice: string;
    condTitle: string;
    cond: TitleDesc[];
    childTitle: string;
    childText: string;
    whatsappDirectTitle: string;
    whatsappDirectText: string;
  };
  contact: {
    eyebrow: string;
    h1: string;
    intro: string;
    phone: string;
    whatsapp: string;
    email: string;
    instagram: string;
    meeting: string;
    hours: string;
    hoursValue: string;
    mapBtn: string;
    mapConsentTitle: string;
    mapConsent: string;
    loadMap: string;
    formTitle: string;
  };
  form: {
    tour: string;
    tourOpt: Record<TourOptionId, string>;
    date: string;
    time: string;
    passengers: string;
    language: string;
    langOpt: Record<LanguageCode, string>;
    name: string;
    email: string;
    phone: string;
    pickup: string;
    yes: string;
    no: string;
    pickupLocation: string;
    pickupPlaceholder: string;
    duration: string;
    places: string;
    placesPlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    select: string;
    consent: string;
    privacy: string;
    submitWhatsapp: string;
    contactSubmitWhatsapp: string;
    okTitle: string;
    okText: string;
    okContactTitle: string;
    okContactText: string;
    openWhatsapp: string;
    sendEmail: string;
    copyMessage: string;
    copied: string;
    again: string;
    summaryTitle: string;
    err: {
      required: string;
      email: string;
      phone: string;
      date: string;
      passengers: string;
      consent: string;
    };
  };
  legal: {
    notice: {
      eyebrow: string;
      h1: string;
      s: LegalSection[];
    };
    privacy: {
      eyebrow: string;
      h1: string;
      s: LegalSection[];
    };
    terms: {
      eyebrow: string;
      h1: string;
      s: LegalSection[];
    };
  };
  footer: {
    tagline: string;
    cert: string;
    navTitle: string;
    toursTitle: string;
    legalTitle: string;
    legalNotice: string;
    privacy: string;
    terms: string;
    complaints: string;
    copyright: string;
  };
}
