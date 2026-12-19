"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not([data-revealed])";

/**
 * Anima la entrada de los elementos marcados con `data-reveal` cuando aparecen en pantalla.
 * - `data-reveal`: el elemento entra solo.
 * - `data-reveal="stagger"`: sus hijos entran uno tras otro.
 *
 * Al entrar se les añade `data-revealed`; los estilos están en globals.css. Sin JavaScript
 * o con «reducir movimiento» activado, el contenido se ve siempre (la regla que lo oculta
 * solo aplica con `scripting: enabled` y `prefers-reduced-motion: no-preference`).
 *
 * Va una sola vez en el layout raíz. Un MutationObserver detecta el contenido que llega
 * después (navegación entre páginas, contenido en streaming).
 */
export function RevealObserver() {
  useEffect(() => {
    const reveal = (el: Element) => el.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      // El elemento debe asomar un poco por encima del borde inferior antes de animarse.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const observeWithin = (root: ParentNode) => root.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    observeWithin(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(SELECTOR)) io.observe(node);
          observeWithin(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
