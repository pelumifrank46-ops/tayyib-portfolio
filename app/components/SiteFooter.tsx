
"use client";

import Link from "next/link";
import { useLanguage } from "./useLanguage";

export default function SiteFooter() {
  const { language } = useLanguage();

  const t = {
    FR: {
      description:
        "Développeur Front-End passionné par la création d'expériences web modernes et intuitives.",
      navigation: "Navigation",
      contact: "Contact",
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      applications: "Applications",
      career: "Parcours",
      rights: "Tous droits réservés.",
    },
    EN: {
      description:
        "Front-End Developer passionate about creating modern and intuitive web experiences.",
      navigation: "Navigation",
      contact: "Contact",
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      applications: "Applications",
      career: "Career",
      rights: "All rights reserved.",
    },
  }[language];

  const links = [
    { href: "/", label: t.home },
    { href: "/about", label: t.about },
    { href: "/skills", label: t.skills },
    { href: "/projects", label: t.projects },
    { href: "/applications", label: t.applications },
    { href: "/experience", label: t.career },
    { href: "/contact", label: t.contact },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#080d19]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <Link href="/" className="text-xl font-bold tracking-wider">
            T<span className="text-cyan-400">.</span>BASBUNAR
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
            {t.description}
          </p>

          <div className="mt-7 flex gap-4 text-sm">
            <a
              href="https://github.com/tbasdev57"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/tayyib-basbunar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-semibold text-white">
            {t.navigation}
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-cyan-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-semibold text-white">
            {t.contact}
          </h3>

          <div className="space-y-4 text-sm text-gray-400">
            <a
              href="mailto:basbunartayyib@gmail.com"
              className="block break-all transition hover:text-cyan-400"
            >
              basbunartayyib@gmail.com
            </a>

            <a
              href="tel:+33783072540"
              className="block transition hover:text-cyan-400"
            >
              +33 7 83 07 25 40
            </a>

            <p>Paris, France</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Tayyib BASBUNAR. {t.rights}
      </div>
    </footer>
  );
}
