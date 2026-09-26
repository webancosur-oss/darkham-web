"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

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
    title: "Proyectos",
    href: "/proyectos",
  },
  {
    title: "Contacto",
    href: "/contacto",
  },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.8V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H8v3h2.5v8h3Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M16.7 3c.2 1.8 1.2 3.1 3.1 3.2v3.1c-1.7.1-3.1-.4-4.3-1.3v6.8c0 3.8-2.5 6.2-6 6.2-3.2 0-5.5-2.2-5.5-5.3 0-3.4 2.7-5.7 6.3-5.7.4 0 .8 0 1.2.1v3.2c-.4-.1-.8-.2-1.2-.2-1.6 0-2.8 1-2.8 2.5 0 1.4 1 2.4 2.3 2.4 1.5 0 2.5-1 2.5-3.1V3h4.4Z" />
    </svg>
  );
}

export default function FooterDarkham() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>

          {/* SITIO */}

          <div className={styles.navigation}>
            <span className={styles.columnLabel}>
              Sitio
            </span>

            <nav className={styles.nav}>
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.navLink}
                >
                  <span>{item.title}</span>

                  <ArrowUpRight
                    className={styles.navIcon}
                    size={14}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* ESTUDIO */}

          <div className={styles.contact}>
            <span className={styles.columnLabel}>
              Estudio
            </span>

            <div className={styles.contactList}>
              <a
                href="mailto:darkham.arquitectura@gmail.com"
                className={styles.contactLink}
              >
                darkham.arquitectura@gmail.com
              </a>

              <a
                href="tel:+51990854977"
                className={styles.contactLink}
              >
                +51 966 253 873
              </a>

              <span className={styles.address}>
                Av. San Carlos 1481,
                <br />
                cuadra 14 · Huancayo
              </span>
            </div>
          </div>

          {/* SOCIAL */}

          <div className={styles.social}>
            <span className={styles.columnLabel}>
              Social
            </span>

            <div className={styles.socialList}>
              <a
                href="https://www.instagram.com/darkhamstudio"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram de Darkham"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/darkhamstudio"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Facebook de Darkham"
              >
                <FacebookIcon />
                <span>Facebook</span>
              </a>

              <a
                href="https://www.tiktok.com/@darkhamstudio_"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="TikTok de Darkham"
              >
                <TikTokIcon />
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* MARCA */}

          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.brandLink}
              aria-label="Darkham Arquitectura"
            >
              <div className={styles.logoWrapper}>
                <Image
                  src="/brand/darkham-logo.svg"
                  alt="Darkham Arquitectura"
                  fill
                  
                  sizes="(max-width: 600px) 80vw, 360px"
                  className={styles.logo}
                />
              </div>
            </Link>

            <p className={styles.brandStatement}>
              Arquitectura desde la esencia
              <br />
              del espacio.
            </p>
          </div>
        </div>

        {/* DIVISOR */}

        <div
          className={styles.divider}
          aria-hidden="true"
        />

        {/* PIE */}

        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} Darkham Arquitectura
          </span>

          <span className={styles.credit}>
            Diseño y desarrollo Arquitectonico
          </span>
        </div>
      </div>
    </footer>
  );
}