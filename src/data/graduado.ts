// Contenido de la página de la Unidad de Seguimiento al Graduado, extraído del diseño
// "Web DBU UNDC". Para editar textos, cambia los valores aquí.
// Los textos entre corchetes ([Nombre…], [FECHA]…) son marcadores del diseño: reemplázalos
// por el contenido real cuando la unidad lo entregue.
import type { IconName } from "@/components/Icon";
import type { LinkData } from "./types";

export const basePath = "/seguimiento-al-graduado";

type Section = {
  /** Ancla del bloque en la página principal (#eventos, #bolsa…). */
  id: string;
  /** Subruta de la sección: /seguimiento-al-graduado/<slug>. */
  slug: string;
  label: string;
  icon: IconName;
  text: string;
};

/** Secciones de la unidad: menú bajo la portada, tarjetas de «Todo lo que la oficina ofrece» y subpáginas. */
export const sections: Section[] = [
  {
    id: "eventos",
    label: "Eventos",
    icon: "people",
    text: "Reencuentros de egresados y actividades presenciales, con la crónica y las fotos de cada uno.",
    slug: "eventos",
  },
  {
    id: "talleres",
    label: "Talleres y cursos",
    icon: "book",
    text: "Formación gratuita para egresados: nombre, descripción y flyer de cada taller o curso.",
    slug: "talleres-y-cursos",
  },
  {
    id: "bolsa",
    label: "Bolsa de trabajo",
    icon: "briefcase",
    text: "Ofertas de la bolsa del Ministerio de Trabajo, guías para usarla y convocatorias CAS de la UNDC.",
    slug: "bolsa-de-trabajo",
  },
  {
    id: "reportes",
    label: "Reportes",
    icon: "file",
    text: "Reportes de egresados, bachilleres y titulados de la universidad.",
    slug: "reportes",
  },
  {
    id: "escuelas",
    label: "Contacto por escuelas",
    icon: "mail",
    text: "Escribe al responsable de seguimiento de tu escuela profesional.",
    slug: "contacto-por-escuelas",
  },
  {
    id: "encuestas",
    label: "Encuestas",
    icon: "check",
    text: "Todas las encuestas de la oficina: egresados, empleadores y más.",
    slug: "encuestas",
  },
];

export const getSection = (slug: string) => sections.find((sec) => sec.slug === slug);

/** Enlace a la subpágina de una sección, a partir de su ancla (p. ej. "eventos"). */
export function sectionHref(id: string) {
  const sec = sections.find((x) => x.id === id);
  if (!sec) throw new Error(`Sección desconocida: ${id}`);
  return `${basePath}/${sec.slug}`;
}

export const hero = {
  eyebrow: "Unidad de la DBU",
  title: "Te acompañamos después de la universidad",
  intro:
    "Somos la unidad de la Dirección de Bienestar Universitario que mantiene el vínculo con los egresados y graduados de la UNDC: te conectamos con oportunidades de empleo, formación continua y encuentros con tu promoción.",
  primaryCta: { label: "Ver bolsa de trabajo", href: "#bolsa" },
  secondaryCta: { label: "Actualiza tus datos", href: "#encuestas" },
  facts: [
    { label: "Horario", value: "Lunes a viernes, 8:00 a. m. – 9:00 p. m.", icon: "clock" },
    { label: "Correo", value: "seguimientoalgraduado@undc.edu.pe", icon: "mail" },
    { label: "WhatsApp", value: "983 756 469", icon: "phone" },
  ] satisfies { label: string; value: string; icon: IconName }[],
};

export const email = "seguimientoalgraduado@undc.edu.pe";

export const jobs = {
  eyebrow: "Bolsa de trabajo",
  title: "Encuentra tu próximo empleo",
  lead: "Usamos la bolsa de trabajo del Ministerio de Trabajo y Promoción del Empleo. Aquí tienes el acceso, las guías para usarla y las plazas CAS de la UNDC.",
  mtpe: {
    tag: "Empleos Perú · MTPE",
    title: "Bolsa de trabajo del Ministerio de Trabajo",
    text: "Busca ofertas laborales, crea tu perfil de candidato y postula en línea desde la plataforma oficial del Estado.",
    cta: {
      label: "Ir a la bolsa de trabajo",
      href: "https://mtpe-candidatos.empleosperu.gob.pe/search-jobs/description?jobId=03395ea96a1942b0830c857cb86e4b23",
    },
  },
  guidesTitle: "Guías y manuales",
  // Enlazar aquí el PDF o la página de cada guía.
  guides: [
    { name: "[Nombre de la guía o manual 1]", text: "[Descripción breve]", href: "#bolsa" },
    { name: "[Nombre de la guía o manual 2]", text: "[Descripción breve]", href: "#bolsa" },
    { name: "[Nombre de la guía o manual 3]", text: "[Descripción breve]", href: "#bolsa" },
  ],
  cas: {
    title: "Convocatorias CAS de la UNDC",
    text: "Plazas de trabajo en la propia universidad bajo el régimen de Contratación Administrativa de Servicios. Revisa las bases, el cronograma y los resultados.",
    cta: { label: "Ver convocatorias CAS", href: "https://web.undc.edu.pe/convocatorias/" },
  },
};

