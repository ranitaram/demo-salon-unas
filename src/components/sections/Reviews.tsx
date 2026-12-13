import { site } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-highlight" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 ${index < rating ? "" : "opacity-30"}`}
          aria-hidden
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="resenas" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Reseñas"
        title="Lo que dicen nuestras clientas"
        description="Reseñas de ejemplo. Sustitúyelas por opiniones reales verificadas."
      />

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {site.reviews.map((review) => (
          <li
            key={review.name}
            className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6"
          >
            <Stars rating={review.rating} />
            <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink/90">
              “{review.text}”
            </blockquote>
            <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft font-display text-accent">
                {review.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{review.name}</p>
                <p className="text-xs text-muted">Reseña de {review.source}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
