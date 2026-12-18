import type { IconName } from "@/components/Icon";

export type CallStatus = "abierta" | "cerrada";

export type Call = {
  service: string; // slug del servicio
  status: CallStatus;
  title: string;
  text: string;
  date: string;
  icon: IconName;
  cta: string;
};

export const featuredCall = {
  service: "deportes",
  title: "Talleres Deportivos 2026-I",
  text: "Gratuitos para toda la comunidad: vóley, futsal, fútbol, básquetbol, ajedrez, tenis de mesa, frontón y balonmano.",
  cta: "Inscribirme",
};

export const calls: Call[] = [
  {
    service: "deportes",
    status: "abierta",
    title: "Talleres Deportivos 2026-I",
    text: "Inscripción gratuita para vóley, futsal, fútbol, básquetbol, ajedrez, tenis de mesa, frontón y balonmano.",
    date: "Inscripción abierta",
    icon: "trophy",
    cta: "Postular",
  },
  {
    service: "cultura",
    status: "abierta",
    title: "Talleres Culturales 2026-I",
    text: "Teatro, banda, danzas y música para toda la comunidad estudiantil.",
    date: "Inscripción abierta",
    icon: "music",
    cta: "Postular",
  },
  {
    service: "asistencia-social",
    status: "cerrada",
    title: "Programa de Apoyo Social UNDC 2026-I",
    text: "Para estudiantes de pregrado desde el cuarto año, de escasos recursos. Postulación con CV documentado.",
    date: "14 – 20 may 2026",
    icon: "heart",
    cta: "Ver resultados",
  },
  {
    service: "comedor-universitario",
    status: "cerrada",
    title: "Becas para el Comedor Universitario 2026-I",
    text: "Solo se evalúan postulaciones con documentación completa.",
    date: "20 – 25 mar 2026",
    icon: "utensils",
    cta: "Ver resultados",
  },
];

export type EventCategory = "salud" | "psicopedagogia" | "comedor" | "cultura" | "biblioteca";

export const eventFilters: { key: EventCategory | "todos"; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "salud", label: "Salud" },
  { key: "psicopedagogia", label: "Psicopedagogía" },
  { key: "comedor", label: "Comedor" },
  { key: "cultura", label: "Cultura" },
  { key: "biblioteca", label: "Biblioteca" },
];

export type DbuEvent = {
  service: string;
  category: EventCategory;
  day: string;
  month: string;
  title: string;
  place: string;
};

export const events: DbuEvent[] = [
  {
    service: "servicios-medicos",
    category: "salud",
    day: "15–22",
    month: "JUL 2025",
    title: "Evaluaciones médicas para estudiantes",
    place: "Tópico, Pabellón de Usos Múltiples – San Luis",
  },
  {
    service: "psicopedagogia",
    category: "psicopedagogia",
    day: "21",
    month: "JUL 2025",
    title: "Charla sobre Necesidades Educativas Especiales",
    place: "Auditorio del Edificio de Usos Múltiples · 3:00 p. m.",
  },
  {
    service: "servicios-medicos",
    category: "salud",
    day: "17",
    month: "JUL 2025",
    title: "Capacitación en primeros auxilios",
    place: "Auditorio del Edificio de Usos Múltiples · 9:00 a. m.",
  },
  {
    service: "comedor-universitario",
    category: "comedor",
    day: "9–11",
    month: "JUL 2025",
    title: "Campaña nutricional",
    place: "Distintas sedes",
  },
  {
    service: "cultura",
    category: "cultura",
    day: "4",
    month: "JUL 2025",
    title: "Teatro: «Una historia como la del Titanic»",
    place: "Comedor Universitario · 12:00 p. m.",
  },
  {
    service: "biblioteca",
    category: "biblioteca",
    day: "1–4",
    month: "JUL 2025",
    title: "Capacitación en bibliotecas virtuales",
    place: "Google Meet · 3:00 – 4:00 p. m.",
  },
];

export const studentInfo: {
  title: string;
  text: string;
  link: string;
  href: string;
  icon: IconName;
  bg: string;
}[] = [
  {
    title: "Horarios de atención",
    text: "Oficina DBU de lunes a viernes, de 8:00 a. m. a 5:00 p. m. Cada servicio publica su propio horario.",
    link: "Ver horarios",
    href: "#estudiantes",
    icon: "clock",
    bg: "#F5E7EE",
  },
  {
    title: "Becas y beneficios",
    text: "Beca del comedor, Programa de Apoyo Social y otros beneficios: requisitos, cronogramas y resultados.",
    link: "Ver becas",
    href: "/asistencia-social",
    icon: "heart",
    bg: "#EDEEF9",
  },
  {
    title: "¿Una emergencia en el campus?",
    text: "El tópico atiende de lunes a viernes de 8:00 a. m. a 10:00 p. m. y los sábados de 8:00 a. m. a 5:00 p. m.",
    link: "Servicios Médicos",
    href: "/servicios-medicos",
    icon: "shield",
    bg: "#FAF4E3",
  },
  {
    title: "Directorio del personal",
    text: "Encuentra a la persona responsable de cada servicio y cómo escribirle.",
    link: "Ver directorio",
    href: "#estudiantes",
    icon: "people",
    bg: "#FFF1ED",
  },
];
