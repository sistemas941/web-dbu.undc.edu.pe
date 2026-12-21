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
  /** false: la sección no tiene bloque en la página principal, solo su subpágina. */
  onMain?: boolean;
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
    text: "Talleres y cursos gratuitos para egresados, con fechas, horarios, duración y certificación.",
    slug: "talleres-y-cursos",
  },
  {
    id: "bolsa",
    label: "Bolsa de trabajo",
    icon: "briefcase",
    text: "Ofertas de la bolsa del Ministerio de Trabajo, video tutoriales, servicios del MTPE y convocatorias CAS de la UNDC.",
    slug: "bolsa-de-trabajo",
  },
  // Sección «Reportes» oculta por ahora. Para mostrarla de nuevo, descomenta este bloque.
  // {
  //   id: "reportes",
  //   label: "Reportes",
  //   icon: "file",
  //   text: "Reportes de egresados, bachilleres y titulados de la universidad.",
  //   slug: "reportes",
  //   onMain: false,
  // },
  // Sección «Contacto por escuelas» oculta por ahora. Para mostrarla de nuevo, descomenta este bloque
  // y vuelve a poner <SchoolsHook /> en la página principal.
  // {
  //   id: "escuelas",
  //   label: "Contacto por escuelas",
  //   icon: "mail",
  //   text: "Escribe al responsable de seguimiento de tu escuela profesional.",
  //   slug: "contacto-por-escuelas",
  // },
  {
    id: "encuestas",
    label: "Encuestas",
    icon: "check",
    text: "Todas las encuestas de la oficina: egresados, empleadores y más.",
    slug: "encuestas",
    onMain: false,
  },
];

export const getSection = (slug: string) =>
  sections.find((sec) => sec.slug === slug);

/** Enlace a la subpágina de una sección, a partir de su ancla (p. ej. "eventos"). */
export function sectionHref(id: string) {
  const sec = sections.find((x) => x.id === id);
  if (!sec) throw new Error(`Sección desconocida: ${id}`);
  return `${basePath}/${sec.slug}`;
}

