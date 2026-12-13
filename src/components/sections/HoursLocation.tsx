import { formatWhatsAppDisplay, site, whatsappUrl } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";

export default function HoursLocation() {
  return (
    <section id="ubicacion" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Ubicación y horarios"
        title="Visítanos cuando mejor te acomode"
        description="Agenda tu cita por WhatsApp para asegurar tu horario."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="flex items-center gap-2 text-lg text-ink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5 text-accent" aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            Horarios
          </h3>
          <dl className="mt-5 divide-y divide-line">
            {site.hours.map((hour) => (
              <div key={hour.days} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                <dt className="text-ink/90">{hour.days}</dt>
                <dd className="font-medium text-ink">{hour.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted">
            Los horarios son de referencia. Confirma disponibilidad por WhatsApp.
          </p>
        </div>

        <div className="flex flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="flex items-center gap-2 text-lg text-ink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-accent" aria-hidden>
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Dirección
          </h3>
          <address className="mt-4 not-italic text-sm leading-relaxed text-ink/90">
            {site.address}
            <br />
            {site.city}
          </address>

          <div className="mt-5 space-y-2 text-sm">
            <p className="text-muted">
              Teléfono / WhatsApp:{" "}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline"
              >
                {formatWhatsAppDisplay()}
              </a>
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-[filter] hover:brightness-105"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden>
                <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Cómo llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
