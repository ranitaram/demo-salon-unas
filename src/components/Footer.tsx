import {
  formatWhatsAppDisplay,
  site,
  whatsappUrl,
} from "@/config/site";

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#precios", label: "Precios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#faq", label: "Preguntas" },
];

const socials = [
  { key: "instagram" as const, label: "Instagram" },
  { key: "facebook" as const, label: "Facebook" },
  { key: "tiktok" as const, label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-lg text-accent">
              {site.name.replace(/[^A-Za-zÁÉÍÓÚÑ]/g, "").charAt(0) || "N"}
            </span>
            <span className="font-display text-xl text-ink">{site.name}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {site.description}
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline"
          >
            {formatWhatsAppDisplay()}
          </a>
        </div>

        <nav aria-label="Secciones del sitio">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
            Secciones
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-ink/80 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
            Contacto
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-ink/80">
            <li>{site.address}</li>
            <li>{site.city}</li>
            <li>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Ver en Google Maps
              </a>
            </li>
          </ul>
          {socials.some((social) => site.social[social.key]) ? (
            <ul className="mt-4 flex gap-4 text-sm">
              {socials.map((social) =>
                site.social[social.key] ? (
                  <li key={social.key}>
                    <a
                      href={site.social[social.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink/80 transition-colors hover:text-accent"
                    >
                      {social.label}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.city}
          </p>
          <p>Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
