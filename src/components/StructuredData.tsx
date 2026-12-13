import { site, whatsappUrl } from "@/config/site";

export default function StructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${site.siteUrl}/#business`,
    name: site.name,
    description: site.description,
    url: site.siteUrl,
    telephone: `+${site.whatsappNumber}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressCountry: "MX",
    },
    areaServed: site.city,
    sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok].filter(
      Boolean,
    ),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.siteUrl}/#website`,
    name: site.name,
    url: site.siteUrl,
    inLanguage: "es-MX",
    publisher: { "@id": `${site.siteUrl}/#business` },
  };

  const services = site.services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: { "@id": `${site.siteUrl}/#business` },
    areaServed: site.city,
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "MXN",
      url: whatsappUrl(),
    },
  }));

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const jsonLd = [localBusiness, website, ...services, faqPage];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
