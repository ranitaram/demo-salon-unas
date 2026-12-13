import type { Preset } from "./types";

// TODO:CLIENTE — precios, reseñas y textos son de ejemplo.
export const unas: Preset = {
  id: "unas",
  label: "Salón de uñas",
  tone: "Cuidado y detalle. Cercano y delicado. Enfatiza higiene y diseño.",
  accent: "#E85D9A",
  tagline: "Detalles que se notan",
  description:
    "Manicure, pedicure, uñas acrílicas, gel y nail art con material esterilizado y diseños a tu gusto. Agenda por WhatsApp.",
  heroTitle: "Uñas perfectas, hasta el último detalle",
  heroSubtitle:
    "Manicure, gel, acrílico y nail art con higiene impecable. Reserva tu cita por WhatsApp.",
  features: [
    { title: "Diseño a tu medida", text: "Traes tu idea y la hacemos realidad." },
    { title: "Higiene impecable", text: "Material esterilizado y limas nuevas por clienta." },
    { title: "Duración real", text: "Productos que aguantan semanas sin levantarse." },
    { title: "Cita por WhatsApp", text: "Manda tu inspiración y agenda en minutos." },
  ],
  services: [
    { name: "Manicure clásico", description: "Limado, cutícula e hidratación con esmalte.", price: 180, duration: "45 min" },
    { name: "Gel semipermanente", description: "Color brillante de larga duración.", price: 280, duration: "1 h", featured: true },
    { name: "Uñas acrílicas", description: "Set completo con la forma y largo que prefieras.", price: 450, duration: "2 h" },
    { name: "Pedicure spa", description: "Exfoliación, masaje y esmalte.", price: 350, duration: "1 h 15 min" },
    { name: "Nail art", description: "Diseños, pedrería y efectos por uña.", price: 40, duration: "+15 min" },
    { name: "Retiro y mantenimiento", description: "Retiro seguro o relleno de acrílico.", price: 250, duration: "1 h 30 min" },
  ],
  pricing: [
    { name: "Mantenimiento mensual", price: 700, period: "al mes", includes: ["2 geles o 1 relleno", "Nail art sencillo", "Hidratación de cutícula"], featured: true },
    { name: "Manos y pies", price: 560, period: "por visita", includes: ["Gel en manos", "Pedicure spa"] },
  ],
  pricingNote: "El nail art se cotiza según el diseño. Manda tu referencia por WhatsApp.",
  reviews: [
    { name: "Cliente de ejemplo 1", text: "Me duraron perfectas más de tres semanas.", rating: 5, source: "Google" },
    { name: "Cliente de ejemplo 2", text: "Hicieron exactamente el diseño que les mostré.", rating: 5, source: "Google" },
    { name: "Cliente de ejemplo 3", text: "Se nota la limpieza y el cuidado en cada paso.", rating: 5, source: "Google" },
  ],
  faqs: [
    { question: "¿Cuánto duran las uñas de gel y acrílico?", answer: "El gel de 2 a 3 semanas y el acrílico de 3 a 4, con mantenimiento." },
    { question: "¿Puedo llevar un diseño de referencia?", answer: "Claro, envíalo por WhatsApp y te damos cotización." },
    { question: "¿Cuánto dura una cita?", answer: "Entre 1 y 2 horas según el servicio." },
    { question: "¿Cómo esterilizan el material?", answer: "Desinfectamos y esterilizamos cada herramienta entre clientas." },
    { question: "¿Aceptan tarjeta?", answer: "Sí, además de efectivo y transferencia." },
  ],
  galleryAlts: ["Gel semipermanente", "Uñas acrílicas", "Nail art", "Pedicure spa", "Diseño francés", "Estación de trabajo"],
  whatsappMessage: "Hola, quiero agendar una cita de uñas.",
};
