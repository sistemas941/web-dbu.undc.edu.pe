import Image from "next/image";
import Link from "next/link";
import { aboutLinks, site } from "@/data/site";
import { services } from "@/data/services";
import { Icon } from "./Icon";

export function SiteFooter() {
  return (
    <footer id="contacto" className="footer">
      <div className="dots dots-w" aria-hidden="true" style={{ top: 24, right: 24, width: 196, height: 84 }} />
      <div className="container">
        <div className="footer-cols">
          <div className="footer-about">
            <Image
              src="/images/logo-dbu-blanco.png"
              alt="DBU – Dirección de Bienestar Universitario"
              width={450}
              height={220}
            />
            <p>
              Servicios de salud, alimentación, orientación, deporte, cultura y biblioteca para la comunidad de la
              Universidad Nacional de Cañete.
            </p>
          </div>

          <div className="footer-col">
            <h2>Servicios</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2>La DBU</h2>
            <ul>
              {aboutLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#eventos">DBU en acción</Link>
              </li>
              <li>
                <Link href="/#estudiantes">Becas y beneficios</Link>
              </li>
              <li>
                <Link href="/#estudiantes">Directorio del personal</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col wide">
            <h2>Contacto</h2>
            <ul>
              <li className="with-icon">
                <Icon name="mail" color="#ffffff" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li className="with-icon">
                <Icon name="mail" color="#ffffff" />
                <a href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a>
              </li>
              <li className="with-icon">
                <Icon name="phone" color="#ffffff" />
                <a href={site.whatsapp.href}>{site.whatsapp.label}</a>
              </li>
              <li className="with-icon">
                <Icon name="globe" color="#ffffff" />
                <a href={site.facebook.href}>{site.facebook.label}</a>
              </li>
              <li className="with-icon">
                <Icon name="pin" color="#ffffff" />
                <span>{site.address}</span>
              </li>
              <li className="with-icon">
                <Icon name="clock" color="#ffffff" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-base">
          <span>
            © {site.copyrightYear} Universidad Nacional de Cañete
            <br />
            Dirección de Bienestar Universitario
          </span>
          <span>Vicerrectorado Académico</span>
        </div>
      </div>
    </footer>
  );
}