export const events = {
  eyebrow: "Eventos",
  title: "Reencuentros y eventos presenciales",
  lead: "Revive lo que hicimos con nuestros egresados.",
  featured: {
    tag: "Encuentro de egresados",
    date: "21–25 oct 2024",
    title: "II Encuentro de Egresados de Ingeniería de Sistemas",
    text: "Para egresados, graduados y titulados de las promociones 2018 a 2023, organizado con la Escuela Profesional de Ingeniería de Sistemas en el marco del VI Congreso Internacional de Ingeniería de Sistemas e Investigación Científica (CIISIC).",
    link: { label: "Ver crónica y fotos", href: "#eventos" } satisfies LinkData,
  },
  items: [
    { date: "[FECHA]", title: "Reencuentro de egresados [AÑO]", text: "[Descripción de lo que se hizo en el reencuentro].", href: "#eventos" },
    { date: "[FECHA]", title: "[Nombre del evento]", text: "[Descripción breve del evento].", href: "#eventos" },
    { date: "[FECHA]", title: "[Nombre del evento]", text: "[Descripción breve del evento].", href: "#eventos" },
  ],
};

export const workshops = {
  eyebrow: "Talleres y cursos",
  title: "Sigue aprendiendo",
  items: [
    {
      title: "Taller de Metodología de la Investigación",
      text: "Taller virtual y gratuito para egresados, del 3 al 7 de junio de 2025, de 6:00 a 8:30 p. m.",
    },
    { title: "[Nombre del taller o curso]", text: "[Descripción breve]" },
    { title: "[Nombre del taller o curso]", text: "[Descripción breve]" },
    { title: "[Nombre del taller o curso]", text: "[Descripción breve]" },
  ],
};

export const alumni = {
  eyebrow: "Egresados destacados",
  title: "Orgullo UNDC",
  lead: "Egresados que hoy dejan huella en su profesión.",
  items: [
    {
      name: "Kevin Joseph Ramos Chumpitaz",
      school: "Ingeniería de Sistemas",
      year: "2018",
      role: "Senior Developer en Grupo Cobra",
      text: "Desarrollador de software y emprendedor nato.",
      // objectPosition: qué parte de la foto se conserva al recortarla para la tarjeta.
      photo: { src: "/images/graduado/kevin-ramos-chumpitaz.jpg", width: 739, height: 739, objectPosition: "45% 30%" },
    },
    {
      name: "Daniel Alexander Rivas Acero",
      school: "Administración",
      year: "2019",
      role: "Jefe de Administración Tributaria y Rentas en la Municipalidad de San Luis",
      text: "Egresado con honores de la Escuela Profesional de Administración.",
      photo: { src: "/images/graduado/daniel-rivas-acero.jpg", width: 900, height: 740, objectPosition: "50% 40%" },
    },
  ],
};

export const partners = {
  eyebrow: "Empresas aliadas",
  title: "Socios estratégicos",
  lead: "Organizaciones con convenio o cercanía con la UNDC para incorporar a nuestros egresados.",
  // Logos en public/images/aliados (WebP, sin bordes blancos sobrantes).
  items: [
    { name: "Ferreycorp", logo: { src: "/images/aliados/ferreycorp-logo.webp", width: 408, height: 159 } },
    { name: "Agua Cañete", logo: { src: "/images/aliados/agua-canete.webp", width: 219, height: 118 } },
    {
      name: "Municipalidad Provincial de Cañete",
      logo: { src: "/images/aliados/municipalidad-provincial-canete-escudo.webp", width: 295, height: 334 },
    },
    {
      name: "Municipalidad Distrital de San Luis",
      logo: { src: "/images/aliados/municipalidad-san-luis.webp", width: 499, height: 600 },
    },
    {
      name: "Andean Fruits & Vegs",
      logo: { src: "/images/aliados/andean-fruits-and-vegs.webp", width: 134, height: 144 },
    },
  ],
  cta: {
    title: "¿Tu empresa busca talento UNDC?",
    text: "Escríbenos para publicar ofertas o firmar un convenio.",
    link: { label: "Escríbenos", href: `mailto:${email}` } satisfies LinkData,
  },
};

export const reports = {
  eyebrow: "Reportes",
  title: "Reportes de la unidad",
  // Enlazar aquí el PDF de cada reporte.
  items: [
    { name: "Reporte anual de egresados, bachilleres y titulados", meta: "PDF · [AÑO]", href: "#reportes" },
    { name: "[Nombre del reporte]", meta: "PDF · [AÑO]", href: "#reportes" },
    { name: "[Nombre del reporte]", meta: "PDF · [AÑO]", href: "#reportes" },
  ],
};

export const surveys = {
  eyebrow: "Encuestas",
  title: "Tu opinión nos ayuda",
  items: [
    {
      name: "Encuesta de actualización de datos de egresados",
      meta: "Para egresados y graduados · permanente",
      href: "https://forms.gle/Rt5EfDKF49QNsvgHA",
    },
    { name: "Encuesta para empleadores", meta: "Para empresas que contratan egresados UNDC", href: "#encuestas" },
    { name: "[Nombre de la encuesta]", meta: "[Dirigida a]", href: "#encuestas" },
  ],
};

export const schools = {
  eyebrow: "Contacto por escuelas",
  title: "Escribe a tu escuela",
  lead: "Cada escuela profesional tiene un responsable de seguimiento a sus egresados.",
  // Reemplazar responsable y correo; el botón «Escribir» abre un correo a esa dirección.
  items: [
    { name: "Administración", icon: "briefcase", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
    { name: "Contabilidad", icon: "file", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
    { name: "Agronomía", icon: "sun", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
    { name: "Administración de Turismo y Hotelería", icon: "globe", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
    { name: "Ingeniería de Sistemas", icon: "monitor", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
    { name: "Derecho", icon: "shield", contact: "[Responsable]", email: "[correo]@undc.edu.pe" },
  ] satisfies { name: string; icon: IconName; contact: string; email: string }[],
};
