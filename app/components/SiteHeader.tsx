
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "./useLanguage";

export default function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const labels = {
    FR: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      applications: "Applications",
      career: "Parcours",
      contact: "Contact",
      menu: "Ouvrir le menu de navigation",
      close: "Fermer le menu de navigation",
      language: "Choisir la langue",
    },
    EN: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      applications: "Applications",
      career: "Career",
      contact: "Contact",
      menu: "Open navigation menu",
      close: "Close navigation menu",
      language: "Choose language",
    },
  };

  const t = labels[language];

  const links = [
    { href: "/", label: t.home },
    { href: "/about", label: t.about },
    { href: "/skills", label: t.skills },
    { href: "/projects", label: t.projects },
    { href: "/applications", label: t.applications },
    { href: "/experience", label: t.career },
    { href: "/contact", label: t.contact },
  ];

  const linkClass = (href: string) =>
    `text-sm transition-colors hover:text-cyan-400 ${
      pathname === href
        ? "font-semibold text-cyan-400"
        : "text-gray-300"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d19]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold tracking-wider sm:text-xl"
          onClick={() => setMenuOpen(false)}
          aria-label="Tayyib BASBUNAR - Home"
        >
          T<span className="text-cyan-400">.</span>BASBUNAR
        </Link>

        <nav
          aria-label={language === "FR" ? "Navigation principale" : "Main navigation"}
          className="hidden items-center gap-4 lg:flex xl:gap-5"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={linkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            className="flex gap-1 rounded-lg border border-white/10 p-1"
            role="group"
            aria-label={t.language}
          >
            <button
              type="button"
              onClick={() => setLanguage("FR")}
              aria-pressed={language === "FR"}
              className={`rounded-md px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
                language === "FR"
                  ? "bg-cyan-400 text-[#080d19]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              FR
            </button>

            <button
              type="button"
              onClick={() => setLanguage("EN")}
              aria-pressed={language === "EN"}
              className={`rounded-md px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
                language === "EN"
                  ? "bg-cyan-400 text-[#080d19]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 px-3 py-2 text-xl text-white transition hover:border-cyan-400 lg:hidden"
            aria-label={menuOpen ? t.close : t.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={language === "FR" ? "Navigation mobile" : "Mobile navigation"}
          className="border-t border-white/10 bg-[#0c1423] px-6 py-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
