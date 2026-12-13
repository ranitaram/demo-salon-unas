import { formatPrice, site } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";
import GradientCard from "@/components/GradientCard";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Pricing() {
  if (site.pricing.length === 0) return null;

  return (
    <section id="precios" className="scroll-mt-24 border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Precios"
          title="Paquetes que te ahorran tiempo y dinero"
          description="Combina servicios y mantén tus uñas impecables. Precios de referencia."
          align="center"
        />

        <ul className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {site.pricing.map((pack) => {
            const body = (
              <div className="flex h-full flex-col p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl text-ink">{pack.name}</h3>
                  {pack.featured ? (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                      Recomendado
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl text-ink">
                    {formatPrice(pack.price)}
                  </span>
                  <span className="text-sm text-muted">{pack.period}</span>
                </div>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {pack.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink/90">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton
                  message={`Hola, me interesa el paquete ${pack.name} de ${site.name}.`}
                  label="Quiero este paquete"
                  variant={pack.featured ? "solid" : "light"}
                  className="mt-6 w-full"
                />
              </div>
            );

            return (
              <li key={pack.name}>
                {pack.featured ? (
                  <GradientCard className="h-full">{body}</GradientCard>
                ) : (
                  <div className="h-full rounded-3xl border border-line bg-surface">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {site.pricingNote ? (
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">
            {site.pricingNote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
