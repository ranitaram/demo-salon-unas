import Image from "next/image";
import { site } from "@/config/site";
import SectionHeading from "@/components/SectionHeading";

export default function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-24 border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Galería"
          title="Trabajos que hablan por sí solos"
          description="Una muestra de diseños y acabados. Reemplaza estas imágenes por fotos reales del salón."
          align="center"
        />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {site.gallery.map((image, index) => (
            <li
              key={image.src}
              className={`group relative overflow-hidden rounded-2xl border border-line bg-accent-soft ${
                index === 0 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-square">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {image.alt}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
