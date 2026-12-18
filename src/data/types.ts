export type IconNode = {
  t: "path" | "circle" | "rect" | "line" | "polyline";
  a: Record<string, string>;
};

export type LinkData = { label: string; href: string };

export type ImageData = { src: string; width: number; height: number };

export type Theme = {
  /** Color de marca del servicio (puede ser un degradado). */
  brand: string;
  /** Color de texto con buen contraste sobre blanco. */
  accent: string;
  /** Fondo suave del servicio. */
  tint: string;
  /** Puntos decorativos: blancos ("w") o negros ("k"). */
  dots: "w" | "k";
  /** Color de texto sobre el color de marca. */
  ink: string;
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  theme: Theme;
  cardImage: ImageData;
  heroImage: ImageData;
  heroAlt: string;
  eyebrow: string;
  title: string;
  intro: string;
  primaryCta: LinkData;
  secondaryCta: LinkData | null;
  info: { label: string; value: string; icon: IconNode[] }[];
  subsections: { label: string; route: string }[];
  offer: {
    eyebrow: string;
    title: string;
    lead: string | null;
    items: { title: string; text: string; icon: IconNode[] }[];
  };
  band: { title: string; paragraphs: string[]; chips: string[]; ctas: LinkData[] };
  entries: {
    eyebrow: string;
    title: string;
    lead: string | null;
    items: {
      tag: string;
      date: string;
      title: string;
      text: string;
      /** Enlace opcional (p. ej. un formulario); si falta, «Leer más» apunta a #entradas. */
      href?: string;
      linkLabel?: string;
    }[];
  };
  documents: { title: string; items: { name: string; icon: IconNode[] }[] };
  help: {
    title: string;
    text: string;
    contact: string | null;
    contactIcon: IconNode[];
    cta: LinkData;
  };
  meals?: { title: string; items: { label: string; time: string }[] };
  /** Foto referencial que acompaña a los horarios de comida. */
  photo?: ImageData & { alt: string };
  disciplines?: { title: string; items: string[] };
};
