import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { ServiceCard } from "@/components/ServiceCard";
import { EventsSection } from "@/components/EventsSection";
import { Icon } from "@/components/Icon";
import { Button, Dots, reveal, revealStagger, SectionHead, ServiceBadge, StatusBadge, TextLink } from "@/components/ui";
import { calls, featuredCall, studentInfo } from "@/data/home";
import { aboutLinks, site } from "@/data/site";
import { getService, services } from "@/data/services";

export default function HomePage() {
  const featured = getService(featuredCall.service)!;

  return (
    <PageShell current="inicio">
      {/* Portada */}
      <div className="container home-hero">
        <div className="hero-grid">
          <div className="hero-main pad-sm">
            <Dots tone="w" style={{ top: 28, right: 28, width: 196, height: 112 }} />
            <Image
              className="hero-logo"
              src="/images/logo-dbu-blanco.png"
              alt="DBU – Dirección de Bienestar Universitario"
              width={450}
              height={220}
              priority
            />
            <h1 className="hero-title">Tu bienestar también es parte de tu formación</h1>
            <p className="hero-text">
              Salud, alimentación, orientación, deporte, cultura y biblioteca: los servicios de la Dirección de
              Bienestar Universitario te acompañan durante toda tu vida en la UNDC.
            </p>
            <div className="hero-actions">
              <Button href="#servicios" variant="light" arrow>
                Conoce los servicios
              </Button>
              <Button href="#convocatorias" variant="ghost-light">
                Ver convocatorias
              </Button>
            </div>
          </div>

          <div className="hero-side">
            <article className="card feature-card">
              <div className="badge-row">
                <StatusBadge open />
                <ServiceBadge name={featured.name} color={featured.theme.brand} />
              </div>
              <h2>{featuredCall.title}</h2>
              <p>{featuredCall.text}</p>
              <div className="push-bottom">
                <Button href={`/${featured.slug}`} arrow>
                  {featuredCall.cta}
                </Button>
              </div>
            </article>

            <article className="card contact-card">
              <h2>Atención DBU</h2>
              <p>
                <Icon name="clock" size={20} color="#535768" />
                <span>
                  Lunes a viernes
                  <br />
                  8:00 a. m. – 5:00 p. m.
                </span>
              </p>
              <p>
                <Icon name="phone" size={20} color="#535768" />
                <a href={site.whatsapp.href} className="plain-link">
                  {site.whatsapp.label}
                </a>
              </p>
              <p>
                <Icon name="mail" size={20} color="#535768" />
                <a href={`mailto:${site.email}`} className="plain-link">
                  {site.email}
                </a>
              </p>
            </article>
          </div>
        </div>
      </div>

      <div className="gap-112" />

      {/* Servicios */}
      <section id="servicios" aria-label="Servicios">
        <div className="container">
          <SectionHead
            eyebrow="Nuestros servicios"
            title="Ocho servicios para acompañarte"
            lead="Cada servicio tiene su propio espacio con novedades, horarios y trámites. Elige uno para conocerlo."
          />
          <div className="service-grid" {...revealStagger}>
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <div className="gap-112" />

      {/* Convocatorias */}
      <section id="convocatorias" aria-label="Convocatorias">
        <div className="container">
          <SectionHead
            eyebrow="Convocatorias"
            title="Convocatorias y becas"
            lead="Inscripciones, becas y programas de apoyo de la DBU y sus servicios."
            action={<TextLink href="#convocatorias">Ver todas las convocatorias</TextLink>}
          />
          <div className="call-list" {...revealStagger}>
            {calls.map((c) => {
              const s = getService(c.service)!;
              const open = c.status === "abierta";
              return (
                <article key={c.title} className="card lift call">
                  <div className="call-icon" style={{ background: s.theme.tint }}>
                    <Icon name={c.icon} size={28} color={s.theme.accent} />
                  </div>
                  <div className="call-body">
                    <div className="badge-row">
                      <StatusBadge open={open} />
                      <ServiceBadge name={s.name} color={s.theme.brand} />
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                  <div className="call-meta">
                    <span className="call-date">
                      <Icon name="calendar" color="#535768" />
                      {c.date}
                    </span>
                    <Button href={`/${s.slug}`} variant={open ? "primary" : "secondary"} arrow={open}>
                      {c.cta}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="gap-112" />

      <EventsSection />

      <div className="gap-112" />

      {/* Nosotros + información para estudiantes */}
      <section aria-label="Nosotros e información">
        <div className="container">
          <div id="nosotros" className="card about pad-sm" {...reveal}>
            <div className="about-head">
              <p className="eyebrow">Quiénes somos</p>
              <h2 className="h2">La Dirección de Bienestar Universitario</h2>
            </div>
            <div className="about-body">
              <p>
                Somos el órgano de la UNDC, dependiente del Vicerrectorado Académico, que planifica y coordina los
                servicios de salud, orientación psicopedagógica, asistencia social, comedor, deporte, arte, recreación
                y biblioteca. Promovemos la salud preventiva, la alimentación saludable y la inclusión de personas con
                discapacidad.
              </p>
              <div className="chip-row">
                {aboutLinks.map((l) => (
                  <a key={l.label} href="#nosotros" className="chip-lavender">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div id="estudiantes">
            <SectionHead eyebrow="Para estudiantes" title="Información que te sirve" />
            <div className="info-grid" {...revealStagger}>
              {studentInfo.map((i) => (
                <article key={i.title} className="info-card" style={{ background: i.bg }}>
                  <span className="info-card-icon">
                    <Icon name={i.icon} size={24} color="#333333" />
                  </span>
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                  <div className="push-bottom">
                    <TextLink href={i.href}>{i.link}</TextLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="gap-112" />
    </PageShell>
  );
}
