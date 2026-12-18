import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <PageShell current="inicio">
      <div className="container notfound">
        <p className="eyebrow">Error 404</p>
        <h1 className="h2">No encontramos esta página</h1>
        <p className="lead">Puede que la dirección haya cambiado. Vuelve al inicio o elige uno de los servicios de la DBU.</p>
        <div className="btn-row">
          <Button href="/" arrow>
            Ir al inicio
          </Button>
          <Button href="/#servicios" variant="secondary">
            Ver servicios
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
