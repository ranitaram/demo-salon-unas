export interface Feature {
  title: string;
  text: string;
}

export interface Service {
  name: string;
  description: string;
  price: number;
  duration: string;
  featured?: boolean;
}

export interface PricingPackage {
  name: string;
  price: number;
  period: string;
  includes: string[];
  featured?: boolean;
}

export interface Review {
  name: string;
  text: string;
  rating: number;
  source: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Preset {
  id: "unas" | "salon" | "barberia";
  label: string;
  tone: string;
  accent: string;
  tagline: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  features: Feature[];
  services: Service[];
  pricing: PricingPackage[];
  pricingNote?: string;
  reviews: Review[];
  faqs: Faq[];
  galleryAlts: string[];
  whatsappMessage: string;
}
