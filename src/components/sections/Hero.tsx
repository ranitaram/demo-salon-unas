import Image from "next/image";
import { formatWhatsAppDisplay, site } from "@/config/site";
import WhatsAppButton from "@/components/WhatsAppButton";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-highlight" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden" aria-labelledby="hero-title">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-glow-rosa blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-glow-aqua blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden>
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {site.city}
          </span>

          <h1
            id="hero-title"
            className="mt-5 text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
          >
            {site.heroTitle}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {site.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton className="text-base" />
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Ver servicios
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-4 w-4" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
            <div>
              <dt className="text-muted">Reseñas</dt>
              <dd className="mt-1 font-display text-2xl text-ink">4.9★</dd>
            </div>
            <div>
              <dt className="text-muted">Servicios</dt>
              <dd className="mt-1 font-display text-2xl text-ink">{site.services.length}</dd>
            </div>
            <div>
              <dt className="text-muted">Agenda</dt>
              <dd className="mt-1 font-display text-2xl text-ink">WhatsApp</dd>
            </div>
          </dl>
        </div>

        <div className="animate-rise-delay-2">
          <div className="relative rounded-3xl border border-line bg-surface p-3 shadow-[0_30px_70px_-40px_var(--glow-rosa)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-accent-soft">
              <Image
                src={`/image/${site.slug}/hero.svg`}
                alt={`Trabajo destacado de ${site.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg text-ink">{site.name}</p>
                  <p className="text-sm text-muted">{site.address}</p>
                </div>
                <span className="rounded-full bg-highlight-soft px-2.5 py-1 text-xs font-semibold text-brand">
                  Abierto
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <Stars rating={5} />
                <span className="text-sm font-semibold text-ink">4.9</span>
                <span className="text-sm text-muted">· {site.reviews.length} reseñas</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5" aria-hidden>
                    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Cómo llegar
                </a>
                <span className="inline-flex items-center rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted">
                  {formatWhatsAppDisplay()}
                </span>
              </div>
            </div>

            <div className="absolute -left-4 top-6 hidden max-w-[180px] rounded-2xl border border-line bg-surface p-3 shadow-lg sm:block">
              <p className="text-xs font-semibold text-ink">“{site.reviews[0]?.text}”</p>
              <p className="mt-1 text-[11px] text-muted">{site.reviews[0]?.name}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
