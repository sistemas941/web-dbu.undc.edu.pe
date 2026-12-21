"use client";

// Portada y fotos de un evento, dentro de su ventana de detalle. Al tocar cualquiera se abre
// un visor a pantalla completa (<dialog>) que se recorre con las flechas, el teclado o
// deslizando el dedo.
import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import type { GradEvent } from "@/data/graduado";

export function EventGallery({ event }: { event: GradEvent }) {
  const { cover, photos, title } = event;
  const all = [cover, ...photos];
  const alts = [
    cover.kind === "flyer" ? `Flyer: ${title}` : `Foto principal: ${title}`,
    ...photos.map((_, i) => `Foto ${i + 1} de ${photos.length}: ${title}`),
  ];

  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = (step: number) =>
    setIndex((i) => (i + step + all.length) % all.length);

  // Columnas de miniaturas para que las filas queden lo más completas posible.
  const n = photos.length;
  const cols = n <= 5 ? Math.max(n, 3) : n === 6 || n === 9 ? 3 : 4;

  return (
    <div className="gr-ev-media">
      <button
        type="button"
        className={`gr-ev-cover${cover.kind === "flyer" ? " is-flyer" : ""}`}
        onClick={() => open(0)}
        aria-label={`Ampliar ${cover.kind === "flyer" ? "el flyer" : "la foto principal"}`}
      >
        <Image
          src={cover.src}
          alt={alts[0]}
          width={cover.width}
          height={cover.height}
          sizes="(max-width: 1040px) 100vw, 560px"
        />
      </button>

      {photos.length > 0 && (
        <ul
          className="gr-ev-thumbs"
          style={{ "--cols": cols } as React.CSSProperties}
          aria-label={`Fotos del evento (${photos.length})`}
        >
          {photos.map((p, i) => (
            <li key={p.src} style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                onClick={() => open(i + 1)}
                aria-label={`Ver foto ${i + 1} de ${photos.length}`}
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 25vw, 140px"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        className="gr-lightbox"
        aria-label={title}
        onClick={(e) => {
          // Un clic fuera de la foto y de los botones cierra el visor.
          if (
            e.target === e.currentTarget ||
            (e.target as HTMLElement).classList.contains("gr-lb-stage")
          ) {
            dialog.current?.close();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="gr-lb-stage">
          <Image
            key={all[index].src}
            src={all[index].src}
            alt={alts[index]}
            fill
            sizes="100vw"
          />
        </div>
        <p className="gr-lb-count" aria-live="polite">
          {index + 1} / {all.length}
        </p>
        <button
          type="button"
          className="gr-lb-btn gr-lb-close"
          onClick={() => dialog.current?.close()}
          aria-label="Cerrar"
        >
          <Icon name="close" size={22} />
        </button>
        {all.length > 1 && (
          <>
            <button
              type="button"
              className="gr-lb-btn gr-lb-prev"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
            >
              <Icon name="chevronRight" size={26} />
            </button>
            <button
              type="button"
              className="gr-lb-btn gr-lb-next"
              onClick={() => go(1)}
              aria-label="Foto siguiente"
            >
              <Icon name="chevronRight" size={26} />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