/** Ancla de la tarjeta de una escuela en /contacto-por-escuelas (p. ej. "escuela-ingenieria-de-sistemas"). */
export function schoolId(name: string) {
  return (
    "escuela-" +
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}

export const hero = {
  eyebrow: "Unidad de la DBU",
  title: "Te acompañamos después de la universidad",
  intro:
    "Somos la unidad de la Dirección de Bienestar Universitario que mantiene el vínculo con los egresados y graduados de la UNDC: te conectamos con oportunidades de empleo, formación continua y encuentros con tu promoción.",
  primaryCta: { label: "Ver bolsa de trabajo", href: "#bolsa" },
  // Formulario de actualización de datos (el mismo de la encuesta en /encuestas).
  secondaryCta: {
    label: "Actualiza tus datos",
    href: "https://forms.gle/Rt5EfDKF49QNsvgHA",
  },
  facts: [
    {
      label: "Horario",
      value: "Lunes a viernes, 8:00 a. m. – 9:00 p. m.",
      icon: "clock",
    },
    {
      label: "Correo",
      value: "seguimientoalgraduado@undc.edu.pe",
      icon: "mail",
    },
    { label: "WhatsApp", value: "983 756 469", icon: "phone" },
  ] satisfies { label: string; value: string; icon: IconName }[],
};

export const email = "seguimientoalgraduado@undc.edu.pe";

export const jobs = {
  eyebrow: "Bolsa de trabajo",
  title: "Encuentra tu próximo empleo",
  lead: "Usamos la bolsa de trabajo del Ministerio de Trabajo y Promoción del Empleo. Aquí tienes el acceso, video tutoriales para usarla, los servicios del MTPE y las plazas CAS de la UNDC.",
  /** Adelanto en la página principal; el detalle está en la subpágina. */
  hook: {
    lead: "Ofertas laborales del Estado, video tutoriales para postular paso a paso y plazas de trabajo en la propia UNDC.",
    cta: "Ver bolsa de trabajo",
    items: [
      {
        icon: "briefcase",
        title: "Ofertas de Empleos Perú",
        text: "La bolsa oficial del Ministerio de Trabajo.",
      },
      {
        icon: "book",
        title: "Video tutoriales y herramientas",
        text: "Crea tu perfil, postula y usa los servicios del MTPE.",
      },
      {
        icon: "megaphone",
        title: "Convocatorias CAS",
        text: "Plazas de trabajo en la UNDC.",
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },
  mtpe: {
    tag: "Empleos Perú MTPE",
    title: "Bolsa de trabajo del Ministerio de Trabajo",
    text: "Busca ofertas laborales, crea tu perfil de candidato y postula en línea desde la plataforma oficial del Estado.",
    cta: {
      label: "Ir a la bolsa de trabajo",
      href: "https://mtpe-candidatos.empleosperu.gob.pe/search-jobs",
    },
  },
  guidesTitle: "Video tutoriales",
  /** Videos oficiales de Empleos Perú (MTPE), en su canal de YouTube. */
  guides: [
    {
      name: "Crea tu cuenta en la Bolsa de Trabajo",
      text: "Regístrate como candidato paso a paso.",
      href: "https://www.youtube.com/watch?v=lLYdsPB_4nM",
      image: "/images/graduado/bolsa/lLYdsPB_4nM.jpg",
    },
    {
      name: "Cómo subir tu CV en la Bolsa de Trabajo",
      text: "Carga tu hoja de vida y completa tu perfil.",
      href: "https://www.youtube.com/watch?v=JzGNpG_3Z1Q",
      image: "/images/graduado/bolsa/JzGNpG_3Z1Q.jpg",
    },
    {
      name: "Cómo postular a un empleo",
      text: "Busca ofertas y postula en línea.",
      href: "https://www.youtube.com/watch?v=kxd-kSwi1SE",
      image: "/images/graduado/bolsa/kxd-kSwi1SE.jpg",
    },
    {
      name: "Tutorial de Empleos Perú",
      text: "Recorrido por los servicios de la plataforma.",
      href: "https://www.youtube.com/watch?v=yfgywhf6t5w",
      image: "/images/graduado/bolsa/yfgywhf6t5w.jpg",
    },
  ],
  toolsTitle: "Servicios y herramientas del MTPE",
  tools: [
    {
      name: "Certificado Único Laboral (CUL)",
      text: "Tu certificado de antecedentes y trayectoria laboral.",
      href: "https://www.empleosperu.gob.pe/CertificadoUnicoLaboral/",
    },
    {
      name: "Capacita-T",
      text: "Capacitación laboral gratuita y con alta demanda.",
      href: "https://mtpe.trabajo.gob.pe/capacitacionlaboral/",
      image: "/images/graduado/bolsa/capacita-t.jpg",
    },
    {
      name: "Mi Carrera",
      text: "Carreras más pagadas y demandadas, y financiamiento educativo.",
      href: "https://micarrera.trabajo.gob.pe/",
      image: "/images/graduado/bolsa/mi-carrera.jpg",
    },
    {
      name: "Jóvenes Productivos",
      text: "Cursos virtuales y oportunidades de trabajo.",
      href: "https://aulavirtual.jovenesproductivos.gob.pe/",
      image: "/images/graduado/bolsa/jovenes-productivos.jpg",
    },
    {
      name: "Recomienda.pe",
      text: "Autoempleo: ofrece tus bienes y servicios a clientes.",
      href: "https://recomienda.trabajo.gob.pe/",
      image: "/images/graduado/bolsa/recomienda.jpg",
    },
    {
      name: "Talento Perú",
      text: "Vacantes disponibles en el Estado (SERVIR).",
      href: "https://app.servir.gob.pe/DifusionOfertasExterno/faces/consultas/ofertas_laborales.xhtml",
    },
    {
      name: "Citas en línea (Extranet)",
      text: "Programa tu cita para los servicios laborales del MTPE.",
      href: "https://extranet.trabajo.gob.pe/extranet/web/citas",
    },
  ],
  mtpeImage: "/images/graduado/bolsa/portada.jpg",
  mtpeEvents: {
    image: "/images/graduado/bolsa/eventos.jpg",
    title: "Ferias y eventos de empleo",
    text: "Consulta por región las ferias, maratones de empleo y talleres de asesoría para la búsqueda de empleo, con lugar, fecha y horario.",
    cta: {
      label: "Ver eventos Empleos Perú",
      href: "https://eventosempleosperu.trabajo.gob.pe/",
    },
  },
  cas: {
    title: "Convocatorias CAS de la UNDC",
    text: "Plazas de trabajo en la propia universidad bajo el régimen de Contratación Administrativa de Servicios. Revisa las bases, el cronograma y los resultados.",
    cta: {
      label: "Ver convocatorias CAS",
      href: "https://web.undc.edu.pe/convocatorias/",
    },
  },
};

type Photo = { src: string; width: number; height: number };

export type GradEvent = {
  /** Ancla del evento en /seguimiento-al-graduado/eventos (#reencuentro-…). También nombra su carpeta de fotos. */
  id: string;
  /** "AAAA-MM-DD", o "AAAA-MM" si solo se conoce el mes. Los eventos se ordenan por esta fecha. */
  date: string;
  tag: string;
  title: string;
  /** Un párrafo por elemento. */
  text: string[];
  /** Resumen para el adelanto de la página principal. Si falta, se usa el primer párrafo. */
  summary?: string;
  /** Imagen principal: el flyer del evento o la foto que elija la unidad. */
  cover: Photo & { kind: "flyer" | "foto" };
  /** Fotos del evento (sin repetir la portada). Puede quedar vacío: no todos los eventos tienen fotos. */
  photos: Photo[];
};

const eventDir = (id: string) => `/images/graduado/eventos/${id}`;

/** Fotos numeradas 01.jpg, 02.jpg… de la carpeta del evento, con su ancho y alto en píxeles. */
function numbered(id: string, sizes: [number, number][]): Photo[] {
  return sizes.map(([width, height], i) => ({
    src: `${eventDir(id)}/${String(i + 1).padStart(2, "0")}.jpg`,
    width,
    height,
  }));
}

const eventList: GradEvent[] = [
  {
    id: "reencuentro-sistemas-2026",
    date: "2026-10",
    tag: "Reencuentro de egresados",
    title:
      "Reencuentro de Egresados de la Escuela Profesional de Ingeniería de Sistemas 2026",
    text: [
      "Nuestra casa superior de estudios llevó a cabo con éxito el «Reencuentro de Egresados de la Escuela Profesional de Ingeniería de Sistemas UNDC 2026».",
      "Este espacio de integración permitió fortalecer los vínculos entre nuestros egresados y su alma máter, promoviendo el intercambio de experiencias y el sentido de pertenencia a nuestra comunidad universitaria.",
      "El encuentro contó con la presencia del rector, Ph.D. Dulio Oseda Gago; el decano de la Facultad de Ingeniería, Dr. Carlos Alcides Almidón Ortiz; la directora (e) de la Escuela Profesional de Ingeniería, Dra. Miriam Angona Astucurí; la directora de Bienestar Universitario (DBU), Lic. Karina Farfán Rosas; y el responsable de la Unidad de Seguimiento de Egresados, Lic. Miguel Vargas Tasayco.",
      "La actividad se realizó en el marco del VIII Congreso Internacional de Ingeniería de Sistemas e Investigación Científica y del IV Conversatorio de Investigación, reafirmando los lazos con nuestros egresados y reconociendo su valioso aporte al desarrollo profesional, tecnológico y social de la región y del país.",
      "¡Gracias a todos nuestros egresados por ser parte de esta gran familia sistémica!",
    ],
    summary:
      "Egresados de Ingeniería de Sistemas volvieron a su alma máter en un encuentro de integración, en el marco del VIII Congreso Internacional de Ingeniería de Sistemas e Investigación Científica.",
    cover: {
      kind: "foto",
      src: `${eventDir("reencuentro-sistemas-2026")}/portada.jpg`,
      width: 1600,
      height: 1024,
    },
    photos: numbered("reencuentro-sistemas-2026", [
      [1600, 890],
      [1600, 906],
      [1149, 1600],
      [1600, 918],
      [1600, 1023],
      [1600, 1066],
      [1600, 1066],
      [1600, 1066],
      [1600, 1066],
      [1600, 1066],
      [1600, 1147],
      [1600, 1033],
    ]),
  },
  {
    id: "reencuentro-agronomia-2026",
    date: "2026-06-20",
    tag: "Reencuentro de egresados",
    title: "Reencuentro de Egresados de la Facultad de Ciencias Agrarias 2026",
    text: [
      "Bajo el lema «Generando historia», la Facultad de Ciencias Agrarias reunió a sus egresados de Agronomía en un reencuentro con su alma máter.",
      "Durante la jornada, egresados de distintas promociones compartieron su experiencia profesional con los asistentes y recibieron un certificado y un obsequio de la Unidad de Seguimiento al Graduado.",
    ],
    cover: {
      kind: "foto",
      src: `${eventDir("reencuentro-agronomia-2026")}/portada.jpg`,
      width: 1024,
      height: 768,
    },
    photos: numbered("reencuentro-agronomia-2026", [
      [768, 1024],
      [1024, 768],
      [768, 1024],
      [768, 1024],
      [1024, 768],
      [768, 1024],
      [768, 1024],
      [768, 1024],
      [768, 1024],
      [1024, 768],
      [1024, 768],
      [768, 1024],
      [1024, 768],
    ]),
  },
  {
    id: "encuentro-administracion-2026",
    date: "2026-02",
    tag: "Encuentro de egresados",
    title:
      "VI Encuentro de Egresados y Graduados de la Escuela Profesional de Administración",
    text: [
      "Por el Día del Administrador, la Escuela Profesional de Administración reunió a sus egresados y graduados en su sexto encuentro, con un ciclo de conferencias y un espacio de confraternidad.",
    ],
    cover: {
      kind: "flyer",
      src: `${eventDir("encuentro-administracion-2026")}/portada.jpg`,
      width: 1600,
      height: 1479,
    },
    photos: numbered("encuentro-administracion-2026", [
      [738, 435],
      [738, 496],
      [738, 487],
      [738, 524],
      [736, 498],
    ]),
  },
];

const months = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** «20 de junio de 2026», o «Octubre de 2026» si la fecha solo tiene mes. */
export function formatEventDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const month = months[m - 1];
  return d
    ? `${d} de ${month} de ${y}`
    : `${month[0].toUpperCase()}${month.slice(1)} de ${y}`;
}

export const events = {
  eyebrow: "Eventos",
  title: "Reencuentros y eventos presenciales",
  lead: "Revive lo que hicimos con nuestros egresados.",
  hook: { cta: "Ver todos los eventos", cardCta: "Ver crónica y fotos" },
  /** Del más reciente al más antiguo. */
  items: [...eventList].sort((a, b) => b.date.localeCompare(a.date)),
};

export type Workshop = {
  /** Nombre de la carpeta/archivo del flyer. */
  id: string;
  /** Fecha de inicio "AAAA-MM-DD"; los talleres se ordenan por ella. */
  date: string;
  /** Fechas y horario tal como figuran en el flyer. */
  dates: string;
  hours: string;
  tag: string;
  title: string;
  /** Un párrafo por elemento. */
  text: string[];
  flyer: { src: string; width: number; height: number };
};

const flyer = (id: string, width: number, height: number) => ({
  src: `/images/graduado/talleres/${id}.jpg`,
  width,
  height,
});

const workshopList: Workshop[] = [
  {
    id: "herramientas-contables-2026",
    date: "2026-06-02",
    dates: "Del 2 al 17 de junio de 2026",
    hours: "6:00 p. m. a 9:00 p. m.",
    tag: "Taller virtual gratuito",
    title:
      "Herramientas Contables y Financieras para la Toma de Decisiones en Entornos Empresariales Modernos",
    text: [
      "Taller virtual y gratuito dirigido a los egresados de la carrera profesional de Contabilidad de la Universidad Nacional de Cañete. Aborda las herramientas contables y financieras que sirven para tomar decisiones en el entorno empresarial actual.",
      "Se dicta del 2 al 17 de junio de 2026, de 6:00 p. m. a 9:00 p. m., con una duración de 50 horas pedagógicas entre sesiones sincrónicas y asincrónicas. Al finalizar se entrega un certificado de finalización válido por 50 horas.",
      "Lo organizan la Unidad de Seguimiento al Graduado de la Dirección de Bienestar Universitario (DBU) y el Comité de Seguimiento al Egresado de la E. P. de Contabilidad. La inscripción se hace con el código QR del flyer.",
    ],
    flyer: flyer("herramientas-contables-2026", 829, 1200),
  },
  {
    id: "metodologia-investigacion-2026",
    date: "2026-05-28",
    dates: "Del 28 de mayo al 2 de junio de 2026",
    hours: "desde las 6:30 p. m.",
    tag: "Taller virtual",
    title: "Metodología de la Investigación para egresados UNDC",
    text: [
      "Taller virtual de Metodología de la Investigación pensado para los egresados de la UNDC, con el que pueden reforzar las bases para formular y desarrollar un trabajo de investigación.",
      "Se desarrolla del 28 de mayo al 2 de junio de 2026, a partir de las 6:30 p. m., con una duración de 30 horas pedagógicas entre sesiones sincrónicas y asincrónicas. Quienes lo completan reciben un certificado de finalización válido por 30 horas.",
      "Lo organiza la Unidad de Seguimiento al Graduado junto con la Dirección de Bienestar Universitario (DBU). Para inscribirte, escanea el código QR del flyer.",
    ],
    flyer: flyer("metodologia-investigacion-2026", 857, 1200),
  },
  {
    id: "sistemas-administrativos-2026",
    date: "2026-05-20",
    dates: "Del 20 al 27 de mayo de 2026",
    hours: "desde las 6:30 p. m.",
    tag: "Taller virtual",
    title: "Sistemas Administrativos y su rol en la Administración Pública",
    text: [
      "Taller virtual gratuito para egresados de las distintas carreras de la Universidad Nacional de Cañete. Explica qué son los sistemas administrativos y qué papel cumplen en el funcionamiento de la administración pública.",
      "Se realiza del 20 al 27 de mayo de 2026, a partir de las 6:30 p. m., con una duración de 50 horas pedagógicas entre sesiones sincrónicas y asincrónicas. Al terminar se entrega un certificado de finalización válido por 50 horas.",
      "Lo organizan la Unidad de Seguimiento al Graduado y la Dirección de Bienestar Universitario (DBU) de la UNDC. La inscripción se hace con el código QR del flyer.",
    ],
    flyer: flyer("sistemas-administrativos-2026", 845, 1200),
  },
  {
    id: "marco-tributario-laboral-2025",
    date: "2025-11-24",
    dates: "Del 24 de noviembre al 10 de diciembre de 2025",
    hours: "7:00 p. m. a 10:00 p. m.",
    tag: "Taller",
    title:
      "Marco Tributario y Laboral Peruano: Aplicación Normativa y Procesos de Fiscalización Tributaria",
    text: [
      "Taller para estudiantes, egresados, graduados y titulados de la Escuela Profesional de Contabilidad de la Universidad Nacional de Cañete. Revisa el marco tributario y laboral peruano, cómo se aplica la normativa y cómo funcionan los procesos de fiscalización tributaria.",
      "Se dicta del 24 de noviembre al 10 de diciembre de 2025, de 7:00 p. m. a 10:00 p. m., por la plataforma Google Meet de la UNDC. Incluye certificado.",
      "Lo organizan el Comité de Seguimiento al Egresado de la Escuela Profesional de Contabilidad y la Unidad de Seguimiento al Graduado de la UNDC. La inscripción se hace con el código QR del flyer.",
    ],
    flyer: flyer("marco-tributario-laboral-2025", 849, 1200),
  },
  {
    id: "metodologia-investigacion-2025",
    date: "2025-06-02",
    dates: "Del 2 al 6 de junio",
    hours: "6:00 p. m. a 8:30 p. m.",
    tag: "Taller",
    title: "Taller de Metodología de Investigación para egresados UNDC",
    text: [
      "Taller de Metodología de Investigación dirigido a los egresados de la Universidad Nacional de Cañete, organizado por la Unidad de Seguimiento al Graduado.",
      "Se dicta del 2 al 6 de junio, de 6:00 p. m. a 8:30 p. m., de forma virtual por Google Meet y con inscripción previa mediante el código QR del flyer.",
      "Cuenta con el respaldo de la Dirección de Bienestar Universitario de la UNDC.",
    ],
    flyer: flyer("metodologia-investigacion-2025", 843, 1200),
  },
];

export const workshops = {
  eyebrow: "Talleres y cursos",
  title: "Sigue aprendiendo",
  hook: {
    lead: "Talleres y cursos gratuitos para seguir creciendo después de egresar.",
    cta: "Ver todos los talleres",
    tile: "Descubre todos los talleres y cursos disponibles",
  },
  /** Del más reciente al más antiguo. */
  items: [...workshopList].sort((a, b) => b.date.localeCompare(a.date)),
};

export const alumni = {
  eyebrow: "Egresados destacados",
  title: "Orgullo UNDC",
  lead: "Egresados que hoy dejan huella en su profesión.",
  items: [
    {
      name: "Jeriot Isai Magallanes",
      school: "Ingeniería de Sistemas",
      year: "2022",
      role: "Especialista integrador de sistemas en UNISCJSA",
      text: "Especialista en redes y comunicaciones.",
      // objectPosition: qué parte de la foto se conserva al recortarla para la tarjeta.
      photo: {
        src: "/images/graduado/jeriot-magallanes.jpg",
        width: 800,
        height: 800,
        objectPosition: "50% 45%",
      },
    },
    {
      name: "Daniel Alexander Rivas Acero",
      school: "Administración",
      year: "2019",
      role: "Jefe de Administración Tributaria y Rentas en la Municipalidad de San Luis",
      text: "Egresado con honores de la Escuela Profesional de Administración.",
      photo: {
        src: "/images/graduado/daniel-rivas-acero.jpg",
        width: 900,
        height: 740,
        objectPosition: "50% 40%",
      },
    },
  ],
};

export const partners = {
  eyebrow: "Empresas aliadas",
  title: "Socios estratégicos",
  lead: "Organizaciones con convenio o cercanía con la UNDC para incorporar a nuestros egresados.",
  // Logos en public/images/aliados (WebP, sin bordes blancos sobrantes).
  items: [
    {
      name: "Ferreycorp",
      logo: {
        src: "/images/aliados/ferreycorp-logo.webp",
        width: 408,
        height: 159,
      },
    },
    {
      name: "Agua Cañete",
      logo: {
        src: "/images/aliados/agua-canete.webp",
        width: 219,
        height: 118,
      },
    },
    {
      name: "Municipalidad Provincial de Cañete",
      logo: {
        src: "/images/aliados/municipalidad-provincial-canete-escudo.webp",
        width: 295,
        height: 334,
      },
    },
    {
      name: "Municipalidad Distrital de San Luis",
      logo: {
        src: "/images/aliados/municipalidad-san-luis.webp",
        width: 499,
        height: 600,
      },
    },
    {
      name: "Andean Fruits & Vegs",
      logo: {
        src: "/images/aliados/andean-fruits-and-vegs.webp",
        width: 134,
        height: 144,
      },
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
    {
      name: "Reporte anual de egresados, bachilleres y titulados",
      meta: "PDF [AÑO]",
      href: "#reportes",
    },
    { name: "[Nombre del reporte]", meta: "PDF [AÑO]", href: "#reportes" },
    { name: "[Nombre del reporte]", meta: "PDF [AÑO]", href: "#reportes" },
  ],
};

export const surveys = {
  eyebrow: "Encuestas",
  title: "Tu opinión nos ayuda",
  items: [
    {
      name: "Encuesta de actualización de datos de egresados",
      meta: "Para egresados y graduados\nPermanente",
      href: "https://forms.gle/Rt5EfDKF49QNsvgHA",
    },
    {
      name: "Encuesta para empleadores",
      meta: "Para empresas que contratan egresados UNDC",
      href: "https://forms.gle/3X9wREJ3g8d2aa2s8",
    },
  ],
};

export const schools = {
  eyebrow: "Contacto por escuelas",
  title: "Escribe a tu escuela",
  lead: "Cada escuela profesional tiene un responsable de seguimiento a sus egresados.",
  hook: {
    lead: "Cada escuela profesional tiene un responsable de seguimiento a sus egresados. Elige la tuya y encuentra su contacto.",
    cta: "Ver contactos por escuela",
  },
  // Reemplazar responsable y correo; el botón «Escribir» abre un correo a esa dirección.
  items: [
    {
      name: "Administración",
      icon: "briefcase",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
    {
      name: "Contabilidad",
      icon: "file",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
    {
      name: "Agronomía",
      icon: "sun",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
    {
      name: "Administración de Turismo y Hotelería",
      icon: "globe",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
    {
      name: "Ingeniería de Sistemas",
      icon: "monitor",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
    {
      name: "Derecho",
      icon: "shield",
      contact: "[Responsable]",
      email: "[correo]@undc.edu.pe",
    },
  ] satisfies {
    name: string;
    icon: IconName;
    contact: string;
    email: string;
  }[],
};
