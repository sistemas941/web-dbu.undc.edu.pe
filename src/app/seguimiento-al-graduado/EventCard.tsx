"use client";

// Tarjeta de un evento (imagen principal, título y resumen) que abre una ventana con su detalle:
// el texto completo y todas las fotos. La ventana también se abre con el enlace
// /seguimiento-al-graduado/eventos#<id-del-evento>, que usa el adelanto de la página principal.
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import type { GradEvent } from "@/data/graduado";
import { EventGallery } from "./EventGallery";

export function EventCard({
  event,
  dateLabel,
  eager = false,
}: {
  event: GradEvent;
  dateLabel: string;
  /** true en la primera tarjeta: su imagen es lo primero que se ve y se carga sin esperar. */
  eager?: boolean;
}) {
  const { id, cover, title, tag, date, text, summary } = event;
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${id}-titulo`;

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
    // El enlace de la página lleva directo a este evento.
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    const fromHash = () => {
      if (location.hash === `#${id}`) open();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const meta = (
    <div className="badge-row gr-meta-row">
      <span className="badge badge-tint">{tag}</span>
      <span className="entry-date">
        <Icon name="calendar" size={16} color="#535768" />
        <time dateTime={date}>{dateLabel}</time>
      </span>
    </div>
  );

  // El contenedor recibe la animación de entrada de la cuadrícula, no la ventana.
  return (
    <div className="gr-ev-item">
      <button
        type="button"
        id={id}
        className="card lift gr-ev-card"
        onClick={open}
        aria-haspopup="dialog"
      >
        <span
          className={`gr-ev-card-img${cover.kind === "flyer" ? " is-flyer" : ""}`}
        >
          <Image
            src={cover.src}
            alt=""
            fill
            loading={eager ? "eager" : undefined}
            sizes="(max-width: 640px) calc(100vw - 56px), (max-width: 1040px) 50vw, 400px"
          />
        </span>
        <span className="gr-ev-card-body">
          <span className="entry-date">
            <Icon name="calendar" size={16} color="#535768" />
            <time dateTime={date}>{dateLabel}</time>
          </span>
          <span className="gr-ev-card-title">{title}</span>
          <span className="gr-ev-card-text">{summary ?? text[0]}</span>
          <span className="text-link">
            Ver detalle
            <Icon name="arrowRight" />
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className="gr-ev-modal"
        aria-labelledby={titleId}
        onClose={() => {
          if (location.hash === `#${id}`)
            history.replaceState(null, "", location.pathname + location.search);
        }}
        onClick={(e) => {
          // Un clic en el fondo oscuro, fuera de la ventana, la cierra.
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gr-ev-modal-inner">
          <button
            type="button"
            className="gr-ev-modal-close"
            onClick={() => dialog.current?.close()}
            aria-label="Cerrar"
          >
            <Icon name="close" size={22} />
          </button>
          <div className="gr-ev">
            <EventGallery event={event} />
            <div className="gr-ev-body">
              {meta}
              <h2 id={titleId}>{title}</h2>
              {text.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
