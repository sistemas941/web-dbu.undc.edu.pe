import type { Theme } from "@/data/types";
import { PageShell } from "@/components/PageShell";

// Tema neutro mientras llega el color del servicio.
const neutral: Theme = {
  brand: "#dfe2ea",
  accent: "#535768",
  tint: "#eceef3",
  dots: "k",
  ink: "#333333",
};

function Bar({ w, h = 14 }: { w: string | number; h?: number }) {
  return <span className="skeleton" style={{ width: w, height: h }} />;
}

/**
 * App Shell compartido por las páginas de servicio: se muestra al instante al navegar
 * mientras se transmite el contenido. Sigue la maqueta real para evitar saltos de diseño.
 */
export function ServiceSkeleton() {
  return (
    <PageShell current="servicios" theme={neutral}>
      <div className="skeleton-scope" aria-busy="true">
        <p className="sr-only" role="status">
          Cargando servicio…
        </p>

        <div className="container">
          <div className="crumbs" aria-hidden="true">
            <Bar w={220} />
            <Bar w={200} h={30} />
          </div>
        </div>

        <div className="container" aria-hidden="true">
          <div className="svc-hero">
            <div className="svc-hero-art skeleton-art" />
            <div className="card svc-hero-card pad-sm">
              <Bar w={140} h={12} />
              <Bar w="85%" h={40} />
              <Bar w="60%" h={40} />
              <Bar w="100%" />
              <Bar w="92%" />
              <Bar w="70%" />
              <div className="btn-row">
                <Bar w={200} h={52} />
                <Bar w={170} h={52} />
              </div>
              <div className="divider" />
              <div className="facts">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="fact">
                    <span className="fact-icon" />
                    <div className="fact-text" style={{ flex: 1, gap: 8 }}>
                      <Bar w={70} h={11} />
                      <Bar w="75%" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="gap-96" />

        <div className="container" aria-hidden="true">
          <div className="section-head">
            <div className="section-head-text">
              <Bar w={130} h={12} />
              <Bar w={320} h={44} />
            </div>
          </div>
          <div className="offer-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card offer">
                <span className="offer-icon" />
                <Bar w="70%" h={20} />
                <Bar w="100%" />
                <Bar w="80%" />
              </div>
            ))}
          </div>
        </div>

        <div className="gap-96" />
      </div>
    </PageShell>
  );
}
