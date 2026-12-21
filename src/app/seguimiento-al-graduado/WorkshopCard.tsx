"use client";

// Tarjeta de un taller o curso: solo título, fechas y horario. Al tocarla se abre una ventana
// con el flyer y todo el detalle. La ventana también se abre con
// /seguimiento-al-graduado/talleres-y-cursos#<id>, que usa el adelanto de la página principal.
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import type { Workshop } from "@/data/graduado";

export function WorkshopCard({
  workshop,
  eager = false,
}: {
  workshop: Workshop;
  eager?: boolean;
}) {
  const { id, tag, title, dates, hours, text, flyer } = workshop;
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${id}-titulo`;

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal();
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

  return (
    <div className="gr-ev-item">
      <button
        type="button"
        id={id}
        className="card lift gr-ws-card"
        onClick={open}
        aria-haspopup="dialog"
      >
        <span className="gr-ws-card-img">
          <Image
            src={flyer.src}
            alt=""
            width={flyer.width}
            height={flyer.height}
            loading={eager ? "eager" : undefined}
            sizes="(max-width: 640px) calc(100vw - 56px), (max-width: 1040px) 50vw, 400px"
          />
        </span>
        <span className="gr-ws-card-body">
          <span className="gr-ws-card-title">{title}</span>
          <span className="gr-ws-card-meta">
            <span>
              <Icon name="calendar" size={16} color="#535768" />
              {dates}
            </span>
            <span>
              <Icon name="clock" size={16} color="#535768" />
              {hours}
            </span>
          </span>
          <span className="text-link">
            Ver detalle
            <Icon name="arrowRight" />
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className="gr-ev-modal gr-ws-modal"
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
            <div className="gr-ev-media">
              <a
                href={flyer.src}
                className="gr-ev-cover is-flyer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir el flyer en tamaño completo (se abre en una nueva pestaña)"
              >
                <Image
                  src={flyer.src}
                  alt={`Flyer: ${title}`}
                  width={flyer.width}
                  height={flyer.height}
                  sizes="(max-width: 1040px) 100vw, 460px"
                />
              </a>
            </div>
            <div className="gr-ev-body">
              <div className="badge-row">
                <span className="badge badge-tint">{tag}</span>
              </div>
              <h2 id={titleId}>{title}</h2>
              <ul className="gr-ws-facts">
                <li>
                  <Icon name="calendar" size={20} />
                  <span>
                    <b>Fechas</b>
                    {dates}
                  </span>
                </li>
                <li>
                  <Icon name="clock" size={20} />
                  <span>
                    <b>Horario</b>
                    {hours}
                  </span>
                </li>
              </ul>
              {text.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
