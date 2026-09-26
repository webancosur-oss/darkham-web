"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./StudioSideRail.module.css";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/darkhamstudio",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/darkhamstudio",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@darkhamstudio_",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <circle
        cx="12"
        cy="12"
        r="4.1"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      <circle
        cx="17.4"
        cy="6.6"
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
      aria-hidden="true"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.6 1.7-1.6h1.8V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H8v3h2.5v8h3Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.7 3c.2 1.8 1.2 3.1 3.1 3.2v3.1c-1.7.1-3.1-.4-4.3-1.3v6.8c0 3.8-2.5 6.2-6 6.2-3.2 0-5.5-2.2-5.5-5.3 0-3.4 2.7-5.7 6.3-5.7.4 0 .8 0 1.2.1v3.2c-.4-.1-.8-.2-1.2-.2-1.6 0-2.8 1-2.8 2.5 0 1.4 1 2.4 2.3 2.4 1.5 0 2.5-1 2.5-3.1V3h4.4Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5.2 7.1A1.8 1.8 0 1 0 5.2 3.5a1.8 1.8 0 0 0 0 3.6ZM3.7 20.5h3V9h-3v11.5ZM9 9v11.5h3v-5.7c0-1.5.3-3 2.2-3 1.9 0 1.9 1.8 1.9 3.1v5.6h3v-6.3c0-3.1-.7-5.5-4.5-5.5-1.8 0-3 .9-3.5 1.8h-.1V9H9Z" />
    </svg>
  );
}

function SocialIcon({
  label,
}: {
  label: string;
}) {
  if (label === "Instagram") {
    return <InstagramIcon />;
  }

  if (label === "Facebook") {
    return <FacebookIcon />;
  }

  if (label === "TikTok") {
    return <TikTokIcon />;
  }

  return <LinkedinIcon />;
}

export default function StudioSideRail() {
  const pathname = usePathname();

  const isProjectsActive =
    pathname === "/proyectos" ||
    pathname.startsWith("/proyectos/");

  return (
    <>
      {/* ============================================================
          MOBILE PORTAFOLIO
      ============================================================ */}
      <Link
        href="/proyectos"
        className={`${styles.mobilePortfolio} ${
          isProjectsActive
            ? styles.mobilePortfolioActive
            : ""
        }`}
        aria-label="Ver portafolio"
        aria-current={
          isProjectsActive
            ? "page"
            : undefined
        }
      >
        PORTAFOLIO
      </Link>

      {/* ============================================================
          DESKTOP SIDE RAIL
      ============================================================ */}
      <aside className={styles.rail}>
        {/* TOP */}
        <div className={styles.railTop}>
          <span className={styles.topLine} />
        </div>

        {/* PORTAFOLIO */}
        <Link
          href="/proyectos"
          className={`${styles.projectsLabel} ${
            isProjectsActive
              ? styles.projectsLabelActive
              : ""
          }`}
          aria-label="Ver proyectos"
          aria-current={
            isProjectsActive
              ? "page"
              : undefined
          }
        >
          <span>PORTAFOLIO</span>
        </Link>

        {/* MIDDLE */}
        <div className={styles.railMiddle}>
          <span />
        </div>

        {/* REDES SOCIALES */}
        <div className={styles.socials}>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon label={social.label} />
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}