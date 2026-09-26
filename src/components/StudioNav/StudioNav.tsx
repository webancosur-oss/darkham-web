"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import styles from "./StudioNav.module.css";

const navigation = [
  {
    title: "Estudio",
    href: "/estudio",
  },
  {
    title: "Servicios",
    href: "/servicios",
  },
  {
    title: "Contacto",
    href: "/contacto",
  },
  {
    title: "Portafolio",
    href: "/proyectos",
  },
];

const whatsappNumber = "51966253873";

const whatsappMessage = encodeURIComponent(
  "Hola, Darkham. Me gustaría recibir información sobre sus servicios."
);

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.navbarInner}>

        {/* LOGO */}
        <Link
          href="/"
          className={styles.logo}
          aria-label="Darkham Arquitectura"
          onClick={closeMenu}
        >
          <Image
            src="/brand/darkham-logo.svg"
            alt="Darkham Arquitectura"
            width={124}
            height={43}
            priority
            
            className={styles.logoImage}
          />
        </Link>

        {/* NAVEGACIÓN DESKTOP */}
        <nav
          className={styles.desktopNavigation}
          aria-label="Navegación principal"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  active ? styles.navLinkActive : ""
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* WHATSAPP DESKTOP */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsapp}
          aria-label="Escribir por WhatsApp"
        >
          <MessageCircle
            size={16}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <span>Contactanos</span>
        </a>

        {/* BOTÓN MOBILE */}
        <button
          type="button"
          className={`${styles.mobileMenuButton} ${
            menuOpen ? styles.mobileMenuOpen : ""
          }`}
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={
            menuOpen ? "Cerrar menú" : "Abrir menú"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>
      </div>

      {/* MENÚ MOBILE */}
      <div
        id="mobile-navigation"
        className={`${styles.mobilePanel} ${
          menuOpen ? styles.mobilePanelOpen : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <nav
          className={styles.mobileNavigation}
          aria-label="Navegación móvil"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileNavLink} ${
                  active
                    ? styles.mobileNavLinkActive
                    : ""
                }`}
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
              >
                <span>{item.title}</span>

                <ArrowUpRight
                  size={22}
                  strokeWidth={1.2}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* WHATSAPP MOBILE */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileWhatsapp}
          onClick={closeMenu}
        >
          <span className={styles.mobileWhatsappIcon}>
            <MessageCircle
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </span>

          <span>Escríbenos por WhatsApp</span>

          <ArrowUpRight
            size={17}
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </a>
      </div>
    </header>
  );
}