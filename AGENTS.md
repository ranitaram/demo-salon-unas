# PROMPT MAESTRO — Plantilla Web para Negocios de Belleza
## (salón de belleza · barbería · salón de uñas · spa · masajes)

## 1. Rol
Actúa como desarrollador front-end senior. Construye una landing page
one-page, estática y profesional para un negocio local de belleza, usando
placeholders cuando no haya contenido real. Yo (el dueño del negocio) te
iré pasando las imágenes y los textos al final; tú los integras sin
rehacer la estructura.

## 2. Objetivo
- Entregar una web completa que compile y funcione desde el primer momento,
  con contenido de relleno realista y marcado claramente lo que falta.
- Secciones: Hero, Servicios, Galería, Reseñas, Precios/Paquetes,
  Horarios/Ubicación, Preguntas frecuentes y CTA a WhatsApp, más footer,
  elementos flotantes y datos estructurados.
- El objetivo del sitio es que el cliente agende/escriba por WhatsApp.

## 3. Stack y restricciones (no negociables)
- Next.js 16 (App Router) + React 19 + TypeScript strict + Tailwind CSS v4.
- `next.config.ts`:
  - `output: "export"` (export estático).
  - `images: { unoptimized: true }`.
  - `cacheComponents: false`, `partialPrefetching: false`, `devIndicators: false`.
  - `turbopack.root = projectRoot` y regla CSS `@tailwindcss/turbopack`.
- Deploy en Cloudflare Pages vía `wrangler.jsonc` (`assets.directory: "./out"`).
- `package-lock.json` siempre en sync (`npm ci` debe pasar).
- Sin librerías de UI ni de animación externas: iconos SVG inline,
  animaciones en CSS puro.
- Mobile-first, accesible: `focus-visible`, `aria-*`, contraste,
  `prefers-reduced-motion` respetado, `scroll-smooth`.

## 4. Estructura de archivos
```
src/
  app/
    layout.tsx            # metadata, fuentes, script anti-flash de tema
    page.tsx              # orden de secciones
    globals.css           # tokens, temas claro/oscuro, animaciones
    manifest.ts           # PWA manifest
    robots.ts             # robots.txt
    sitemap.ts            # sitemap.xml
    opengraph-image.tsx   # OG image generada por código (next/og)
    twitter-image.tsx     # reexporta la OG
    icon.svg              # favicon
  config/
    site.ts               # ÚNICA fuente de verdad del negocio
    theme.ts              # clave de tema + colores
  components/
    sections/             # Hero, Services, Gallery, Reviews, Pricing, HoursLocation, Faq, FinalCta
    SectionHeading.tsx
    WhatsAppButton.tsx    # + WhatsAppIcon
    WhatsAppFab.tsx
    ThemeToggle.tsx       # + FloatingThemeToggle
    GradientCard.tsx
    Footer.tsx
    StructuredData.tsx
public/image/             # slots de imágenes (placeholders)
```

## 5. Configuración central (`src/config/site.ts`)
Todo dato editable vive aquí; los componentes solo leen de `site`.
Define tipos y exporta un objeto `site` con:
- `name`, `tagline`, `description`, `city`, `address`, `mapUrl`.
- `whatsappNumber` (52 + 10 dígitos, sin signos), `whatsappMessage`.
- `hours`: lista `{ days, time }`.
- `services`: lista `{ name, description, price, duration, featured? }`.
- `gallery`: lista `{ src, alt }`.
- `reviews`: lista `{ name, text, rating, source }`.
- `pricing`: paquetes `{ name, price, period, includes[], featured? }`
  (opcional) y `pricingNote` (texto bajo las tarjetas; si está vacío no se muestra).
- `faqs`: lista `{ question, answer }`.
- `social`: `{ instagram?, facebook?, tiktok? }`.
- `siteUrl` (dominio final) y `googleSiteVerification` (placeholder vacío).
- Helpers: `whatsappUrl(message?)`, `formatPrice(n)` (es-MX MXN),
  `formatWhatsAppDisplay()`.

## 6. Sistema de diseño
- Tipografía: `Fraunces` (display, headings) + `DM Sans` (sans, cuerpo),
  vía `next/font/google` con variables CSS.
- Paleta de marca: morado `#2E1F5E`, rosa `#F4A8C7`, aqua `#36C6C5`,
  lila `#F6F2FC`.
- Tokens semánticos en `@theme` (Tailwind v4): `page`, `surface`, `line`,
  `ink`, `muted`, `accent`, `accent-soft`, `highlight`, `highlight-soft`,
  `brand`, `panel`, `panel-ink`, `glow-aqua`, `glow-rosa`.
- Tema claro/oscuro con `data-theme` en `<html>`, `suppressHydrationWarning`,
  script inline anti-flash en `<head>` y botón `ThemeToggle` (+ `FloatingThemeToggle`).
- Sombras y radios consistentes; animación `rise` en el hero; todo el movimiento
  se anula con `prefers-reduced-motion`.

