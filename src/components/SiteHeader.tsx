"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, site, type NavKey } from "@/data/site";
import { services } from "@/data/services";
import { Icon } from "./Icon";

export function SiteHeader({ current }: { current: NavKey }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Cerrar menús al cambiar de página.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Cerrar con Escape o con un clic fuera.
  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (servicesOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (menuOpen && headerRef.current && !headerRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, servicesOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header>
      <div className="topbar" />
      <div className="container">
        <div className="utility">
          <a href={site.university.url}>
            {site.university.name}
            <Icon name="external" size={14} />
          </a>
          <span className="utility-item hide-md">
            <Icon name="mail" size={16} />
            {site.email}
          </span>
          <span className="utility-item hide-md">
            <Icon name="phone" size={16} />
            {site.whatsapp.label}
          </span>
        </div>
      </div>

      <div className="masthead" ref={headerRef}>
        <div className="container">
          <div className="masthead-row">
            <Link href="/" className="brand-link" aria-label="Inicio – Dirección de Bienestar Universitario">
              <Image
                src="/images/logo-dbu.png"
                alt="DBU – Dirección de Bienestar Universitario, UNDC"
                width={450}
                height={220}
                priority
              />
            </Link>

            <nav className="nav" aria-label="Principal">
              {mainNav.map((item) =>
                item.key === "servicios" ? (
                  <div
                    key={item.key}
                    className="nav-dropdown"
                    ref={dropdownRef}
                    data-open={servicesOpen}
                  >
                    <button
                      type="button"
                      className={`navlink${current === "servicios" ? " is-current" : ""}`}
                      aria-expanded={servicesOpen}
                      aria-controls="menu-servicios"
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      {item.label}
                      <Icon name="chevronDown" size={16} className="chev" />
                    </button>
                    {servicesOpen && (
                      <div className="dropdown-panel" id="menu-servicios">
                        {services.map((s) => (
                          <Link key={s.slug} href={`/${s.slug}`} onClick={closeAll}>
                            <span className="dot" style={{ background: s.theme.brand }} aria-hidden="true" />
                            {s.name}
                          </Link>
                        ))}
                        <Link href="/#servicios" onClick={closeAll}>
                          <Icon name="arrowRight" size={16} />
                          Ver todos los servicios
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="navlink"
                    aria-current={current === item.key ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <a href="#contacto" className="nav-cta hide-md">
              Contáctanos
            </a>

            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" id="menu-movil" aria-label="Principal (móvil)">
            {mainNav.map((item) => (
              <div key={item.key}>
                <Link
                  href={item.href}
                  onClick={closeAll}
                  aria-current={current === item.key ? "page" : undefined}
                >
                  {item.label}
                  <Icon name="chevronRight" size={20} />
                </Link>
                {item.key === "servicios" && (
                  <div className="mobile-services">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/${s.slug}`} onClick={closeAll}>
                        <span className="dot" style={{ background: s.theme.brand }} aria-hidden="true" />
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="#contacto" className="nav-cta" onClick={closeAll}>
              Contáctanos
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
