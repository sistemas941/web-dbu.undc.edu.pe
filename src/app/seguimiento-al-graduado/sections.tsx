// Bloques de la Unidad de Seguimiento al Graduado. Los usan la página principal
// (/seguimiento-al-graduado) y la subpágina de cada sección (/seguimiento-al-graduado/<sección>).
// Con `more` (página principal) cada bloque muestra su enlace «Ver todos…» hacia la subpágina.
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { reveal, revealStagger, SectionHead, TextLink } from "@/components/ui";
import { getService } from "@/data/services";
import {
  alumni,
  events,
  jobs,
  partners,
  reports,
  schools,
  sectionHref,
  surveys,
  workshops,
} from "@/data/graduado";

export const graduado = getService("seguimiento-al-graduado")!;
const accent = graduado.theme.accent;

type BlockProps = { more?: boolean };

/** Espacio reservado para una foto o un logo, hasta que la unidad entregue la imagen real. */
function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`gr-slot ${className}`}>{label}</div>;
}

export function JobsBlock({ more = false }: BlockProps) {
  return (
    <section id="bolsa" aria-label="Bolsa de trabajo">
      <div className="container">
        <div className="gr-panel pad-sm">
          <SectionHead
            eyebrow={jobs.eyebrow}
            title={jobs.title}
            lead={jobs.lead}
            action={more && <TextLink href={sectionHref("bolsa")}>Ver toda la bolsa de trabajo</TextLink>}
          />
          <div className="gr-jobs" {...revealStagger}>
            <article className="card gr-jobs-main">
              <div>
                <span className="badge badge-tint">{jobs.mtpe.tag}</span>
              </div>
              <h3>{jobs.mtpe.title}</h3>
              <p>{jobs.mtpe.text}</p>
              <div>
                <a href={jobs.mtpe.cta.href} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  {jobs.mtpe.cta.label}
                  <Icon name="external" />
                </a>
              </div>
              <h4 className="eyebrow gr-list-title">{jobs.guidesTitle}</h4>
              <ul className="gr-list">
                {jobs.guides.map((g, i) => (
                  <li key={i}>
                    <span className="gr-icon-sm">
                      <Icon name="book" size={20} color={accent} />
                    </span>
                    <span className="gr-list-text">
                      <span className="gr-list-name">{g.name}</span>
                      <span className="gr-list-meta">{g.text}</span>
                    </span>
                    <a href={g.href} className="doc-download" aria-label={`Abrir ${g.name}`}>
                      <Icon name="external" color={accent} />
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <article className="card gr-jobs-cas">
              <span className="gr-icon-lg">
                <Icon name="megaphone" size={28} color={accent} />
              </span>
              <h3>{jobs.cas.title}</h3>
              <p>{jobs.cas.text}</p>
              <div className="push-bottom">
                <a href={jobs.cas.cta.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  {jobs.cas.cta.label}
                  <Icon name="external" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EventsBlock({ more = false }: BlockProps) {
  return (
    <section id="eventos" aria-label="Eventos">
      <div className="container">
        <SectionHead
          eyebrow={events.eyebrow}
          title={events.title}
          lead={events.lead}
          action={more && <TextLink href={sectionHref("eventos")}>Ver todos los eventos</TextLink>}
        />
        <article className="card gr-feature" {...reveal}>
          <div className="gr-feature-photos">
            <PhotoSlot label="Foto principal del evento" className="gr-slot-main" />
            <PhotoSlot label="Foto" />
            <PhotoSlot label="Foto" />
          </div>
          <div className="gr-feature-body">
            <div className="badge-row gr-meta-row">
              <span className="badge badge-tint">{events.featured.tag}</span>
              <span className="entry-date">
                <Icon name="calendar" size={16} color="#535768" />
                {events.featured.date}
              </span>
            </div>
            <h3>{events.featured.title}</h3>
            <p>{events.featured.text}</p>
            <div>
              <TextLink href={events.featured.link.href}>{events.featured.link.label}</TextLink>
            </div>
          </div>
        </article>
        <div className="gr-event-grid" {...revealStagger}>
          {events.items.map((e, i) => (
            <article key={i} className="card gr-event">
              <PhotoSlot label="Foto del evento" />
              <div className="gr-event-body">
                <span className="entry-date">
                  <Icon name="calendar" size={16} color="#535768" />
                  {e.date}
                </span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <div className="gr-event-link">
                  <TextLink href={e.href}>Ver fotos</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkshopsBlock({ more = false }: BlockProps) {
  return (
    <section id="talleres" aria-label="Talleres y cursos">
      <div className="container">
        <SectionHead
          eyebrow={workshops.eyebrow}
          title={workshops.title}
          action={more && <TextLink href={sectionHref("talleres")}>Ver todos los talleres</TextLink>}
        />
        <div className="gr-workshop-grid" {...revealStagger}>
          {workshops.items.map((w, i) => (
            <article key={i} className="card gr-workshop">
              <PhotoSlot label="Flyer del taller o curso" className="gr-slot-flyer" />
              <div className="gr-workshop-body">
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AlumniBlock() {
  return (
    <section aria-label="Egresados destacados">
      <div className="container">
        <SectionHead eyebrow={alumni.eyebrow} title={alumni.title} lead={alumni.lead} />
        <div className="gr-alumni-grid" {...revealStagger}>
          {alumni.items.map((a) => (
            <article key={a.name} className="card gr-alumnus">
              <div className="gr-portrait">
                <Image
                  src={a.photo.src}
                  alt={a.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  style={{ objectPosition: a.photo.objectPosition }}
                />
              </div>
              <div className="gr-alumnus-body">
                <div className="badge-row">
                  <span className="badge badge-tint">{a.school}</span>
                  <span className="badge badge-outline">Promoción {a.year}</span>
                </div>
                <h3>{a.name}</h3>
                <p className="gr-alumnus-role">
                  <Icon name="briefcase" color={accent} />
                  {a.role}
                </p>
                <p className="gr-alumnus-text">{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersBlock() {
  return (
    <section aria-label="Empresas aliadas">
      <div className="container">
        <SectionHead eyebrow={partners.eyebrow} title={partners.title} lead={partners.lead} />
        <div className="gr-partner-grid" {...revealStagger}>
          {partners.items.map((p) => (
            <div key={p.name} className="card gr-partner">
              <div className="gr-logo">
                <Image src={p.logo.src} alt={`Logo de ${p.name}`} width={p.logo.width} height={p.logo.height} sizes="200px" />
              </div>
              <span>{p.name}</span>
            </div>
          ))}
        </div>
        <div className="gr-cta" {...reveal}>
          <div className="gr-cta-text">
            <h3>{partners.cta.title}</h3>
            <p>{partners.cta.text}</p>
          </div>
          <a href={partners.cta.link.href} className="btn gr-cta-btn">
            {partners.cta.link.label}
            <Icon name="mail" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReportsCard({ more = false }: BlockProps) {
  return (
    <div id="reportes" className="card gr-listcard pad-sm">
      <p className="eyebrow">{reports.eyebrow}</p>
      <h2>{reports.title}</h2>
      <ul className="gr-list gr-list-lg">
        {reports.items.map((r, i) => (
          <li key={i}>
            <span className="doc-icon">
              <Icon name="file" size={22} color={accent} />
            </span>
            <span className="gr-list-text">
              <span className="gr-list-name">{r.name}</span>
              <span className="gr-list-meta">{r.meta}</span>
            </span>
            {/* Enlazar aquí el PDF del reporte. */}
            <a href={r.href} className="gr-pill-link">
              Descargar
            </a>
          </li>
        ))}
      </ul>
      {more && (
        <div>
          <TextLink href={sectionHref("reportes")}>Ver todos los reportes</TextLink>
        </div>
      )}
    </div>
  );
}

export function SurveysCard({ more = false }: BlockProps) {
  return (
    <div id="encuestas" className="card gr-listcard pad-sm">
      <p className="eyebrow">{surveys.eyebrow}</p>
      <h2>{surveys.title}</h2>
      <ul className="gr-list gr-list-lg">
        {surveys.items.map((q, i) => (
          <li key={i}>
            <span className="doc-icon">
              <Icon name="check" size={22} color={accent} />
            </span>
            <span className="gr-list-text">
              <span className="gr-list-name">{q.name}</span>
              <span className="gr-list-meta">{q.meta}</span>
            </span>
            <a
              href={q.href}
              className="gr-pill-link"
              {...(q.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              Responder
            </a>
          </li>
        ))}
      </ul>
      {more && (
        <div>
          <TextLink href={sectionHref("encuestas")}>Ver todas las encuestas</TextLink>
        </div>
      )}
    </div>
  );
}

/** Reportes y encuestas, lado a lado (página principal). */
export function ReportsSurveysBlock({ more = false }: BlockProps) {
  return (
    <section aria-label="Reportes y encuestas">
      <div className="container">
        <div className="docs-row" {...revealStagger}>
          <ReportsCard more={more} />
          <SurveysCard more={more} />
        </div>
      </div>
    </section>
  );
}

/** Una sola tarjeta de lista a todo el ancho (subpáginas de reportes y encuestas). */
export function ListBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section aria-label={label}>
      <div className="container">
        <div className="docs-row" {...reveal}>
          {children}
        </div>
      </div>
    </section>
  );
}

export function SchoolsBlock({ more = false }: BlockProps) {
  return (
    <section id="escuelas" aria-label="Contacto por escuelas">
      <div className="container">
        <SectionHead
          eyebrow={schools.eyebrow}
          title={schools.title}
          lead={schools.lead}
          action={more && <TextLink href={sectionHref("escuelas")}>Ver todas las escuelas</TextLink>}
        />
        <div className="gr-school-grid" {...revealStagger}>
          {schools.items.map((sc) => (
            <article key={sc.name} className="card gr-school">
              <span className="gr-icon-md">
                <Icon name={sc.icon} size={24} color={accent} />
              </span>
              <span className="gr-school-pre">Escuela Profesional de</span>
              <h3>{sc.name}</h3>
              <p>
                <Icon name="people" size={16} color="#535768" />
                {sc.contact}
              </p>
              <p>
                <Icon name="mail" size={16} color="#535768" />
                {sc.email}
              </p>
              <div className="push-bottom">
                <a href={`mailto:${sc.email}`} className="text-link" aria-label={`Escribir a ${sc.name}`}>
                  Escribir
                  <Icon name="arrowRight" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
