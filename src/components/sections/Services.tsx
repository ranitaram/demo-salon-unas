import { formatPrice, serviceMessage, site } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";
import GradientCard from "@/components/GradientCard";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Servicios"
        title="Elige tu servicio y agenda en minutos"
        description="Cada servicio incluye material esterilizado y atención personalizada. Los precios son de referencia."
      />

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {site.services.map((service) => {
          const body = (
            <div className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl leading-snug text-ink">{service.name}</h3>
                {service.featured ? (
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                    Popular
                  </span>
                ) : null}
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
                <span className="font-display text-2xl text-ink">
                  {formatPrice(service.price)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-3.5 w-3.5" aria-hidden>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  {service.duration}
                </span>
              </div>
              <WhatsAppButton
                message={serviceMessage(service.name)}
                label="Agendar"
                variant="light"
                className="mt-4 w-full"
              />
            </div>
          );

          return (
            <li key={service.name}>
              {service.featured ? (
                <GradientCard as="div" className="h-full">
                  {body}
                </GradientCard>
              ) : (
                <div className="h-full rounded-3xl border border-line bg-surface transition-shadow hover:shadow-[0_20px_45px_-30px_var(--glow-rosa)]">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
