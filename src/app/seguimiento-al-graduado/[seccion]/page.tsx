import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ActiveNav } from "@/components/ActiveNav";
import { PageShell } from "@/components/PageShell";
import { Icon } from "@/components/Icon";
import { Dots, TextLink } from "@/components/ui";
import { basePath, getSection, sections } from "@/data/graduado";
import {
  EventsBlock,
  graduado,
  JobsBlock,
  ListBlock,
  ReportsCard,
  SchoolsBlock,
  SurveysCard,
  WorkshopsBlock,
} from "../sections";

// Subpágina de cada sección de la unidad: /seguimiento-al-graduado/eventos, /talleres-y-cursos, etc.
export function generateStaticParams() {
  return sections.map((sec) => ({ seccion: sec.slug }));
}

export async function generateMetadata(props: PageProps<"/seguimiento-al-graduado/[seccion]">): Promise<Metadata> {
  const { seccion } = await props.params;
  const sec = getSection(seccion);
  if (!sec) return {};
  const title = `${sec.label} · Seguimiento al Graduado`;
  return { title, description: sec.text, openGraph: { title: `${title} · DBU UNDC`, description: sec.text } };
}

/** Contenido completo de cada sección. */
const blocks: Record<string, () => React.ReactNode> = {
  eventos: () => <EventsBlock />,
  "talleres-y-cursos": () => <WorkshopsBlock />,
  "bolsa-de-trabajo": () => <JobsBlock />,
  reportes: () => (
    <ListBlock label="Reportes">
      <ReportsCard />
    </ListBlock>
  ),
  "contacto-por-escuelas": () => <SchoolsBlock />,
  encuestas: () => (
    <ListBlock label="Encuestas">
      <SurveysCard />
    </ListBlock>
  ),
};

// Igual que /[servicio]: `params` se lee dentro de <Suspense> para que la cabecera y el pie
// se muestren al instante al navegar entre secciones.
export default function SeccionPage(props: PageProps<"/seguimiento-al-graduado/[seccion]">) {
  return (
    <PageShell current="servicios" theme={graduado.theme}>
      <Suspense fallback={<div className="gr-sub-fallback" aria-busy="true" />}>
        <SeccionView params={props.params} />
      </Suspense>
    </PageShell>
  );
}

async function SeccionView({ params }: { params: Promise<{ seccion: string }> }) {
  const { seccion } = await params;
  const sec = getSection(seccion);
  const Block = blocks[seccion];
  if (!sec || !Block) notFound();
  const { theme } = graduado;

  return (
    <>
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
            <li>
              <Link href={basePath}>Seguimiento al Graduado</Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size={14} color="#535768" />
            </li>
            <li aria-current="page">{sec.label}</li>
          </ol>
          <span className="badge badge-outline url-pill">
            dbu.undc.edu.pe{basePath}/{sec.slug}
          </span>
        </nav>
      </div>

      {/* Portada de la sección */}
      <div className="container">
        <header className="gr-subhero pad-sm">
          <Dots tone={theme.dots} className="gr-subhero-dots" style={{ top: 24, right: 24, width: 168, height: 112 }} />
          <span className="gr-subhero-icon">
            <Icon name={sec.icon} size={30} color={theme.accent} />
          </span>
          <p className="gr-subhero-eyebrow">Unidad de Seguimiento al Graduado</p>
          <h1>{sec.label}</h1>
          <p className="gr-subhero-text">{sec.text}</p>
        </header>

        {/* Navegación entre secciones */}
        <ActiveNav className="card gr-subnav" label="Secciones de la unidad">
          {sections.map((x) => (
            <Link
              key={x.slug}
              href={`${basePath}/${x.slug}`}
              className="gr-subnav-link"
              aria-current={x.slug === sec.slug ? "page" : undefined}
            >
              <Icon name={x.icon} color={theme.accent} />
              {x.label}
            </Link>
          ))}
        </ActiveNav>
      </div>

      <div className="gap-96" />
      {Block()}
      <div className="gap-96" />

      <div className="container">
        <TextLink href={basePath}>Volver a Seguimiento al Graduado</TextLink>
      </div>

      <div className="gap-96" />
    </>
  );
}
