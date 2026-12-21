import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { PageShell } from "@/components/PageShell";
import { Icon } from "@/components/Icon";
import {
  Button,
  Dots,
  reveal,
  revealStagger,
  SectionHead,
} from "@/components/ui";
import { services } from "@/data/services";
import { basePath, hero, sections } from "@/data/graduado";
import {
  AlumniBlock,
  EventsHook,
  graduado as s,
  JobsHook,
  PartnersBlock,
  SchoolsHook,
  WorkshopsHook,
} from "./sections";

// Página propia de la Unidad de Seguimiento al Graduado (diseño «Seguimiento al Graduado, Escritorio»).
// Al ser una ruta estática, tiene prioridad sobre /[servicio] para este slug.
export const metadata: Metadata = {
  title: "Unidad de Seguimiento al Graduado",
  description: hero.intro,
  openGraph: {
    title: "Unidad de Seguimiento al Graduado | DBU UNDC",
    description: hero.intro,
    images: [s.heroImage.src],
  },
};

export default function SeguimientoGraduadoPage() {
  const { theme } = s;
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <PageShell current="servicios" theme={theme}>
      {/* Ruta de navegación */}
      <div className="container">
        <nav className="crumbs" aria-label="Ruta">
          <ol>
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size={14} color="#535768" />
            </li>
            <li aria-current="page">Unidad de Seguimiento al Graduado</li>
          </ol>
        </nav>
      </div>

      {/* Portada */}
      <div className="container">
        <div className="svc-hero">
          <div className="svc-hero-art">
            <Dots
              tone={theme.dots}
              className="svc-dots-a"
              style={{ top: 28, left: 28, width: 140, height: 196 }}
            />
            <Dots
              tone={theme.dots}
              className="svc-dots-b"
              style={{ bottom: 28, right: 28, width: 196, height: 112 }}
            />
            <ViewTransition
              name={`logo-${s.slug}`}
              share="morph"
              default="none"
            >
              <Image
                src={s.heroImage.src}
                alt={s.heroAlt}
                width={s.heroImage.width}
                height={s.heroImage.height}
                priority
              />
            </ViewTransition>
          </div>

          <div className="card svc-hero-card pad-sm">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 className="svc-title">{hero.title}</h1>
            <p className="svc-intro">{hero.intro}</p>
            <div className="btn-row">
              <Button href={hero.primaryCta.href} arrow>
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>
            <div className="divider" />
            <div className="facts">
              {hero.facts.map((f) => (
                <div key={f.label} className="fact">
                  <span className="fact-icon">
                    <Icon name={f.icon} size={20} color={theme.accent} />
                  </span>
                  <div className="fact-text">
                    <span className="fact-label">{f.label}</span>
                    <span className="fact-value">{f.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Secciones de la unidad */}
      <div className="container">
        <nav className="card gr-subnav" aria-label="Secciones de la unidad">
          {sections.map((sec) => (
            <Link
              key={sec.id}
              href={
                sec.onMain === false ? `${basePath}/${sec.slug}` : `#${sec.id}`
              }
              className="gr-subnav-link"
            >
              <Icon name={sec.icon} color={theme.accent} />
              {sec.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="gap-112" />

      {/* Todo lo que la oficina ofrece: cada tarjeta lleva a la subpágina de su sección */}
      <section aria-label="Lo que ofrecemos">
        <div className="container">
          <SectionHead
            eyebrow="Para nuestros egresados"
            title="Todo lo que la oficina ofrece"
            lead="Cada sección tiene su propia página. Elige la que necesitas."
          />
          <div className="gr-offer-grid" {...revealStagger}>
            {sections.map((sec) => (
              <Link
                key={sec.id}
                href={`${basePath}/${sec.slug}`}
                className="card lift gr-offer"
              >
                <div className="gr-offer-top">
                  <span className="gr-icon-lg">
                    <Icon name={sec.icon} size={28} color={theme.accent} />
                  </span>
                  <span className="gr-round-arrow">
                    <Icon name="arrowRight" color={theme.accent} />
                  </span>
                </div>
                <h3>{sec.label}</h3>
                <p>{sec.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="gap-112" />
      <JobsHook />
      <div className="gap-112" />
      <EventsHook />
      <div className="gap-112" />
      <WorkshopsHook />
      <div className="gap-112" />
      <AlumniBlock />
      <div className="gap-112" />
      <PartnersBlock />
      <div className="gap-112" />
      <SchoolsHook />
      <div className="gap-96" />

      {/* Otros servicios */}
      <section aria-label="Otros servicios">
        <div className="container" {...reveal}>
          <h2 className="other-title">Otros servicios de la DBU</h2>
          <div className="chip-row">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="other-chip">
                <span
                  className="dot"
                  style={{ background: o.theme.brand }}
                  aria-hidden="true"
                />
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="gap-96" />
    </PageShell>
  );
}
