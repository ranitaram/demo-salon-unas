import { site } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-y border-line bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Resolvemos tus dudas antes de tu cita"
          description="Si no ves tu pregunta, escríbenos por WhatsApp."
          align="center"
        />

        <div className="mt-10 space-y-3">
          {site.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-line bg-page px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-ink">
                {faq.question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                  aria-hidden
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
