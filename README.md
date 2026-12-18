# Web DBU UNDC

Sitio de la Dirección de Bienestar Universitario (UNDC), hecho con **Next.js 16 (App Router) + React 19 + TypeScript**, a partir del diseño «Web DBU UNDC».

## Comandos

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilación de producción (todas las páginas son estáticas)
npm start
```

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio (servicios, convocatorias, eventos con filtro, nosotros, información para estudiantes) |
| `/seguimiento-al-graduado`, `/asistencia-social`, `/servicios-medicos`, `/psicopedagogia`, `/comedor-universitario`, `/deportes`, `/biblioteca`, `/cultura` | Páginas de servicio (una sola plantilla: `src/app/[servicio]/page.tsx`) |

## Dónde editar el contenido

- `src/data/services.ts`: textos, colores, horarios, entradas y documentos de cada servicio.
- `src/data/home.ts`: convocatorias, eventos e información para estudiantes del inicio.
- `src/data/site.ts`: datos de contacto, menú principal y URL del sitio.
- `src/app/globals.css`: tokens de diseño (colores, sombras, radios) y estilos.
- `public/images/`: logos de la DBU, logotipos en blanco de cada servicio (`servicios/<slug>-logo-blanco.png`) y la foto del comedor.

Cada servicio define su tema (`brand`, `accent`, `tint`, `ink`); la página lo aplica como variables CSS, así que botones, iconos y fondos toman el color del servicio.

## Pendiente

- Los enlaces de documentos (PDF), «Leer más» y los formularios apuntan a anclas de la propia página hasta tener las URL reales.
- Algunas entradas del diseño tienen marcadores como `[FECHA]` por completar.
