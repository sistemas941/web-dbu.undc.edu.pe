"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Menú horizontal que, si se desliza (celular), centra el enlace activo (`aria-current="page"`)
 * al cargar, para que la sección actual siempre se vea. Solo mueve el menú, nunca la página.
 */
export function ActiveNav({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
    const navBox = nav.getBoundingClientRect();
    const box = active.getBoundingClientRect();
    nav.scrollLeft += box.left - navBox.left - (navBox.width - box.width) / 2;
  }); // Sin dependencias: se recoloca también al navegar entre secciones.

  return (
    <nav ref={ref} className={className} aria-label={label}>
      {children}
    </nav>
  );
}
