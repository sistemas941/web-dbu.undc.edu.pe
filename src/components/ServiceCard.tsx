import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Service } from "@/data/types";
import { Dots } from "./ui";
import { Icon } from "./Icon";

export function ServiceCard({ service }: { service: Service }) {
  const { theme } = service;
  return (
    <Link href={`/${service.slug}`} className="card lift service-card">
      <div className="service-card-media" style={{ background: theme.brand }}>
        <Dots tone={theme.dots} style={{ top: 10, right: 14, width: 84, height: 28 }} />
        {/* Mismo name que el logo de la portada del servicio: al navegar, el logo «viaja» de uno a otro. */}
        <ViewTransition name={`logo-${service.slug}`} share="morph" default="none">
          <Image src={service.cardImage.src} alt="" width={service.cardImage.width} height={service.cardImage.height} />
        </ViewTransition>
      </div>
      <div className="service-card-body">
        <h3>{service.name}</h3>
        <p>{service.summary}</p>
        <span className="service-card-foot">
          <span>/{service.slug}</span>
          <span className="round-arrow" style={{ background: theme.tint }}>
            <Icon name="arrowRight" color={theme.accent} />
          </span>
        </span>
      </div>
    </Link>
  );
}
