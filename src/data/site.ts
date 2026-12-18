export const site = {
  name: "Dirección de Bienestar Universitario",
  shortName: "DBU UNDC",
  url: "https://dbu.undc.edu.pe",
  university: { name: "Universidad Nacional de Cañete", url: "https://www.undc.edu.pe" },
  description:
    "Salud, alimentación, orientación, deporte, cultura y biblioteca: los servicios de la Dirección de Bienestar Universitario de la UNDC.",
  email: "bienestaruniversitario@undc.edu.pe",
  emailAlt: "dbu@undc.edu.pe",
  whatsapp: { label: "WhatsApp 967 279 268", href: "https://wa.me/51967279268" },
  facebook: { label: "Facebook: Dirección de Bienestar Universitario", href: "https://www.facebook.com" },
  address: "Casa de la Cultura, Av. Mariscal Benavides 1370, San Vicente de Cañete",
  hours: "Lunes a viernes, 8:00 a. m. – 5:00 p. m.",
  copyrightYear: 2026,
};

export type NavKey = "inicio" | "nosotros" | "servicios" | "convocatorias" | "eventos" | "estudiantes" | "contacto";

export const mainNav: { key: NavKey; label: string; href: string }[] = [
  { key: "inicio", label: "Inicio", href: "/" },
  { key: "nosotros", label: "Nosotros", href: "/#nosotros" },
  { key: "servicios", label: "Servicios", href: "/#servicios" },
  { key: "convocatorias", label: "Convocatorias", href: "/#convocatorias" },
  { key: "eventos", label: "Eventos", href: "/#eventos" },
  { key: "estudiantes", label: "Becas y beneficios", href: "/#estudiantes" },
  { key: "contacto", label: "Contacto", href: "#contacto" },
];

export const aboutLinks = [
  { label: "Presentación", href: "/#nosotros" },
  { label: "Objetivos", href: "/#nosotros" },
  { label: "Base legal", href: "/#nosotros" },
  { label: "Visión y misión", href: "/#nosotros" },
];
