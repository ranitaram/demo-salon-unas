import { site } from "@/config/site";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-panel px-6 py-14 text-center text-panel-ink sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-glow-rosa blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-glow-aqua blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-panel-ink/70">
            Agenda tu cita
          </p>
          <h2 className="mt-4 text-3xl leading-tight text-panel-ink sm:text-4xl">
            Tus manos merecen este detalle
          </h2>
          <p className="mt-4 text-base leading-relaxed text-panel-ink/80">
            Escríbenos por WhatsApp, manda tu diseño de referencia y reserva tu
            espacio en {site.city}.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton label="Escribir por WhatsApp" className="text-base" />
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-panel-ink/30 px-5 py-3 text-sm font-semibold text-panel-ink transition-colors hover:bg-panel-ink hover:text-panel"
            >
              Ver servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
