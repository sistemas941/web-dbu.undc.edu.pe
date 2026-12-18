import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "@/data/types";
import type { NavKey } from "@/data/site";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

type Props = {
  current: NavKey;
  theme?: Theme;
  children: ReactNode;
};

/** Aplica el tema de color de la página y la envuelve con cabecera y pie. */
export function PageShell({ current, theme, children }: Props) {
  const style = theme
    ? ({
        "--brand": theme.brand,
        "--accent": theme.accent,
        "--tint": theme.tint,
        "--on-brand": theme.ink,
      } as CSSProperties)
    : undefined;

  return (
    <div style={style}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <SiteHeader current={current} />
      <main id="contenido">{children}</main>
      <SiteFooter />
    </div>
  );
}
