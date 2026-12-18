"use client";

import Link from "next/link";
import { useState } from "react";
import { eventFilters, events, type EventCategory } from "@/data/home";
import { services } from "@/data/services";
import { SectionHead, ServiceBadge } from "./ui";
import { Icon } from "./Icon";

export function EventsSection() {
  const [filter, setFilter] = useState<EventCategory | "todos">("todos");
  const visible = filter === "todos" ? events : events.filter((e) => e.category === filter);

  return (
    <section id="eventos" aria-label="Eventos">
      <div className="container">
        <SectionHead
          eyebrow="DBU en acción"
          title="Eventos y actividades"
          lead="Campañas, charlas, talleres y presentaciones organizadas por la Dirección y sus servicios."
        />
        <div className="filter-row" role="group" aria-label="Filtrar eventos por servicio">
          {eventFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              className="filter"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="event-grid" aria-live="polite">
          {visible.map((e) => {
            const s = services.find((x) => x.slug === e.service)!;
            return (
              <article key={e.title} className="card lift event">
                <div className="event-head" style={{ background: s.theme.tint }}>
                  <div className="event-date" style={{ color: s.theme.accent }}>
                    <span className="event-day">{e.day}</span>
                    <span className="event-month">{e.month}</span>
                  </div>
                  <ServiceBadge name={s.name} color={s.theme.brand} outline={false} />
                </div>
                <div className="event-body">
                  <h3>{e.title}</h3>
                  <p className="event-place">
                    <Icon name="pin" />
                    <span>{e.place}</span>
                  </p>
                  <div className="push-bottom">
                    <Link href={`/${s.slug}#entradas`} className="text-link" style={{ color: s.theme.accent }}>
                      Ver más
                      <Icon name="arrowRight" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
          {visible.length === 0 && <p className="empty-note">No hay eventos de este servicio por ahora.</p>}
        </div>
      </div>
    </section>
  );
}
