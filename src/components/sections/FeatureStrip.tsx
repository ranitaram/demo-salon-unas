import { site } from "@/config/site";

const icons = [
  "M4 12l4 4L20 4",
  "M12 3v18M3 12h18",
  "M5 12a7 7 0 0 1 14 0M12 12l4 3",
  "M4 5h16v10H4zM2 19h20",
];

export default function FeatureStrip() {
  return (
    <section aria-label="Beneficios" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {site.features.map((feature, index) => (
          <div key={feature.title} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
                <path d={icons[index % icons.length]} />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{feature.title}</p>
              <p className="text-sm text-muted">{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
