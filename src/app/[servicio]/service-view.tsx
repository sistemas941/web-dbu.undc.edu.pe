import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Icon } from "@/components/Icon";
import { Button, Dots, reveal, revealStagger, SectionHead, TextLink } from "@/components/ui";
import { getService, services } from "@/data/services";

/**
 * Contenido de la página de servicio. Lee `params` aquí, dentro del <Suspense> de page.tsx,
 * para que el resto de la ruta forme un App Shell compartido y la navegación sea instantánea.
 */
export async function ServiceView({ params }: { params: Promise<{ servicio: string }> }) {
  const { servicio } = await params;
  const s = getService(servicio);
  if (!s) notFound();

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
            <li>
              <Link href="/#servicios">Servicios</Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size={14} color="#535768" />
            </li>
            <li aria-current="page">{s.name}</li>
          </ol>
          <span className="badge badge-outline url-pill">dbu.undc.edu.pe/{s.slug}</span>
        </nav>
      </div>

      {/* Portada del servicio */}
      <div className="container">
        <div className="svc-hero">
          <div className="svc-hero-art">
            <Dots tone={theme.dots} className="svc-dots-a" style={{ top: 28, left: 28, width: 140, height: 196 }} />
            <Dots tone={theme.dots} className="svc-dots-b" style={{ bottom: 28, right: 28, width: 196, height: 112 }} />
            <ViewTransition name={`logo-${s.slug}`} share="morph" default="none">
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
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 className="svc-title">{s.title}</h1>
            <p className="svc-intro">{s.intro}</p>
            <div className="btn-row">
              <Button href={s.primaryCta.href} arrow>
                {s.primaryCta.label}
              </Button>
              {s.secondaryCta && (
                <Button href={s.secondaryCta.href} variant="secondary">
                  {s.secondaryCta.label}
                </Button>
              )}
            </div>
            <div className="divider" />
            <div className="facts">
              {s.info.map((f) => (
                <div key={f.label} className="fact">
                  <span className="fact-icon">
                    <Icon nodes={f.icon} size={20} color={theme.accent} />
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

      {/* Subsecciones del servicio */}
      {s.subsections.length > 0 && (
        <div className="container">
          <nav className="subnav" aria-label={`Secciones de ${s.name}`}>
            <span className="subnav-label">En esta sección:</span>
            {s.subsections.map((sub) => (
              <a key={sub.route} href="#ofrecemos" className="subnav-chip">
                {sub.label}
                <small>{sub.route}</small>
              </a>
            ))}
          </nav>
        </div>
      )}

      <div className="gap-96" />

      {/* Qué ofrecemos */}
      <section id="ofrecemos" aria-label="Qué ofrecemos">
        <div className="container">
          <SectionHead eyebrow={s.offer.eyebrow} title={s.offer.title} lead={s.offer.lead} />
          <div className="offer-grid" {...revealStagger}>
            {s.offer.items.map((o) => (
              <article key={o.title} className="card offer">
                <span className="offer-icon">
                  <Icon nodes={o.icon} size={26} color={theme.accent} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>

          {s.meals && (
            <div className="meals-wrap" {...revealStagger}>
              <div className="meals">
                <h3 className="sub-title">{s.meals.title}</h3>
                <div className="meal-list">
                  {s.meals.items.map((m) => (
                    <div key={m.label} className="card meal">
                      <span className="eyebrow">{m.label}</span>
                      <span className="meal-time">{m.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              {s.photo && (
                <figure className="svc-photo">
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    width={s.photo.width}
                    height={s.photo.height}
                    sizes="(max-width: 1040px) 100vw, 600px"
                  />
                </figure>
              )}
            </div>
          )}

          {s.disciplines && (
            <div className="card disciplines" {...reveal}>
              <h3 className="sub-title">{s.disciplines.title}</h3>
              <div className="chip-row">
                {s.disciplines.items.map((d) => (
                  <span key={d} className="discipline">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="gap-96" />

      {/* Franja destacada */}
      <section aria-label={s.band.title}>
        <div className="container">
          <div className="band pad-sm" {...reveal}>
            <div className="band-text">
              <h2>{s.band.title}</h2>
              {s.band.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.band.chips.length > 0 && (
                <div className="badge-row">
                  {s.band.chips.map((c) => (
                    <span key={c} className="badge">
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div>
              {s.band.ctas.map((c) => (
                <Button key={c.label} href={c.href} arrow>
                  {c.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gap-96" />

      {/* Entradas */}
      <section id="entradas" aria-label="Entradas">
        <div className="container">
          <SectionHead
            eyebrow={s.entries.eyebrow}
            title={s.entries.title}
            lead={s.entries.lead}
            action={<TextLink href="#entradas">Ver todas las entradas</TextLink>}
          />
          <div className="entry-grid" {...revealStagger}>
            {s.entries.items.map((e) => (
              <article key={e.title} className="card lift entry">
                <div className="entry-meta">
                  <span className="badge badge-tint">{e.tag}</span>
                  <span className="entry-date">
                    <Icon name="calendar" size={16} color="#535768" />
                    {e.date}
                  </span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <div className="push-bottom">
                  <TextLink href={e.href ?? "#entradas"}>{e.linkLabel ?? "Leer más"}</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="gap-96" />

      {/* Documentos y contacto */}
      <section aria-label="Documentos y contacto">
        <div className="container">
          <div className="docs-row" {...revealStagger}>
            <div id="documentos" className="card docs pad-sm">
              <h2>{s.documents.title}</h2>
              <ul>
                {s.documents.items.map((d) => (
                  <li key={d.name}>
                    <span className="doc-icon">
                      <Icon nodes={d.icon} size={20} color={theme.accent} />
                    </span>
                    <span className="doc-name">{d.name}</span>
                    {/* Enlazar aquí el PDF del documento. */}
                    <a href="#documentos" className="doc-download" aria-label={`Descargar ${d.name}`}>
                      <Icon name="download" size={20} color={theme.accent} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="help pad-sm">
              <Dots tone={theme.dots} style={{ top: 20, right: 20, width: 112, height: 84 }} />
              <h2>{s.help.title}</h2>
              <p>{s.help.text}</p>
              {s.help.contact && (
                <p className="help-contact">
                  <Icon nodes={s.help.contactIcon} size={20} color={theme.ink} />
                  <span>{s.help.contact}</span>
                </p>
              )}
              <div className="push-bottom">
                <Button href={s.help.cta.href} variant="secondary" arrow>
                  {s.help.cta.label}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="gap-96" />

      {/* Otros servicios */}
      <section aria-label="Otros servicios">
        <div className="container" {...reveal}>
          <h2 className="other-title">Otros servicios de la DBU</h2>
          <div className="chip-row">
            {others.map((o) => (
              <Link key={o.slug} href={`/${o.slug}`} className="other-chip">
                <span className="dot" style={{ background: o.theme.brand }} aria-hidden="true" />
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
