import type { IconNode } from "@/data/types";

/** Iconos de trazo reutilizados en todo el sitio (viewBox 24×24). */
export const icons = {
  arrowRight: [{ t: "path", a: { d: "M5 12h14M13 6l6 6-6 6" } }],
  chevronDown: [{ t: "path", a: { d: "m6 9 6 6 6-6" } }],
  chevronRight: [{ t: "path", a: { d: "m9 6 6 6-6 6" } }],
  external: [{ t: "path", a: { d: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" } }],
  mail: [
    { t: "rect", a: { x: "3", y: "5", width: "18", height: "14", rx: "2" } },
    { t: "path", a: { d: "m3 7 9 6 9-6" } },
  ],
  phone: [{ t: "path", a: { d: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" } }],
  clock: [
    { t: "circle", a: { cx: "12", cy: "12", r: "9" } },
    { t: "path", a: { d: "M12 7v5l3 2" } },
  ],
  pin: [
    { t: "path", a: { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" } },
    { t: "circle", a: { cx: "12", cy: "10", r: "2.5" } },
  ],
  globe: [
    { t: "circle", a: { cx: "12", cy: "12", r: "9" } },
    { t: "path", a: { d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" } },
  ],
  calendar: [
    { t: "rect", a: { x: "3", y: "5", width: "18", height: "16", rx: "2" } },
    { t: "path", a: { d: "M16 3v4M8 3v4M3 10h18" } },
  ],
  menu: [{ t: "path", a: { d: "M4 7h16M4 12h16M4 17h16" } }],
  close: [{ t: "path", a: { d: "M6 6l12 12M18 6 6 18" } }],
  heart: [{ t: "path", a: { d: "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z" } }],
  shield: [
    { t: "path", a: { d: "M12 3 5 6v6c0 4.4 3 7.5 7 9 4-1.5 7-4.6 7-9V6z" } },
    { t: "path", a: { d: "M12 9v6M9 12h6" } },
  ],
  people: [
    { t: "circle", a: { cx: "9", cy: "8", r: "3.5" } },
    { t: "path", a: { d: "M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6" } },
  ],
  trophy: [{ t: "path", a: { d: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" } }],
  music: [
    { t: "path", a: { d: "M9 18V5l11-2v13" } },
    { t: "circle", a: { cx: "6", cy: "18", r: "3" } },
    { t: "circle", a: { cx: "17", cy: "16", r: "3" } },
  ],
  utensils: [{ t: "path", a: { d: "M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 0-3 2.5-3 6s1 4 3 4v8" } }],
  download: [{ t: "path", a: { d: "M12 4v11M7 10l5 5 5-5M5 20h14" } }],
  briefcase: [
    { t: "rect", a: { x: "3", y: "7", width: "18", height: "13", rx: "2" } },
    { t: "path", a: { d: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" } },
  ],
  book: [
    { t: "path", a: { d: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" } },
    { t: "path", a: { d: "M4 19V5M8 7h7" } },
  ],
  file: [
    { t: "path", a: { d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" } },
    { t: "path", a: { d: "M14 3v5h5M9 13h6M9 17h6" } },
  ],
  check: [{ t: "path", a: { d: "M20 6 9 17l-5-5" } }],
  megaphone: [
    { t: "path", a: { d: "M3 10v4h4l6 4V6L7 10z" } },
    { t: "path", a: { d: "M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" } },
  ],
  monitor: [
    { t: "rect", a: { x: "3", y: "4", width: "18", height: "12", rx: "2" } },
    { t: "path", a: { d: "M8 20h8M12 16v4" } },
  ],
  sun: [{ t: "path", a: { d: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" } }],
} satisfies Record<string, IconNode[]>;

export type IconName = keyof typeof icons;

type Props = {
  name?: IconName;
  nodes?: IconNode[];
  size?: number;
  color?: string;
  className?: string;
};

export function Icon({ name, nodes, size = 18, color = "currentColor", className }: Props) {
  const parts = nodes ?? (name ? icons[name] : []);
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ? `icon ${className}` : "icon"}
    >
      {parts.map((n, i) => {
        const Tag = n.t;
        return <Tag key={i} {...n.a} />;
      })}
    </svg>
  );
}
