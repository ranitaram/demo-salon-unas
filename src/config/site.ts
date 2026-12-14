import { unas } from "./presets/unas";
import type { Faq, Feature, PricingPackage, Review, Service } from "./presets/types";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Hour {
  days: string;
  time: string;
}

export interface Social {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
}

export interface Site {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  city: string;
  address: string;
  mapUrl: string;
  whatsappNumber: string;
  whatsappMessage: string;
  hours: Hour[];
  features: Feature[];
  services: Service[];
  gallery: GalleryImage[];
  reviews: Review[];
  pricing: PricingPackage[];
  pricingNote: string;
  faqs: Faq[];
  social: Social;
  siteUrl: string;
  googleSiteVerification: string;
}

// TODO:CLIENTE — reemplaza nombre, ciudad, slug, dirección, teléfono y redes.
const slug = "nail-salon";
const name = "[[NOMBRE]]";
const city = "[[CIUDAD]]";

export const site: Site = {
  slug,
  name,
  tagline: unas.tagline,
  description: unas.description,
  heroTitle: unas.heroTitle,
  heroSubtitle: unas.heroSubtitle,
  city,
  address: "[[DIRECCIÓN]]",
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "[[DIRECCIÓN]], [[CIUDAD]]",
  )}`,
  whatsappNumber: "52XXXXXXXXXX",
  whatsappMessage: unas.whatsappMessage,
  hours: [
    { days: "Lunes a Viernes", time: "10:00 – 20:00" },
    { days: "Sábado", time: "10:00 – 18:00" },
    { days: "Domingo", time: "Cerrado" },
  ],
  features: unas.features,
  services: unas.services,
  gallery: unas.galleryAlts.map((alt, index) => ({
    src: `/image/${slug}/gallery-0${index + 1}.png`,
    alt: `${alt} en ${name}`,
  })),
  reviews: unas.reviews,
  pricing: unas.pricing,
  pricingNote: unas.pricingNote ?? "",
  faqs: unas.faqs,
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  siteUrl: "https://nail-salon.pages.dev",
  googleSiteVerification: "",
};

export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatWhatsAppDisplay(): string {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("52")) {
    return `+52 ${digits.slice(2, 5)} ${digits.slice(5, 9)} ${digits.slice(9)}`;
  }
  return `+${site.whatsappNumber}`;
}

export function serviceMessage(serviceName: string): string {
  return `Hola, quiero agendar ${serviceName} en ${site.name}.`;
}
