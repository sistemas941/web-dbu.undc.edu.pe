import type { Metadata } from "next";
import { Suspense } from "react";
import { getService, services } from "@/data/services";
import { ServiceView } from "./service-view";
import { ServiceSkeleton } from "./service-skeleton";

// Prerenderiza las páginas de servicio. Cualquier otra ruta muestra la página 404 (notFound en ServiceView).
// Seguimiento al Graduado tiene su propia ruta estática (src/app/seguimiento-al-graduado).
export function generateStaticParams() {
  return services.filter((s) => s.slug !== "seguimiento-al-graduado").map((s) => ({ servicio: s.slug }));
}

export async function generateMetadata(props: PageProps<"/[servicio]">): Promise<Metadata> {
  const { servicio } = await props.params;
  const s = getService(servicio);
  if (!s) return {};
  return {
    title: s.name,
    description: s.intro,
    openGraph: { title: `${s.name} · DBU UNDC`, description: s.intro, images: [s.heroImage.src] },
  };
}

// No se hace `await params` aquí: la promesa pasa a ServiceView dentro de <Suspense>.
// Así todas las páginas de servicio comparten el mismo App Shell (el esqueleto) y la
// navegación entre ellas es instantánea. En la carga inicial el HTML ya viene completo,
// porque las rutas se prerenderizan con generateStaticParams.
export default function ServicePage(props: PageProps<"/[servicio]">) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceView params={props.params} />
    </Suspense>
  );
}