## 7. Secciones (en este orden)
1. **Header + Hero**
   - Logo, nav interna (Servicios, Galería, Reseñas, Precios, Ubicación, Preguntas)
     y botón WhatsApp.
   - Badge con la ciudad, H1 con propuesta de valor, subtítulo, CTA WhatsApp y
     una "ficha" visual del negocio (mockup tipo Google Maps con reseñas).
2. **FeatureStrip** — franja de 4 beneficios (ej. atención personalizada,
   productos, higiene, agenda por WhatsApp).
3. **Servicios** — grid de tarjetas con nombre, descripción, precio y duración;
   botón "Agendar por WhatsApp" por servicio. Usa `GradientCard` para destacados.
4. **Galería** — grid responsive de imágenes con slots fijos (lazy load).
5. **Reseñas** — tarjetas con nombre, estrellas, texto y fuente (Google).
6. **Precios/Paquetes** — 1–3 tarjetas con nombre, precio, periodo y lista de
   "incluye"; destaca una con `GradientCard`, CTA WhatsApp por paquete y
   `pricingNote` opcional debajo. Complementa el precio unitario de Servicios.
7. **Horarios y Ubicación** — tabla de horarios + dirección + botón "Cómo llegar"
   (link a Google Maps) y teléfono.
8. **Preguntas frecuentes** — acordeón `details/summary` con chevron
   (rotación al abrir), una columna centrada; alimenta el schema `FAQPage`.
9. **CTA final** — bloque oscuro (`bg-panel`) con mensaje y botón WhatsApp.
10. **Footer** — logo, descripción corta, secciones, contacto, redes y ciudad.
11. **Flotantes** — `WhatsAppFab` (aparece al pasar el hero) y `FloatingThemeToggle`.
12. **StructuredData** — JSON-LD al final del `<body>`.

Cada sección usa `SectionHeading` (eyebrow + título + descripción) y anclas
`id` para el nav. Todos los textos salen de `site.ts`.

## 8. Adaptación por nicho
- **Salón de belleza:** tono cálido y cercano; servicios corte, color, peinado,
  facial, maquillaje; paquetes de novia/eventos; enfatiza "luce bien, siéntete bien".
- **Barbería:** tono directo y urbano; servicios corte, barba, afeitado,
  diseños; paquetes mensuales de corte; enfatiza tradición y estilo.
- **Salón de uñas:** tono cuidado y detalle; servicios manicure, pedicure,
  uñas acrílicas, gel, nail art; paquetes de mantenimiento; enfatiza higiene y diseño.
Mantén la misma arquitectura y sistema de diseño; solo cambia copy, servicios,
precios, reseñas, FAQs y, si se pide, el color de acento.

## 9. Placeholders y entrega de contenido
- Imágenes: usa rutas fijas en `/public/image/{negocio}/`:
  `hero.jpg`, `gallery-01.jpg` … `gallery-06.jpg`, `logo.svg`.
  Crea archivos placeholder temporales con esos nombres.
- Textos sin datos: usa formato `[[NOMBRE]]`, `[[CIUDAD]]`, `[[PRECIO]]`,
  `[[HORARIO]]`, `[[TELÉFONO]]`, `[[PAQUETE]]`, `[[PREGUNTA]]` o datos de
  ejemplo realistas.
- Ningún dato de contacto o precio inventado debe llegar a producción sin avisar.
- Al final, entrega un **checklist de contenido pendiente**: nombre, teléfono,
  dirección, horarios, servicios+precios, paquetes, fotos, reseñas, preguntas
  frecuentes y redes.
- Integración posterior: se reemplazan los archivos en la misma ruta y se
  actualiza `site.ts`; no se toca la estructura ni los componentes.

## 10. SEO y metadatos
- `layout.tsx`: `metadataBase`, title con template, description, canonical,
  `robots` (index/follow), `openGraph` (type website, locale es_MX),
  `twitter` (summary_large_image), verification opcional.
- `opengraph-image.tsx` generada con `next/og` (nombre, ciudad, tagline, 1200×630);
  `twitter-image.tsx` la reexporta.
- `manifest.ts`, `robots.ts`, `sitemap.ts`, `icon.svg`.
- JSON-LD (`StructuredData.tsx`): `LocalBusiness`/`ProfessionalService`,
  `WebSite`, `Service` (uno por servicio, con `Offer` de precio) y `FAQPage`
  generado a partir de `site.faqs`.

## 11. Verificación (obligatoria antes de entregar)
- `npm run lint` sin errores.
- `npm run build` sin errores (export estático correcto).
- Revisar `out/`: existen todas las imágenes referenciadas y ninguna supera 25 MiB.
- Probar responsive (móvil/desktop), tema claro/oscuro y navegación por teclado.

## 12. Flujo de trabajo esperado
1. Confirmar nicho, nombre y ciudad (o usar placeholders).
2. Generar proyecto + estructura + secciones + `site.ts` con placeholders.
3. Entregar build funcionando y el checklist de contenido pendiente.
4. Yo paso imágenes y textos; tú los integras en las rutas y campos ya definidos.
5. Re-verificar lint/build.

##
los presets de nicho viven en src/config/presets/

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
