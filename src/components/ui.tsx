import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "light" | "ghost-light";
  arrow?: boolean;
  children: ReactNode;
};

/** Botón con forma de píldora. Usa next/link para rutas internas. */
export function Button({ href, variant = "primary", arrow = false, children }: ButtonProps) {
  const className = `btn btn-${variant}`;
  const content = (
    <>
      {children}
      {arrow && <Icon name="arrowRight" />}
    </>
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...externalProps(href)}>
      {content}
    </a>
  );
}

/** Los enlaces a otros sitios (formularios, etc.) se abren en una pestaña nueva. */
function externalProps(href: string) {
  return /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function TextLink({ href, children, color }: { href: string; children: ReactNode; color?: string }) {
  const style = color ? { color } : undefined;
  const content = (
    <>
      {children}
      <Icon name="arrowRight" />
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className="text-link" style={style}>
      {content}
    </Link>
  ) : (
    <a href={href} className="text-link" style={style} {...externalProps(href)}>
      {content}
    </a>
  );
}

/**
 * Props para los bloques que se animan al entrar en pantalla (ver RevealObserver).
 * RevealObserver les añade `data-revealed` fuera de React, a veces antes de que React hidrate
 * ese bloque; `suppressHydrationWarning` evita el aviso de atributos distintos. React deja el
 * atributo tal cual, que es justo lo que queremos.
 * - `reveal`: el bloque entra solo.
 * - `revealStagger`: sus hijos entran uno tras otro.
 */
export const reveal = { "data-reveal": "", suppressHydrationWarning: true } as const;
export const revealStagger = { "data-reveal": "stagger", suppressHydrationWarning: true } as const;

export function SectionHead({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string | null;
  action?: ReactNode;
}) {
  return (
    <div className="section-head" {...reveal}>
      <div className="section-head-text">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function ServiceBadge({ name, color, outline = true }: { name: string; color: string; outline?: boolean }) {
  return (
    <span className={outline ? "badge badge-outline" : "badge"}>
      <span className="dot" style={{ background: color }} aria-hidden="true" />
      {name}
    </span>
  );
}

export function StatusBadge({ open }: { open: boolean }) {
  return <span className={`badge ${open ? "badge-open" : "badge-closed"}`}>{open ? "Inscripción abierta" : "Cerrada"}</span>;
}

export function Dots({
  tone,
  style,
  className,
}: {
  tone: "w" | "k";
  style: React.CSSProperties;
  className?: string;
}) {
  return (
    <div className={`dots dots-${tone}${className ? ` ${className}` : ""}`} aria-hidden="true" style={style} />
  );
}
