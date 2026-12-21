// Bloques de la Unidad de Seguimiento al Graduado.
// - «Ganchos» (…Hook): adelantos breves de la página principal, pensados para llevar al usuario
//   a la subpágina de cada servicio.
// - Bloques completos (…Block): el detalle de cada servicio, en su subpágina
//   (/seguimiento-al-graduado/<sección>).
// - Egresados destacados y socios estratégicos solo están en la página principal.
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import {
  Button,
  reveal,
  revealStagger,
  SectionHead,
  TextLink,
} from "@/components/ui";
import { getService } from "@/data/services";
import {
  alumni,
  events,
  formatEventDate,
  jobs,
  partners,
  reports,
  schoolId,
  schools,
  sectionHref,
  surveys,
  workshops,
} from "@/data/graduado";
import { EventCard } from "./EventCard";
import { WorkshopCard } from "./WorkshopCard";

export const graduado = getService("seguimiento-al-graduado")!;
const accent = graduado.theme.accent;

export function JobsBlock() {
  return (
    <section id="bolsa" aria-label="Bolsa de trabajo">
      <div className="container">
        <div className="gr-panel pad-sm">
          <SectionHead
            eyebrow={jobs.eyebrow}
            title={jobs.title}
            lead={jobs.lead}
          />
          <div className="gr-jobs" {...revealStagger}>
            <article className="card gr-jobs-main">
              <div className="gr-jobs-cover">
                <Image
                  src={jobs.mtpeImage}
                  alt=""
                  fill
                  sizes="(max-width: 1040px) 100vw, 640px"
                />
              </div>
              <div>
                <span className="badge badge-tint">{jobs.mtpe.tag}</span>
              </div>
              <h3>{jobs.mtpe.title}</h3>
              <p>{jobs.mtpe.text}</p>
              <div>
                <a
                  href={jobs.mtpe.cta.href}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {jobs.mtpe.cta.label}
                  <Icon name="external" />
                </a>
              </div>
              <h4 className="eyebrow gr-list-title">{jobs.guidesTitle}</h4>
              <ul className="gr-list">
                {jobs.guides.map((g, i) => (
                  <li key={i}>
                    {g.image ? (
                      <span className="gr-thumb">
                        <Image src={g.image} alt="" fill sizes="96px" />
                      </span>
                    ) : (
                      <span className="gr-icon-sm">
                        <Icon name="book" size={20} color={accent} />
                      </span>
                    )}
                    <span className="gr-list-text">
                      <span className="gr-list-name">{g.name}</span>
                      <span className="gr-list-meta">{g.text}</span>
                    </span>
                    <a
                      href={g.href}
                      className="doc-download"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${g.name}`}
                    >
                      <Icon name="external" color={accent} />
                    </a>
                  </li>
                ))}
              </ul>
              <h4 className="eyebrow gr-list-title">{jobs.toolsTitle}</h4>
              <ul className="gr-list">
                {jobs.tools.map((g) => (
                  <li key={g.name}>
                    {g.image ? (
                      <span className="gr-thumb">
                        <Image src={g.image} alt="" fill sizes="96px" />
                      </span>
                    ) : (
                      <span className="gr-icon-sm">
                        <Icon name="briefcase" size={20} color={accent} />
                      </span>
                    )}
                    <span className="gr-list-text">
                      <span className="gr-list-name">{g.name}</span>
                      <span className="gr-list-meta">{g.text}</span>
                    </span>
                    <a
                      href={g.href}
                      className="doc-download"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${g.name}`}
                    >
                      <Icon name="external" color={accent} />
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <div className="gr-jobs-side">
              <article className="card gr-jobs-cas">
                <div className="gr-jobs-cover gr-jobs-cover-sm">
                  <Image
                    src={jobs.mtpeEvents.image}
                    alt=""
                    fill
                    sizes="(max-width: 1040px) 100vw, 400px"
                  />
                </div>
                <h3>{jobs.mtpeEvents.title}</h3>
                <p>{jobs.mtpeEvents.text}</p>
                <div className="push-bottom">
                  <a
                    href={jobs.mtpeEvents.cta.href}
                    className="btn btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {jobs.mtpeEvents.cta.label}
                    <Icon name="external" />
                  </a>
                </div>
              </article>

              <article className="card gr-jobs-cas">
                <span className="gr-icon-lg">
                  <Icon name="megaphone" size={28} color={accent} />
                </span>
                <h3>{jobs.cas.title}</h3>
                <p>{jobs.cas.text}</p>
                <div className="push-bottom">
                  <a
                    href={jobs.cas.cta.href}
                    className="btn btn-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {jobs.cas.cta.label}
                    <Icon name="external" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EventsBlock() {
  // Eventos agrupados por año, del más reciente al más antiguo.
  const years = [...new Set(events.items.map((e) => e.date.slice(0, 4)))];
  return (
    <section id="eventos" aria-label="Eventos">
      <div className="container">
        <SectionHead
          eyebrow={events.eyebrow}
          title={events.title}
          lead={events.lead}
        />
        {years.map((year, y) => (
          <div key={year} className="gr-ev-year">
            <h3 className="gr-ev-year-label">{year}</h3>
            <div className="gr-ev-grid" {...revealStagger}>
              {events.items
                .filter((e) => e.date.startsWith(year))
                .map((e, i) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    dateLabel={formatEventDate(e.date)}
                    eager={y === 0 && i === 0}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EventDate({ date }: { date: string }) {
  return (
    <span className="entry-date">
      <Icon name="calendar" size={16} color="#535768" />
      <time dateTime={date}>{formatEventDate(date)}</time>
    </span>
  );
}

export function WorkshopsBlock() {
  return (
    <section id="talleres" aria-label="Talleres y cursos">
      <div className="container">
        <SectionHead eyebrow={workshops.eyebrow} title={workshops.title} />
        <div className="gr-ev-grid" {...revealStagger}>
          {workshops.items.map((w, i) => (
            <WorkshopCard key={w.id} workshop={w} eager={i < 3} />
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
        <SectionHead
          eyebrow={alumni.eyebrow}
          title={alumni.title}
          lead={alumni.lead}
        />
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
                  <span className="badge badge-outline">
                    Promoción {a.year}
                  </span>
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
        <SectionHead
          eyebrow={partners.eyebrow}
          title={partners.title}
          lead={partners.lead}
        />
        <div className="gr-partner-grid" {...revealStagger}>
          {partners.items.map((p) => (
            <div key={p.name} className="card gr-partner">
              <div className="gr-logo">
                <Image
                  src={p.logo.src}
                  alt={`Logo de ${p.name}`}
                  width={p.logo.width}
                  height={p.logo.height}
                  sizes="200px"
                />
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

export function ReportsCard() {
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
    </div>
  );
}

export function SurveysCard() {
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
              {...(q.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Responder
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Una sola tarjeta de lista a todo el ancho (subpáginas de reportes y encuestas, que no están en la página principal). */
export function ListBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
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

export function SchoolsBlock() {
  return (
    <section id="escuelas" aria-label="Contacto por escuelas">
      <div className="container">
        <SectionHead
          eyebrow={schools.eyebrow}
          title={schools.title}
          lead={schools.lead}
        />
        <div className="gr-school-grid" {...revealStagger}>
          {schools.items.map((sc) => (
            <article
              key={sc.name}
              id={schoolId(sc.name)}
              className="card gr-school"
            >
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
                <a
                  href={`mailto:${sc.email}`}
                  className="text-link"
                  aria-label={`Escribir a ${sc.name}`}
                >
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

/* ==========================================================================
   Ganchos de la página principal
   ========================================================================== */

/** Encabezado de gancho: eyebrow, título, texto y botón hacia la subpágina. */
function HookIntro({
  eyebrow,
  title,
  lead,
  cta,
  href,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="gr-hook-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title}</h2>
      <p className="lead">{lead}</p>
      <div>
        <Button href={href} arrow>
          {cta}
        </Button>
      </div>
    </div>
  );
}

export function JobsHook() {
  const href = sectionHref("bolsa");
  return (
    <section id="bolsa" aria-label="Bolsa de trabajo">
      <div className="container">
        <div className="gr-panel gr-hook pad-sm" {...reveal}>
          <HookIntro
            eyebrow={jobs.eyebrow}
            title={jobs.title}
            lead={jobs.hook.lead}
            cta={jobs.hook.cta}
            href={href}
          />
          <ul className="gr-hook-list">
            {jobs.hook.items.map((it) => (
              <li key={it.title}>
                <Link href={href} className="card gr-hook-item">
                  <span className="gr-icon-sm">
                    <Icon name={it.icon} size={20} color={accent} />
                  </span>
                  <span className="gr-list-text">
                    <span className="gr-list-name">{it.title}</span>
                    <span className="gr-list-meta">{it.text}</span>
                  </span>
                  <span className="gr-round-arrow" aria-hidden="true">
                    <Icon name="arrowRight" color={accent} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EventsHook() {
  const href = sectionHref("eventos");
  const [f, ...rest] = events.items;
  const side = f.photos.slice(0, 2);
  return (
    <section id="eventos" aria-label="Eventos">
      <div className="container">
        <SectionHead
          eyebrow={events.eyebrow}
          title={events.title}
          lead={events.lead}
          action={<TextLink href={href}>{events.hook.cta}</TextLink>}
        />
        {/* El evento más reciente: toda la tarjeta lleva a su crónica en la subpágina */}
        <Link
          href={`${href}#${f.id}`}
          className="card lift gr-feature gr-feature-link"
          {...reveal}
        >
          <div className="gr-feature-photos">
            <div
              className={`gr-feature-img gr-feature-img-main${side.length < 2 ? " is-solo" : ""}`}
            >
              <Image
                src={f.cover.src}
                alt=""
                fill
                sizes="(max-width: 1040px) 100vw, 640px"
              />
            </div>
            {side.length === 2 &&
              side.map((p) => (
                <div key={p.src} className="gr-feature-img">
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(max-width: 1040px) 50vw, 320px"
                  />
                </div>
              ))}
          </div>
          <div className="gr-feature-body">
            <div className="badge-row gr-meta-row">
              <span className="badge badge-tint">{f.tag}</span>
              <EventDate date={f.date} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.summary ?? f.text[0]}</p>
            <span className="text-link">
              {events.hook.cardCta}
              <Icon name="arrowRight" />
            </span>
          </div>
        </Link>
        {rest.length > 0 && (
          <ul className="gr-ev-minis" {...revealStagger}>
            {rest.slice(0, 2).map((e) => (
              <li key={e.id}>
                <Link href={`${href}#${e.id}`} className="card lift gr-ev-mini">
                  <div className="gr-ev-mini-img">
                    <Image src={e.cover.src} alt="" fill sizes="120px" />
                  </div>
                  <div>
                    <EventDate date={e.date} />
                    <h3>{e.title}</h3>
                  </div>
                  <Icon name="arrowRight" className="gr-chip-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function WorkshopsHook() {
  const href = sectionHref("talleres");
  const preview = workshops.items.slice(0, 3);
  return (
    <section id="talleres" aria-label="Talleres y cursos">
      <div className="container">
        <SectionHead
          eyebrow={workshops.eyebrow}
          title={workshops.title}
          lead={workshops.hook.lead}
          action={<TextLink href={href}>{workshops.hook.cta}</TextLink>}
        />
        <div className="gr-workshop-grid gr-hook-row" {...revealStagger}>
          {preview.map((w) => (
            <Link
              key={w.id}
              href={`${href}#${w.id}`}
              className="card lift gr-ws-card"
            >
              <span className="gr-ws-card-img">
                <Image
                  src={w.flyer.src}
                  alt=""
                  width={w.flyer.width}
                  height={w.flyer.height}
                  sizes="(max-width: 700px) 72vw, 320px"
                />
              </span>
              <span className="gr-ws-card-body">
                <span className="gr-ws-card-title">{w.title}</span>
                <span className="gr-ws-card-meta">
                  <span>
                    <Icon name="calendar" size={16} color="#535768" />
                    {w.dates}
                  </span>
                  <span>
                    <Icon name="clock" size={16} color="#535768" />
                    {w.hours}
                  </span>
                </span>
                <span className="text-link">
                  Ver detalle
                  <Icon name="arrowRight" />
                </span>
              </span>
            </Link>
          ))}
          {/* Última tarjeta: invitación a ver todos */}
          <Link href={href} className="gr-more-tile">
            <span className="gr-more-icon">
              <Icon name="book" size={28} color={accent} />
            </span>
            <span className="gr-more-text">{workshops.hook.tile}</span>
            <span className="gr-more-cta">
              {workshops.hook.cta}
              <Icon name="arrowRight" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SchoolsHook() {
  const href = sectionHref("escuelas");
  return (
    <section id="escuelas" aria-label="Contacto por escuelas">
      <div className="container">
        <div className="card gr-hook gr-hook-card pad-sm" {...reveal}>
          <HookIntro
            eyebrow={schools.eyebrow}
            title={schools.title}
            lead={schools.hook.lead}
            cta={schools.hook.cta}
            href={href}
          />
          {/* Cada escuela lleva directo a su tarjeta de contacto en la subpágina */}
          <ul className="gr-school-chips">
            {schools.items.map((sc) => (
              <li key={sc.name}>
                <Link
                  href={`${href}#${schoolId(sc.name)}`}
                  className="gr-school-chip"
                >
                  <span className="gr-icon-sm">
                    <Icon name={sc.icon} size={18} color={accent} />
                  </span>
                  <span>{sc.name}</span>
                  <Icon
                    name="arrowRight"
                    color={accent}
                    className="gr-chip-arrow"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
